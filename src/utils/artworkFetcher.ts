import { MediaType, TitleEntry } from '../data/catalog';

const CACHE_STORAGE_KEY = 'animedetail_poster_cache_v2';

interface CachedPoster {
  url: string;
  ts: number;
}

const memoryCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<string | null>>();
const listeners = new Set<(id: string, url: string) => void>();

let cacheLoaded = false;
let batchStarted = false;

function ensureCacheLoaded() {
  if (cacheLoaded) return;
  cacheLoaded = true;
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, CachedPoster>;
    const now = Date.now();
    const maxAgeMs = 7 * 24 * 60 * 60 * 1000;
    for (const [id, entry] of Object.entries(parsed)) {
      if (
        entry?.url &&
        typeof entry.url === 'string' &&
        now - entry.ts < maxAgeMs
      ) {
        memoryCache.set(id, entry.url);
      }
    }
  } catch {
    // Ignore storage access errors
  }
}

function saveBatchToCache(updates: Record<string, string>) {
  const entries = Object.entries(updates);
  if (entries.length === 0) return;

  for (const [id, url] of entries) {
    memoryCache.set(id, url);
    listeners.forEach((listener) => listener(id, url));
  }

  try {
    const existingRaw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    const existing = existingRaw
      ? (JSON.parse(existingRaw) as Record<string, CachedPoster>)
      : {};
    const now = Date.now();
    for (const [id, url] of entries) {
      existing[id] = { url, ts: now };
    }
    window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors
  }
}

export function subscribePosterUpdates(
  listener: (id: string, url: string) => void
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getCachedPoster(id: string): string | null {
  ensureCacheLoaded();
  return memoryCache.get(id) ?? null;
}

function sanitizeAlias(id: string): string {
  return `a_${id.replace(/[^a-zA-Z0-9]/g, '_')}`;
}

async function prefetchAnimeBatch(items: TitleEntry[]): Promise<void> {
  const missing = items.filter(
    (item) => item.type === 'Anime' && !memoryCache.has(item.id)
  );
  if (missing.length === 0) return;

  // Build one aliased GraphQL query to fetch all official anime covers in a single round-trip
  const fields = missing
    .map((item) => {
      const alias = sanitizeAlias(item.id);
      const search = (item.posterQuery ?? item.title).replace(/"/g, '\\"');
      return `${alias}: Media(search: "${search}", type: ANIME, sort: POPULARITY_DESC) { coverImage { extraLarge large } }`;
    })
    .join('\n');

  const query = `query { ${fields} }`;

  try {
    const response = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    if (response.ok) {
      const payload = (await response.json()) as {
        data?: Record<
          string,
          { coverImage?: { extraLarge?: string; large?: string } } | null
        >;
      };

      const updates: Record<string, string> = {};
      for (const item of missing) {
        const entry = payload?.data?.[sanitizeAlias(item.id)];
        const url =
          entry?.coverImage?.extraLarge ?? entry?.coverImage?.large ?? null;
        if (url && url.startsWith('https://')) {
          updates[item.id] = url;
        }
      }
      saveBatchToCache(updates);
    }
  } catch {
    // Fallback to individual Jikan fetches below if AniList is unavailable
  }

  // Fallback check via Jikan for any anime still missing
  const stillMissing = missing.filter((item) => !memoryCache.has(item.id));
  for (const item of stillMissing) {
    void fetchOfficialPoster(item.id, item.title, item.type, item.posterQuery);
  }
}

async function prefetchShowPosters(items: TitleEntry[]): Promise<void> {
  const missing = items.filter(
    (item) => item.type === 'Show' && !memoryCache.has(item.id)
  );
  if (missing.length === 0) return;

  await Promise.allSettled(
    missing.map(async (item) => {
      const url = await fetchTvMazePoster(item.posterQuery ?? item.title);
      if (url && url.startsWith('https://')) {
        saveBatchToCache({ [item.id]: url });
      }
    })
  );
}

export function prefetchAllOfficialPosters(items: TitleEntry[]): void {
  ensureCacheLoaded();
  if (batchStarted) return;
  batchStarted = true;
  void prefetchAnimeBatch(items);
  void prefetchShowPosters(items);
}

async function fetchJikanPoster(query: string): Promise<string | null> {
  const endpoint = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=1&sfw=true`;
  const response = await fetch(endpoint);
  if (!response.ok) return null;
  const data = (await response.json()) as {
    data?: Array<{
      images?: {
        jpg?: { large_image_url?: string; image_url?: string };
        webp?: { large_image_url?: string; image_url?: string };
      };
    }>;
  };
  const first = data?.data?.[0];
  return (
    first?.images?.webp?.large_image_url ??
    first?.images?.jpg?.large_image_url ??
    first?.images?.jpg?.image_url ??
    null
  );
}

async function fetchTvMazePoster(query: string): Promise<string | null> {
  const endpoint = `https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(query)}`;
  const response = await fetch(endpoint);
  if (!response.ok) return null;
  const data = (await response.json()) as {
    image?: { original?: string; medium?: string };
  };
  return data?.image?.original ?? data?.image?.medium ?? null;
}

export function fetchOfficialPoster(
  id: string,
  title: string,
  type: MediaType,
  searchQuery?: string
): Promise<string | null> {
  ensureCacheLoaded();
  const cached = memoryCache.get(id);
  if (cached) return Promise.resolve(cached);

  const existing = inFlightRequests.get(id);
  if (existing) return existing;

  const query = searchQuery ?? title;

  const promise = (async () => {
    try {
      const url =
        type === 'Anime'
          ? await fetchJikanPoster(query)
          : await fetchTvMazePoster(query);
      if (url && url.startsWith('https://')) {
        saveBatchToCache({ [id]: url });
        return url;
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlightRequests.delete(id);
    }
  })();

  inFlightRequests.set(id, promise);
  return promise;
}
