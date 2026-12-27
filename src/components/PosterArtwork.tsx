import { useEffect, useState } from 'react';
import { PosterVariant, TitleEntry } from '../data/catalog';
import {
  fetchOfficialPoster,
  getCachedPoster,
  subscribePosterUpdates,
} from '../utils/artworkFetcher';

interface PosterArtworkProps {
  item: TitleEntry;
  className?: string;
  aspectClass?: string;
  useOfficialPosters?: boolean;
  fitMode?: 'cover' | 'backdrop';
}

const VARIANT_PALETTES: Record<
  PosterVariant,
  { from: string; to: string; accent: string }
> = {
  demonslayer: { from: '#14181F', to: '#0E1216', accent: '#E5A93B' },
  spirited: { from: '#1A141E', to: '#0E0D14', accent: '#D46A6A' },
  bebop: { from: '#121420', to: '#0D0E14', accent: '#E5A93B' },
  jujutsu: { from: '#181116', to: '#0C0B10', accent: '#D45757' },
  steinsgate: { from: '#121116', to: '#1E1813', accent: '#E5A93B' },
  vinland: { from: '#111722', to: '#0C1118', accent: '#E5A93B' },
  got: { from: '#12161E', to: '#0C0E13', accent: '#A1A7B3' },
  stranger: { from: '#150F14', to: '#0C0A0F', accent: '#D45757' },
  lastofus: { from: '#141A15', to: '#0C100E', accent: '#8FAE7A' },
  bcs: { from: '#1B191C', to: '#141112', accent: '#E5A93B' },
  onepiece: { from: '#111926', to: '#0C141F', accent: '#E5A93B' },
  dark: { from: '#0D0F12', to: '#1A1813', accent: '#E5A93B' },
  frieren: { from: '#131922', to: '#0D1219', accent: '#C8D8E6' },
  hxh: { from: '#121B17', to: '#0C1210', accent: '#79B886' },
  sololeveling: { from: '#101422', to: '#0A0D16', accent: '#6C9CE8' },
  naruto: { from: '#1E1612', to: '#120D0B', accent: '#E5963B' },
  chainsaw: { from: '#1D1212', to: '#0E0A0A', accent: '#D45757' },
  spyxfamily: { from: '#14191D', to: '#0E1115', accent: '#D8B064' },
  mobpsycho: { from: '#151320', to: '#0D0C14', accent: '#A88BE0' },
  codegeass: { from: '#1A1118', to: '#0E0B10', accent: '#D9646A' },
  monster: { from: '#141416', to: '#0A0B0D', accent: '#C6B89A' },
  cyberpunk: { from: '#1E1910', to: '#0E0D0A', accent: '#E5C43B' },
  bleach: { from: '#161318', to: '#0A0A0E', accent: '#E07A48' },
};

function VariantArtwork({
  variant,
  monogram,
}: {
  variant?: PosterVariant;
  monogram: string;
}) {
  const palette = (variant && VARIANT_PALETTES[variant]) ?? {
    from: '#141720',
    to: '#0C0E14',
    accent: '#E5A93B',
  };

  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${monogram}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.from} />
          <stop offset="100%" stopColor={palette.to} />
        </linearGradient>
        <radialGradient id={`glow-${monogram}`} cx="50%" cy="42%" r="48%">
          <stop offset="0%" stopColor={palette.accent} stopOpacity="0.28" />
          <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#bg-${monogram})`} />
      <rect width="400" height="300" fill={`url(#glow-${monogram})`} />
      <circle
        cx="200"
        cy="132"
        r="74"
        fill="none"
        stroke={palette.accent}
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      <circle
        cx="200"
        cy="132"
        r="54"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeOpacity="0.08"
      />
      <line
        x1="0"
        y1="224"
        x2="400"
        y2="224"
        stroke={palette.accent}
        strokeOpacity="0.22"
      />
      <text
        x="200"
        y="148"
        textAnchor="middle"
        fill="#F4F5F7"
        fillOpacity="0.82"
        fontFamily="Bricolage Grotesque, sans-serif"
        fontWeight="700"
        fontSize="44"
        letterSpacing="2"
      >
        {monogram}
      </text>
    </svg>
  );
}

export function PosterArtwork({
  item,
  className = '',
  aspectClass = 'aspect-[4/3]',
  useOfficialPosters = false,
  fitMode = 'cover',
}: PosterArtworkProps) {
  const shouldFetchOfficial = useOfficialPosters || !item.image;

  const [officialUrl, setOfficialUrl] = useState<string | null>(() =>
    shouldFetchOfficial ? getCachedPoster(item.id) : null
  );
  const [officialError, setOfficialError] = useState(false);
  const [localError, setLocalError] = useState(false);

  useEffect(() => {
    setOfficialError(false);
    if (!shouldFetchOfficial) {
      return;
    }

    const cached = getCachedPoster(item.id);
    if (cached) {
      setOfficialUrl(cached);
      return;
    }

    const unsubscribe = subscribePosterUpdates((updatedId, url) => {
      if (updatedId === item.id) {
        setOfficialUrl(url);
      }
    });

    // If batch prefetch hasn't populated this item yet, ensure a fallback lookup is available
    const fallbackTimer = window.setTimeout(() => {
      if (!getCachedPoster(item.id)) {
        void fetchOfficialPoster(
          item.id,
          item.title,
          item.type,
          item.posterQuery
        ).then((url) => {
          if (url) {
            setOfficialUrl(url);
          }
        });
      }
    }, 1800);

    return () => {
      unsubscribe();
      window.clearTimeout(fallbackTimer);
    };
  }, [item.id, item.title, item.type, item.posterQuery, shouldFetchOfficial]);

  const showOfficial = Boolean(
    shouldFetchOfficial && officialUrl && !officialError
  );
  const showLocal = Boolean(!showOfficial && item.image && !localError);

  if (showOfficial && officialUrl) {
    return (
      <div
        className={`relative overflow-hidden bg-[#101218] ${aspectClass} ${className}`}
      >
        {fitMode === 'backdrop' ? (
          <>
            <img
              src={officialUrl}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
            />
            <div className="relative flex h-full w-full items-center justify-center p-4">
              <img
                src={officialUrl}
                alt={`${item.title} official poster`}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setOfficialError(true)}
                className="h-full w-auto max-w-full rounded-lg object-contain shadow-2xl transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </>
        ) : (
          <img
            src={officialUrl}
            alt={`${item.title} official poster`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setOfficialError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/70 via-transparent to-transparent"
        />
      </div>
    );
  }

  if (showLocal && item.image) {
    return (
      <div
        className={`relative overflow-hidden bg-[#141720] ${aspectClass} ${className}`}
      >
        <img
          src={item.image}
          alt={item.imageAlt ?? `${item.title} artwork`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setLocalError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/65 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#12141A] ${aspectClass} ${className}`}
    >
      <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
        <VariantArtwork variant={item.posterVariant} monogram={item.monogram} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/75 via-transparent to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-4 font-display text-xs font-semibold tracking-wider text-white/65"
      >
        {item.type} · {item.year}
      </span>
    </div>
  );
}
