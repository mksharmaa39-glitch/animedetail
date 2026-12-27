import { Search } from 'lucide-react';

export type NavTab = 'all' | 'Anime' | 'Show' | 'top' | 'watchlist';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onFocusSearch: () => void;
  watchlistCount: number;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'all', label: 'Discover' },
  { id: 'Anime', label: 'Anime' },
  { id: 'Show', label: 'Shows' },
  { id: 'top', label: 'Top Rated' },
  { id: 'watchlist', label: 'Watchlist' },
];

export function Navbar({
  activeTab,
  onSelectTab,
  onFocusSearch,
  watchlistCount,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-white/[0.08] bg-[#0A0B0E]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6">
        <button
          type="button"
          onClick={() => onSelectTab('all')}
          className="font-display text-xl font-bold tracking-tight text-[#F4F5F7] transition-colors hover:text-[#F1C36C] whitespace-nowrap shrink-0 cursor-pointer"
        >
          animedetail
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const showCount = item.id === 'watchlist' && watchlistCount > 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#F4F5F7]'
                    : 'text-[#A1A7B3] hover:text-[#F4F5F7]'
                }`}
              >
                {item.label}
                {showCount ? (
                  <span className="ml-1.5 font-mono text-xs text-[#E5A93B] tabular-nums">
                    {watchlistCount}
                  </span>
                ) : null}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#E5A93B] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onFocusSearch}
          className="inline-flex items-center gap-2 rounded-lg bg-[#E5A93B] px-4 py-2 text-sm font-semibold text-[#0A0B0E] transition-colors duration-150 hover:bg-[#F1C36C] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Search</span>
        </button>
      </div>
    </header>
  );
}
