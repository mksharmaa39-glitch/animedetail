import { Bookmark, Star, Tv } from 'lucide-react';
import { TitleEntry } from '../data/catalog';
import { PosterArtwork } from './PosterArtwork';

interface ShowCardProps {
  item: TitleEntry;
  isSaved: boolean;
  useOfficialPosters: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (item: TitleEntry) => void;
}

export function ShowCard({
  item,
  isSaved,
  useOfficialPosters,
  onToggleSave,
  onSelect,
}: ShowCardProps) {
  const visiblePlatforms = item.watchOn.slice(0, 3);
  const extraCount = item.watchOn.length - visiblePlatforms.length;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#12141A] transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#161921]">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="block w-full text-left cursor-pointer focus-visible:outline-offset-[-2px]"
        aria-label={`View details for ${item.title}`}
      >
        <PosterArtwork
          item={item}
          aspectClass="aspect-[4/3]"
          useOfficialPosters={useOfficialPosters}
          fitMode={useOfficialPosters ? 'backdrop' : 'cover'}
        />
      </button>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[#A1A7B3]">
            <span className="truncate">{item.type}</span>
            <span aria-hidden="true" className="text-[#6E7585]">
              ·
            </span>
            <span className="tabular-nums whitespace-nowrap shrink-0">
              {item.year}
            </span>
            <span aria-hidden="true" className="text-[#6E7585]">
              ·
            </span>
            <span className="truncate">{item.genres[0]}</span>
          </div>

          <span
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#E5A93B] tabular-nums whitespace-nowrap shrink-0"
            aria-label={`Rated ${item.rating} out of 10`}
          >
            <Star className="h-3.5 w-3.5 fill-[#E5A93B]" aria-hidden="true" />
            {item.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(item)}
          className="text-left cursor-pointer"
        >
          <h3 className="font-display text-lg font-semibold leading-snug text-[#F4F5F7] transition-colors group-hover:text-[#F1C36C]">
            {item.title}
          </h3>
        </button>

        <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-[#A1A7B3]">
          {item.shortStoryline}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-[#8E95A5]">
          <Tv className="h-3.5 w-3.5 shrink-0 text-[#6E7585]" aria-hidden="true" />
          <span className="truncate">
            <span className="text-[#6E7585]">Watch: </span>
            {visiblePlatforms.map((platform) => platform.name).join(' · ')}
            {extraCount > 0 ? ` +${extraCount}` : ''}
          </span>
        </div>

        <div className="mt-0.5 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="text-xs font-semibold text-[#F4F5F7] transition-colors hover:text-[#E5A93B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Details &amp; Watch
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(item.id)}
            aria-pressed={isSaved}
            aria-label={
              isSaved
                ? `Remove ${item.title} from watchlist`
                : `Save ${item.title} to watchlist`
            }
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSaved
                ? 'bg-[#E5A93B]/15 text-[#F1C36C] hover:bg-[#E5A93B]/25'
                : 'text-[#A1A7B3] hover:bg-white/[0.06] hover:text-[#F4F5F7]'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#E5A93B] text-[#E5A93B]' : ''}`}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
