import React from 'react';
import { ArrowLeft, MapPin, Search, X } from 'lucide-react';
import { BUDGET_FILTERS, CBE_HUB_FILTERS } from '../data/storesData';

export default function Header({
  activeStore,
  onBackHome,
  searchQuery,
  onSearchChange,
  selectedBudget,
  onBudgetChange,
  selectedHub,
  onHubChange,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E2DC] bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Primary masthead row */}
        <div className="flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          {/* Site Title & Subtitle */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="editorial-focus group text-left"
              aria-label="CBE Style Edit Home"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif text-2xl font-semibold tracking-tight text-[#141414] transition-colors group-hover:text-[#B85D3B] sm:text-[26px]">
                  CBE Style Edit
                </span>
                <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A88440] sm:inline-block">
                  Vol. 01
                </span>
              </div>
              <p className="text-xs font-normal tracking-wide text-[#5C5852]">
                Coimbatore&apos;s Top 10 Fashion Stores
              </p>
            </button>

            {activeStore && (
              <button
                type="button"
                onClick={onBackHome}
                className="editorial-focus inline-flex items-center gap-1.5 border border-[#E5E2DC] bg-[#F3F1EC] px-3 py-1.5 text-xs font-medium text-[#141414] transition-colors hover:border-[#141414] lg:hidden"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Top 10</span>
              </button>
            )}
          </div>

          {/* Search + Hub Filter (Home View) OR Quick Back Cue (Review View) */}
          {!activeStore ? (
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:flex-1 lg:justify-end">
              {/* Search Bar */}
              <div className="relative w-full sm:max-w-xs lg:w-72">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A756D]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search store or CBE area..."
                  aria-label="Search by store name or Coimbatore location"
                  className="editorial-focus w-full border border-[#E5E2DC] bg-white/80 py-2 pl-9 pr-8 text-sm text-[#141414] placeholder:text-[#8A847C] transition-colors focus:border-[#141414] focus:bg-white"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="editorial-focus absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#7A756D] hover:text-[#141414]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Coimbatore Hub Dropdown */}
              <div className="relative sm:w-48">
                <MapPin
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#B85D3B]"
                  aria-hidden="true"
                />
                <select
                  value={selectedHub}
                  onChange={(e) => onHubChange(e.target.value)}
                  aria-label="Filter by Coimbatore hub"
                  className="editorial-focus w-full appearance-none border border-[#E5E2DC] bg-white/80 py-2 pl-8 pr-8 text-sm font-medium text-[#141414] transition-colors hover:border-[#141414]/50 focus:border-[#141414] focus:bg-white cursor-pointer"
                >
                  {CBE_HUB_FILTERS.map((hub) => (
                    <option key={hub.id} value={hub.id}>
                      {hub.label}
                    </option>
                  ))}
                </select>
                <span
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#7A756D]"
                  aria-hidden="true"
                >
                  ▾
                </span>
              </div>
            </div>
          ) : (
            <div className="hidden items-center gap-4 lg:flex">
              <span className="text-xs uppercase tracking-[0.16em] text-[#7A756D]">
                Review {activeStore.rank} / 10 · {activeStore.name}
              </span>
              <button
                type="button"
                onClick={onBackHome}
                className="editorial-focus inline-flex items-center gap-2 border border-[#E5E2DC] bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#141414] transition-colors hover:border-[#141414] hover:bg-[#F3F1EC]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Top 10 CBE Stores</span>
              </button>
            </div>
          )}
        </div>

        {/* Budget / Vibe Filter Pills Row (Home View only) */}
        {!activeStore && (
          <div className="flex items-center justify-between gap-3 border-t border-[#E5E2DC]/80 py-2.5 overflow-x-auto">
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label="Filter stores by budget tier"
            >
              <span className="mr-1 hidden text-[11px] font-medium uppercase tracking-[0.15em] text-[#7A756D] sm:inline">
                Budget:
              </span>
              {BUDGET_FILTERS.map((pill) => {
                const isActive = selectedBudget === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => onBudgetChange(pill.id)}
                    aria-pressed={isActive}
                    className={`editorial-focus whitespace-nowrap px-3.5 py-1 text-xs font-medium tracking-wide transition-all ${
                      isActive
                        ? 'border border-[#141414] bg-[#141414] text-[#FAF9F6]'
                        : 'border border-[#E5E2DC] bg-[#F3F1EC]/70 text-[#3D3A35] hover:border-[#141414]/40 hover:bg-[#F3F1EC]'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <span className="hidden whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-[#8A847C] md:inline">
              Curated Editorial Ratings
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
