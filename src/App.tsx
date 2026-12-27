import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpDown, Bookmark, RotateCcw } from 'lucide-react';
import {
  ALL_GENRES,
  ALL_PLATFORMS,
  CATALOG,
  TitleEntry,
} from './data/catalog';
import { prefetchAllOfficialPosters } from './utils/artworkFetcher';
import { NavTab, Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShowCard } from './components/ShowCard';
import { DetailModal } from './components/DetailModal';

type SortOption = 'rating' | 'newest' | 'title';
type ArtMode = 'scenes' | 'posters';

const WATCHLIST_STORAGE_KEY = 'animedetail_watchlist_v1';
const ART_MODE_STORAGE_KEY = 'animedetail_art_mode_v1';

const TAB_LABELS: { id: NavTab; label: string }[] = [
  { id: 'all', label: 'All Titles' },
  { id: 'Anime', label: 'Anime' },
  { id: 'Show', label: 'Shows' },
  { id: 'top', label: 'Top Rated' },
  { id: 'watchlist', label: 'Watchlist' },
];

function loadWatchlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === 'string')
      : [];
  } catch {
    return [];
  }
}

function loadArtMode(): ArtMode {
  try {
    const raw = window.localStorage.getItem(ART_MODE_STORAGE_KEY);
    return raw === 'scenes' ? 'scenes' : 'posters';
  } catch {
    return 'posters';
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('All Genres');
  const [selectedPlatform, setSelectedPlatform] =
    useState<string>('All Platforms');
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [artMode, setArtMode] = useState<ArtMode>(() => loadArtMode());
  const [selectedItem, setSelectedItem] = useState<TitleEntry | null>(null);
  const [watchlistIds, setWatchlistIds] = useState<string[]>(() =>
    loadWatchlist()
  );

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const catalogSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    prefetchAllOfficialPosters(CATALOG);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WATCHLIST_STORAGE_KEY,
        JSON.stringify(watchlistIds)
      );
    } catch {
      // Ignore storage errors
    }
  }, [watchlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ART_MODE_STORAGE_KEY, artMode);
    } catch {
      // Ignore storage errors
    }
  }, [artMode]);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTypingField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (event.key === '/' && !isTypingField && !selectedItem) {
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [selectedItem]);

  const animeCount = useMemo(
    () => CATALOG.filter((item) => item.type === 'Anime').length,
    []
  );
  const showCount = useMemo(
    () => CATALOG.filter((item) => item.type === 'Show').length,
    []
  );
  const averageRating = useMemo(() => {
    const sum = CATALOG.reduce((acc, item) => acc + item.rating, 0);
    return sum / CATALOG.length;
  }, []);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const list = CATALOG.filter((item) => {
      if (activeTab === 'Anime' && item.type !== 'Anime') return false;
      if (activeTab === 'Show' && item.type !== 'Show') return false;
      if (activeTab === 'top' && item.rating < 9.0) return false;
      if (activeTab === 'watchlist' && !watchlistIds.includes(item.id)) {
        return false;
      }

      if (
        selectedGenre !== 'All Genres' &&
        !item.genres.includes(selectedGenre)
      ) {
        return false;
      }

      if (
        selectedPlatform !== 'All Platforms' &&
        !item.watchOn.some((w) => w.name === selectedPlatform)
      ) {
        return false;
      }

      if (!normalizedQuery) return true;

      const haystack = [
        item.title,
        item.originalTitle ?? '',
        item.type,
        item.creator,
        item.shortStoryline,
        item.fullStoryline,
        ...item.genres,
        ...item.themes,
        ...item.watchOn.map((w) => w.name),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'newest') {
        if (b.year !== a.year) return b.year - a.year;
        return b.rating - a.rating;
      }
      return a.title.localeCompare(b.title);
    });
  }, [
    activeTab,
    searchQuery,
    selectedGenre,
    selectedPlatform,
    sortBy,
    watchlistIds,
  ]);

  const handleToggleSave = (id: string) => {
    setWatchlistIds((previous) =>
      previous.includes(id)
        ? previous.filter((existing) => existing !== id)
        : [...previous, id]
    );
  };

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    catalogSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleFocusSearch = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 180);
  };

  const handleQuickSearch = (term: string) => {
    setActiveTab('all');
    setSelectedGenre('All Genres');
    setSelectedPlatform('All Platforms');
    setSearchQuery(term);
    catalogSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleResetFilters = () => {
    setActiveTab('all');
    setSearchQuery('');
    setSelectedGenre('All Genres');
    setSelectedPlatform('All Platforms');
    setSortBy('rating');
  };

  const hasActiveFilters =
    activeTab !== 'all' ||
    searchQuery.trim() !== '' ||
    selectedGenre !== 'All Genres' ||
    selectedPlatform !== 'All Platforms';

  const sectionHeading = (() => {
    if (searchQuery.trim()) return `Results for "${searchQuery.trim()}"`;
    if (activeTab === 'Anime') return 'Anime Collection';
    if (activeTab === 'Show') return 'Acclaimed Shows';
    if (activeTab === 'top') return 'Top Rated (9.0+)';
    if (activeTab === 'watchlist') return 'Your Watchlist';
    return 'Explore Catalog';
  })();

  const useOfficialPosters = artMode === 'posters';

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-[#F4F5F7]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onFocusSearch={handleFocusSearch}
        watchlistCount={watchlistIds.length}
      />

      <main>
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchInputRef={searchInputRef}
          totalCount={CATALOG.length}
          animeCount={animeCount}
          showCount={showCount}
          averageRating={averageRating}
          onQuickSearch={handleQuickSearch}
        />

        <section
          ref={catalogSectionRef}
          id="catalog"
          className="mx-auto max-w-[1200px] scroll-mt-20 px-6 py-12 sm:py-16"
        >
          <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F5F7] sm:text-3xl">
                  {sectionHeading}
                </h2>
                <p className="mt-1 text-sm text-[#A1A7B3] tabular-nums">
                  {filteredItems.length}{' '}
                  {filteredItems.length === 1 ? 'title' : 'titles'} shown
                  {selectedGenre !== 'All Genres' ? ` · ${selectedGenre}` : ''}
                  {selectedPlatform !== 'All Platforms'
                    ? ` · on ${selectedPlatform}`
                    : ''}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#12141A] p-0.5"
                  role="group"
                  aria-label="Artwork display mode"
                >
                  <button
                    type="button"
                    onClick={() => setArtMode('posters')}
                    aria-pressed={artMode === 'posters'}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      artMode === 'posters'
                        ? 'bg-white/[0.12] text-[#F4F5F7]'
                        : 'text-[#8E95A5] hover:text-[#F4F5F7]'
                    }`}
                  >
                    Posters
                  </button>
                  <button
                    type="button"
                    onClick={() => setArtMode('scenes')}
                    aria-pressed={artMode === 'scenes'}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      artMode === 'scenes'
                        ? 'bg-white/[0.12] text-[#F4F5F7]'
                        : 'text-[#8E95A5] hover:text-[#F4F5F7]'
                    }`}
                  >
                    Scenes
                  </button>
                </div>

                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#A1A7B3] transition-colors hover:bg-white/[0.06] hover:text-[#F4F5F7] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset filters</span>
                  </button>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Filter catalog by category"
                className="scrollbar-subtle flex items-center gap-1 overflow-x-auto rounded-lg border border-white/[0.06] bg-[#12141A] p-1"
              >
                {TAB_LABELS.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#E5A93B] text-[#0A0B0E]'
                          : 'text-[#A1A7B3] hover:text-[#F4F5F7]'
                      }`}
                    >
                      {tab.label}
                      {tab.id === 'watchlist' && watchlistIds.length > 0 ? (
                        <span
                          className={`ml-1.5 font-mono tabular-nums ${
                            isSelected ? 'text-[#0A0B0E]/80' : 'text-[#E5A93B]'
                          }`}
                        >
                          {watchlistIds.length}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="sr-only" htmlFor="platform-filter">
                  Filter by streaming platform
                </label>
                <select
                  id="platform-filter"
                  value={selectedPlatform}
                  onChange={(event) => setSelectedPlatform(event.target.value)}
                  className="h-10 rounded-lg border border-white/[0.1] bg-[#12141A] px-3.5 text-sm text-[#F4F5F7] transition-colors hover:border-white/[0.2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
                >
                  <option value="All Platforms">All Platforms</option>
                  {ALL_PLATFORMS.map((platform) => (
                    <option key={platform} value={platform}>
                      {platform}
                    </option>
                  ))}
                </select>

                <label className="sr-only" htmlFor="genre-filter">
                  Filter by genre
                </label>
                <select
                  id="genre-filter"
                  value={selectedGenre}
                  onChange={(event) => setSelectedGenre(event.target.value)}
                  className="h-10 rounded-lg border border-white/[0.1] bg-[#12141A] px-3.5 text-sm text-[#F4F5F7] transition-colors hover:border-white/[0.2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
                >
                  <option value="All Genres">All Genres</option>
                  {ALL_GENRES.map((genre) => (
                    <option key={genre} value={genre}>
                      {genre}
                    </option>
                  ))}
                </select>

                <div className="relative flex items-center">
                  <ArrowUpDown
                    className="pointer-events-none absolute left-3 h-4 w-4 text-[#A1A7B3]"
                    aria-hidden="true"
                  />
                  <label className="sr-only" htmlFor="sort-select">
                    Sort titles
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(event) =>
                      setSortBy(event.target.value as SortOption)
                    }
                    className="h-10 rounded-lg border border-white/[0.1] bg-[#12141A] py-0 pr-3.5 pl-9 text-sm text-[#F4F5F7] transition-colors hover:border-white/[0.2] focus:border-[#E5A93B] focus:outline-none cursor-pointer"
                  >
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest First</option>
                    <option value="title">Title A–Z</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {filteredItems.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <ShowCard
                  key={item.id}
                  item={item}
                  isSaved={watchlistIds.includes(item.id)}
                  useOfficialPosters={useOfficialPosters}
                  onToggleSave={handleToggleSave}
                  onSelect={setSelectedItem}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-[#12141A] px-6 py-16 text-center">
              {activeTab === 'watchlist' && !searchQuery.trim() ? (
                <>
                  <Bookmark
                    className="h-8 w-8 text-[#6E7585]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#F4F5F7]">
                    Your watchlist is empty
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A1A7B3]">
                    Save anime or shows you want to watch next and they will
                    stay right here in this browser.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('all')}
                    className="mt-6 rounded-lg bg-[#E5A93B] px-5 py-2.5 text-sm font-semibold text-[#0A0B0E] transition-colors hover:bg-[#F1C36C] cursor-pointer"
                  >
                    Browse catalog
                  </button>
                </>
              ) : (
                <>
                  <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                    No matching titles found
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A1A7B3]">
                    Try a different keyword, clear your genre or platform
                    filter, or browse the full collection.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-6 rounded-lg bg-[#E5A93B] px-5 py-2.5 text-sm font-semibold text-[#0A0B0E] transition-colors hover:bg-[#F1C36C] cursor-pointer"
                  >
                    Show all titles
                  </button>
                </>
              )}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#0A0B0E]">
        <div className="mx-auto max-w-[1200px] px-6 py-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-[#F4F5F7]">
                animedetail
              </p>
              <p className="mt-1 text-xs text-[#6E7585]">
                Concise storylines, ratings, and streaming links for notable
                anime and television series. Streaming availability varies by
                region.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#A1A7B3]">
              <button
                type="button"
                onClick={() => handleSelectTab('Anime')}
                className="transition-colors hover:text-[#F4F5F7] cursor-pointer"
              >
                Anime
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('Show')}
                className="transition-colors hover:text-[#F4F5F7] cursor-pointer"
              >
                Shows
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('top')}
                className="transition-colors hover:text-[#F4F5F7] cursor-pointer"
              >
                Top Rated
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('watchlist')}
                className="transition-colors hover:text-[#F4F5F7] cursor-pointer"
              >
                Watchlist
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#6E7585] sm:flex-row sm:items-center">
            <p>© 2026 rolybloxia inc. All rights reserved.</p>
            <p>
              All series titles, trademarks, and cover artwork belong to their
              respective owners.
            </p>
          </div>
        </div>
      </footer>

      <DetailModal
        item={selectedItem}
        isSaved={selectedItem ? watchlistIds.includes(selectedItem.id) : false}
        useOfficialPosters={useOfficialPosters}
        onClose={() => setSelectedItem(null)}
        onToggleSave={handleToggleSave}
      />
    </div>
  );
}
