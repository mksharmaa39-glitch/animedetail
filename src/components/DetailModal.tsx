import { useEffect } from 'react';
import { Bookmark, ExternalLink, Star, X } from 'lucide-react';
import { TitleEntry } from '../data/catalog';
import { PosterArtwork } from './PosterArtwork';

interface DetailModalProps {
  item: TitleEntry | null;
  isSaved: boolean;
  useOfficialPosters: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
}

export function DetailModal({
  item,
  isSaved,
  useOfficialPosters,
  onClose,
  onToggleSave,
}: DetailModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const yearSpan =
    item.endYear && item.endYear !== item.year
      ? `${item.year}–${item.endYear}`
      : `${item.year}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="scrollbar-subtle relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#12141A] shadow-2xl">
        <div className="relative">
          <PosterArtwork
            item={item}
            aspectClass="aspect-[16/9]"
            useOfficialPosters={useOfficialPosters}
            fitMode={useOfficialPosters || !item.image ? 'backdrop' : 'cover'}
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0B0E]/80 text-[#F4F5F7] transition-colors hover:bg-[#0A0B0E] hover:text-[#E5A93B] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#12141A] via-[#12141A]/80 to-transparent"
          />

          <div className="absolute inset-x-6 bottom-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#A1A7B3]">
                {item.type}
                <span aria-hidden="true" className="mx-2 text-[#6E7585]">
                  ·
                </span>
                <span className="tabular-nums">{yearSpan}</span>
                <span aria-hidden="true" className="mx-2 text-[#6E7585]">
                  ·
                </span>
                {item.status}
              </p>
              <h2
                id="detail-modal-title"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F4F5F7] sm:text-3xl"
              >
                {item.title}
              </h2>
              {item.originalTitle && item.originalTitle !== item.title ? (
                <p className="mt-0.5 text-sm text-[#A1A7B3]">
                  {item.originalTitle}
                </p>
              ) : null}
            </div>

            <div className="flex items-center gap-1.5 font-mono text-lg font-semibold text-[#E5A93B] tabular-nums">
              <Star className="h-5 w-5 fill-[#E5A93B]" aria-hidden="true" />
              <span>{item.rating.toFixed(1)}</span>
              <span className="text-xs font-normal text-[#A1A7B3]">/ 10</span>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <section aria-labelledby="storyline-heading">
            <h3
              id="storyline-heading"
              className="font-display text-sm font-semibold text-[#F4F5F7]"
            >
              Storyline
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[#D0D5DF]">
              {item.fullStoryline}
            </p>
          </section>

          <section
            aria-labelledby="watch-heading"
            className="border-t border-white/[0.08] pt-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                id="watch-heading"
                className="font-display text-sm font-semibold text-[#F4F5F7]"
              >
                Where to Watch
              </h3>
              <span className="text-xs text-[#6E7585]">
                Availability varies by region
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {item.watchOn.map((option) => (
                <a
                  key={`${item.id}-${option.name}`}
                  href={option.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.1] bg-[#171A22] px-4 py-3 transition-colors hover:border-[#E5A93B]/60 hover:bg-[#1D212B]"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F4F5F7]">
                      {option.name}
                    </p>
                    {option.region ? (
                      <p className="mt-0.5 text-xs text-[#8E95A5]">
                        {option.region}
                      </p>
                    ) : null}
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-[#E5A93B]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </section>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[#6E7585]">Studio / Creator</dt>
              <dd className="mt-1 text-sm font-medium text-[#F4F5F7]">
                {item.creator}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#6E7585]">Episodes</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-[#F4F5F7] tabular-nums">
                {item.episodes}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#6E7585]">Seasons</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-[#F4F5F7] tabular-nums">
                {item.seasons}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#6E7585]">Rating</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-[#E5A93B] tabular-nums">
                {item.ratingLabel}
              </dd>
            </div>
          </dl>

          <div className="grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
            <div>
              <p className="text-xs text-[#6E7585]">Genres</p>
              <p className="mt-1 text-sm text-[#D0D5DF]">
                {item.genres.join(' · ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6E7585]">Themes</p>
              <p className="mt-1 text-sm text-[#D0D5DF]">
                {item.themes.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <button
              type="button"
              onClick={() => onToggleSave(item.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'border border-[#E5A93B]/50 bg-[#E5A93B]/15 text-[#F1C36C] hover:bg-[#E5A93B]/25'
                  : 'bg-[#E5A93B] text-[#0A0B0E] hover:bg-[#F1C36C]'
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${isSaved ? 'fill-[#E5A93B]' : ''}`}
                aria-hidden="true"
              />
              <span>
                {isSaved ? 'Saved in Watchlist' : 'Add to Watchlist'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#A1A7B3] transition-colors hover:bg-white/[0.06] hover:text-[#F4F5F7] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
