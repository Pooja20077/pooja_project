import React, { useState } from 'react';
import { ArrowRight, MapPin, Star } from 'lucide-react';

export default function StoreCard({ store, onSelect }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex flex-col border border-[#E5E2DC] bg-[#FAF9F6] transition-all duration-300 hover:border-[#141414]/40 hover:shadow-[0_12px_32px_-16px_rgba(20,20,20,0.12)]">
      <button
        type="button"
        onClick={() => onSelect(store.id)}
        className="editorial-focus flex h-full w-full flex-col text-left"
        aria-label={`Read review for Rank ${store.rank} ${store.name}, rated ${store.overallRating} out of 5`}
      >
        {/* Editorial Cover Image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECE9E1]">
          {!imageError ? (
            <img
              src={store.image}
              alt={store.imageAlt}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#EFECE5] p-6 text-center">
              <span className="font-serif text-5xl font-medium text-[#141414]/30">
                {store.rank}
              </span>
              <span className="mt-2 text-xs uppercase tracking-[0.2em] text-[#7A756D]">
                {store.name}
              </span>
            </div>
          )}

          {/* Subtle bottom vignette for crisp badge contrast */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

          {/* Rank Badge (Top Left) */}
          <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
            <span className="inline-flex items-center justify-center bg-[#141414] px-2.5 py-1 font-serif text-sm font-medium tracking-wider text-[#FAF9F6]">
              {store.rank}
            </span>
          </div>

          {/* Overall Rating Badge (Top Right) */}
          <div className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 border border-[#E5E2DC]/80 bg-[#FAF9F6]/95 px-2.5 py-1 text-xs font-semibold text-[#141414] backdrop-blur-sm">
            <Star
              className="h-3 w-3 fill-[#A88440] text-[#A88440]"
              aria-hidden="true"
            />
            <span>{store.overallRating.toFixed(1)} / 5</span>
          </div>

          {/* Coimbatore Branch Count Badge (Bottom Left over Image) */}
          <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 bg-[#FAF9F6]/95 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#141414] backdrop-blur-sm">
            <MapPin className="h-3 w-3 text-[#B85D3B]" aria-hidden="true" />
            <span>{store.branchBadge}</span>
          </div>
        </div>

        {/* Card Metadata & Verdict */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            {/* Category Tag */}
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B85D3B]">
              {store.category}
            </p>

            {/* Store Name + Price Tier */}
            <div className="mt-1.5 flex items-baseline justify-between gap-3">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141414] transition-colors group-hover:text-[#B85D3B]">
                {store.name}
              </h2>
              <span
                className="shrink-0 border border-[#E5E2DC] bg-[#F3F1EC] px-2 py-0.5 text-xs font-semibold tracking-wider text-[#3D3A35]"
                title={`Price tier: ${store.priceTier}`}
              >
                {store.priceTier}
              </span>
            </div>

            {/* Crisp One-Line Editorial Verdict */}
            <p className="mt-2.5 text-sm leading-relaxed text-[#4F4B45]">
              {store.verdict}
            </p>
          </div>

          {/* Footer Cue */}
          <div className="mt-5 flex items-center justify-between border-t border-[#E5E2DC] pt-3.5">
            <span className="truncate pr-3 text-xs text-[#7A756D]">
              {store.locations[0]}
              {store.locations.length > 1 ? ` +${store.locations.length - 1} more` : ''}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#141414] transition-colors group-hover:text-[#B85D3B]">
              <span>Read Review</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
