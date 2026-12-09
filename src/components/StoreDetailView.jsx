import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  MessageSquarePlus,
  Sparkles,
  Star,
} from 'lucide-react';
import AddReviewModal from './AddReviewModal';
import CustomerReviewsSection from './CustomerReviewsSection';

export default function StoreDetailView({
  store,
  previousStore,
  nextStore,
  reviews,
  onAddReview,
  onDeleteReview,
  onReviewModalChange,
  onBackHome,
  onSelectStore,
}) {
  const [imageError, setImageError] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const reviewsSectionRef = useRef(null);

  useEffect(() => {
    setImageError(false);
    setIsReviewModalOpen(false);
  }, [store.id]);

  useEffect(() => {
    onReviewModalChange?.(isReviewModalOpen);
    return () => onReviewModalChange?.(false);
  }, [isReviewModalOpen, onReviewModalChange]);

  const handlePostReview = (newReview) => {
    onAddReview(store.id, newReview);
    window.setTimeout(() => {
      reviewsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <main className="animate-editorial-in mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Top Back Navigation */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2DC] pb-4">
        <button
          type="button"
          onClick={onBackHome}
          className="editorial-focus inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141414] transition-colors hover:text-[#B85D3B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Top 10 CBE Stores</span>
        </button>

        <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#7A756D]">
          Rank {store.rank} of 10 · Coimbatore Guide
        </span>
      </div>

      {/* Store Hero Spread */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Large Editorial Banner Image */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#E5E2DC] bg-[#ECE9E1]">
            {!imageError ? (
              <img
                src={store.image}
                alt={store.imageAlt}
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#EFECE5] p-8 text-center">
                <span className="font-serif text-6xl font-medium text-[#141414]/25">
                  {store.rank}
                </span>
                <span className="mt-2 text-xs uppercase tracking-[0.2em] text-[#7A756D]">
                  {store.name}
                </span>
              </div>
            )}

            <div className="absolute left-4 top-4 bg-[#141414] px-3 py-1 font-serif text-sm font-medium tracking-widest text-[#FAF9F6]">
              NO. {store.rank}
            </div>
          </div>
        </div>

        {/* Store Header Metadata, Overall Score & ADD A REVIEW Button */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="bg-[#B85D3B]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B85D3B]">
              {store.category}
            </span>
            <span className="border border-[#E5E2DC] bg-[#F3F1EC] px-2.5 py-1 text-xs font-semibold text-[#141414]">
              Price Tier: {store.priceTier}
            </span>
            <span className="border border-[#E5E2DC] bg-white px-2.5 py-1 text-xs font-medium text-[#5C5852]">
              {store.branchBadge}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#141414] sm:text-5xl lg:text-6xl">
            {store.name}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[#4F4B45] sm:text-lg">
            {store.verdict}
          </p>

          {/* Rating Badge + ADD A REVIEW Button */}
          <div className="mt-7 flex flex-wrap items-stretch gap-3.5">
            <div className="inline-flex flex-wrap items-center gap-5 border border-[#E5E2DC] bg-[#F3F1EC]/80 px-5 py-4">
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-4xl font-semibold tracking-tight text-[#141414] sm:text-5xl">
                  {store.overallRating.toFixed(1)}
                </span>
                <span className="text-sm font-medium text-[#7A756D]">/ 5.0</span>
              </div>

              <div className="h-10 w-px bg-[#E5E2DC]" aria-hidden="true" />

              <div>
                <div className="flex items-center gap-1 text-[#A88440]">
                  {[1, 2, 3, 4, 5].map((starIndex) => (
                    <Star
                      key={starIndex}
                      className={`h-4 w-4 ${
                        starIndex <= Math.round(store.overallRating)
                          ? 'fill-[#A88440] text-[#A88440]'
                          : 'text-[#D5D0C6]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#5C5852]">
                  CBE Style Edit Score
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsReviewModalOpen(true)}
              className="editorial-focus inline-flex items-center justify-center gap-2.5 border border-[#141414] bg-[#141414] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6] transition-colors hover:border-[#B85D3B] hover:bg-[#B85D3B]"
            >
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              <span>ADD A REVIEW</span>
            </button>
          </div>
        </div>
      </section>

      {/* Coimbatore Store Locations Section */}
      <section className="mt-10 border-t border-[#E5E2DC] pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-2xl font-medium text-[#141414]">
            Coimbatore Store Locations
          </h2>
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#7A756D]">
            {store.locations.length}{' '}
            {store.locations.length === 1 ? 'Branch' : 'Branches'} in CBE
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {store.locations.map((branch) => (
            <div
              key={branch}
              className="flex items-center gap-2.5 border border-[#E5E2DC] bg-white/75 px-3.5 py-2.5 text-sm font-medium text-[#141414]"
            >
              <MapPin
                className="h-4 w-4 shrink-0 text-[#B85D3B]"
                aria-hidden="true"
              />
              <span>{branch}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Must-Buy Picks Strip */}
      <section className="mt-10 bg-[#141414] p-6 text-[#FAF9F6] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#C89D54]" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-medium tracking-tight text-[#FAF9F6]">
              Must-Buy Picks at {store.name}
            </h2>
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#C89D54]">
            3 Standout Categories
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {store.mustBuyPicks.map((pick, index) => (
            <div
              key={pick.item}
              className="border-t border-white/15 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0 first:border-0 first:pl-0 first:pt-0"
            >
              <span className="font-serif text-sm italic text-[#C89D54]">
                0{index + 1}
              </span>
              <h3 className="mt-1 text-base font-semibold text-[#FAF9F6]">
                {pick.item}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#CFCBC4]">
                {pick.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews Section */}
      <div ref={reviewsSectionRef}>
        <CustomerReviewsSection
          store={store}
          reviews={reviews}
          onOpenAddReview={() => setIsReviewModalOpen(true)}
          onDeleteReview={(reviewId) => onDeleteReview(store.id, reviewId)}
        />
      </div>

      {/* Bottom Previous / Next Store Navigation */}
      <nav
        aria-label="Store navigation"
        className="mt-10 grid grid-cols-1 gap-3 border-t border-[#E5E2DC] pt-8 sm:grid-cols-2"
      >
        <button
          type="button"
          onClick={() => onSelectStore(previousStore.id)}
          className="editorial-focus group flex items-center justify-between border border-[#E5E2DC] bg-white/80 px-5 py-4 text-left transition-colors hover:border-[#141414] hover:bg-[#F3F1EC]"
        >
          <div>
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A756D]">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Previous Store</span>
            </span>
            <p className="mt-1 font-serif text-xl font-medium text-[#141414]">
              {previousStore.rank} · {previousStore.name}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectStore(nextStore.id)}
          className="editorial-focus group flex items-center justify-end border border-[#E5E2DC] bg-white/80 px-5 py-4 text-right transition-colors hover:border-[#141414] hover:bg-[#F3F1EC]"
        >
          <div>
            <span className="flex items-center justify-end gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A756D]">
              <span>Next Store</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
            <p className="mt-1 font-serif text-xl font-medium text-[#141414]">
              {nextStore.rank} · {nextStore.name}
            </p>
          </div>
        </button>
      </nav>

      {/* Add Review Modal */}
      <AddReviewModal
        store={store}
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSubmitReview={handlePostReview}
      />
    </main>
  );
}
