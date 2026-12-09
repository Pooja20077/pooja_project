import React from 'react';
import { RotateCcw } from 'lucide-react';

export default function Hero({
  totalCount,
  filteredCount,
  hasActiveFilters,
  onResetFilters,
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 pb-5 sm:px-6 sm:pt-8 sm:pb-6 lg:px-8">
      <div className="flex flex-col gap-3 border-b border-[#E5E2DC] pb-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B85D3B]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B85D3B]">
              Coimbatore Fashion Index · 2026 Edition
            </p>
          </div>
          <h1 className="font-serif text-3xl font-medium tracking-tight text-[#141414] sm:text-4xl">
            The Top 10 Stores Defining Coimbatore Style
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#524E48] sm:text-[15px]">
            Critical reviews of the city&apos;s essential wardrobe stops—from RS Puram high-street
            racks to Prozone, Brookefields, and Fun Republic.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-end">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#6E6961]">
            Showing <strong className="text-[#141414]">{filteredCount}</strong> of {totalCount}{' '}
            Stores
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="editorial-focus inline-flex items-center gap-1 border border-[#E5E2DC] bg-[#F3F1EC] px-2.5 py-1 text-xs font-medium text-[#B85D3B] transition-colors hover:border-[#B85D3B]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
