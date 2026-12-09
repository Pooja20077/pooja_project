import React from 'react';
import { MapPin, MessageSquarePlus, Receipt, Trash2 } from 'lucide-react';

export default function CustomerReviewsSection({
  store,
  reviews,
  onOpenAddReview,
  onDeleteReview,
}) {
  return (
    <section className="mt-10 border-t border-[#E5E2DC] pt-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B85D3B]">
            Community Voices
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-[#141414]">
            Customer Reviews ({reviews.length})
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenAddReview}
          className="editorial-focus inline-flex items-center gap-2 border border-[#141414] bg-[#141414] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:border-[#B85D3B] hover:bg-[#B85D3B]"
        >
          <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Add a Review</span>
        </button>
      </div>

      {reviews.length === 0 ? (
        <div className="mt-5 border border-[#E5E2DC] bg-[#F3F1EC]/60 px-6 py-10 text-center">
          <p className="font-serif text-xl font-medium text-[#141414]">
            No customer reviews for {store.name} yet
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5C5852]">
            Visited a Coimbatore branch recently? Share your Order ID, store location, and photos with fellow shoppers.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between border border-[#E5E2DC] bg-white/85 p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#141414]">
                      {review.name}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#5C5852]">
                      <span className="inline-flex items-center gap-1 border border-[#E5E2DC] bg-[#F3F1EC] px-2 py-0.5 font-medium text-[#141414]">
                        <Receipt className="h-3 w-3 text-[#A88440]" aria-hidden="true" />
                        <span>Order: {review.orderId}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#5C5852]">
                        <MapPin className="h-3 w-3 text-[#B85D3B]" aria-hidden="true" />
                        <span>{review.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#8A847C]">
                      {review.createdAt}
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteReview(review.id)}
                      aria-label={`Delete review by ${review.name}`}
                      className="editorial-focus p-1 text-[#8A847C] transition-colors hover:text-[#B85D3B]"
                      title="Remove review"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#2A2825]">
                  {review.reviewText}
                </p>
              </div>

              {review.image && (
                <div className="mt-4 overflow-hidden border border-[#E5E2DC] bg-[#ECE9E1]">
                  <img
                    src={review.image}
                    alt={`Customer photo uploaded by ${review.name} for ${store.name}`}
                    className="max-h-64 w-full object-cover object-center"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
