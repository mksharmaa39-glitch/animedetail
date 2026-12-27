import { RefObject } from 'react';
import { Search, X } from 'lucide-react';
import { HERO_BACKDROP_IMAGE } from '../data/catalog';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  totalCount: number;
  animeCount: number;
  showCount: number;
  averageRating: number;
  onQuickSearch: (term: string) => void;
}

const SUGGESTED_SEARCHES = ['Frieren', 'Solo Leveling', 'Crunchyroll', 'Netflix'];

export function HeroSection({
  searchQuery,
  onSearchChange,
  searchInputRef,
  totalCount,
  animeCount,
  showCount,
  averageRating,
  onQuickSearch,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08]">
      <div className="absolute inset-0">
        <img
          src={HERO_BACKDROP_IMAGE}
          alt="Rain-slicked Tokyo rooftop skyline illuminated by amber lantern light at dusk"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-[#0A0B0E]/75 to-[#0A0B0E]/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0B0E]/90 via-[#0A0B0E]/55 to-transparent"
        />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#F4F5F7]">
            Famous anime &amp; shows, distilled.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C4C9D4] sm:text-lg">
            Short storylines, ratings, and essential details for iconic series
            worth your time—no clutter, no spoilers.
          </p>

          <form
            onSubmit={(event) => event.preventDefault()}
            role="search"
            aria-label="Search anime and shows"
            className="mt-8"
          >
            <label htmlFor="catalog-search" className="sr-only">
              Search by title, genre, creator, or storyline
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-4 h-5 w-5 text-[#A1A7B3]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search titles, genres, platforms, or storylines..."
                className="h-14 w-full rounded-xl border border-white/[0.14] bg-[#12141A]/90 pr-24 pl-12 text-base text-[#F4F5F7] placeholder:text-[#7D8494] backdrop-blur-md transition-colors focus:border-[#E5A93B] focus:bg-[#161922] focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#A1A7B3] transition-colors hover:bg-white/[0.08] hover:text-[#F4F5F7] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 hidden rounded border border-white/[0.12] bg-white/[0.04] px-2 py-0.5 font-mono text-xs text-[#8C93A3] sm:inline-block"
                >
                  /
                </kbd>
              )}
            </div>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#A1A7B3]">
            <span>Try:</span>
            {SUGGESTED_SEARCHES.map((term, index) => (
              <span key={term} className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onQuickSearch(term)}
                  className="text-[#D4D9E2] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#E5A93B] hover:decoration-[#E5A93B] whitespace-nowrap cursor-pointer"
                >
                  {term}
                </button>
                {index < SUGGESTED_SEARCHES.length - 1 ? (
                  <span aria-hidden="true" className="text-[#6E7585]">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/[0.1] pt-8 sm:grid-cols-4">
          <div>
            <dt className="text-xs text-[#A1A7B3]">Curated Titles</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#F4F5F7] tabular-nums">
              {totalCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#A1A7B3]">Anime Series</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#F4F5F7] tabular-nums">
              {animeCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#A1A7B3]">Acclaimed Shows</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#F4F5F7] tabular-nums">
              {showCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#A1A7B3]">Average Rating</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#E5A93B] tabular-nums">
              {averageRating.toFixed(1)}
              <span className="ml-1 text-sm font-normal text-[#A1A7B3]">
                / 10
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
