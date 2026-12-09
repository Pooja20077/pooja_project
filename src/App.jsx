import React, { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StoreCard from './components/StoreCard';
import StoreDetailView from './components/StoreDetailView';
import Footer from './components/Footer';
import { CBE_HUB_FILTERS, storesData } from './data/storesData';

const REVIEWS_STORAGE_KEY = 'cbe_style_edit_reviews_v1';

function loadSavedReviews() {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function getStoreIdFromHash() {
  const hash = window.location.hash;
  if (!hash.startsWith('#store/')) return null;
  const slug = hash.replace('#store/', '').trim();
  return storesData.some((s) => s.id === slug) ? slug : null;
}

export default function App() {
  const [selectedStoreId, setSelectedStoreId] = useState(() => getStoreIdFromHash());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [selectedHub, setSelectedHub] = useState('all');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewsByStore, setReviewsByStore] = useState(() => loadSavedReviews());

  // Persist customer reviews across sessions
  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviewsByStore));
    } catch {
      // Ignore storage quota errors cleanly while keeping reviews in memory
    }
  }, [reviewsByStore]);

  // Sync browser back/forward navigation with #store/<id> hash
  useEffect(() => {
    const handleHashChange = () => {
      setSelectedStoreId(getStoreIdFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Support Escape key to return from a store page to the Top 10 grid (when modal isn't open)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && selectedStoreId && !isReviewModalOpen) {
        handleBackHome();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStoreId, isReviewModalOpen]);

  const handleSelectStore = (storeId) => {
    setSelectedStoreId(storeId);
    window.history.pushState(null, '', `#store/${storeId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackHome = () => {
    setSelectedStoreId(null);
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBudget('all');
    setSelectedHub('all');
  };

  const handleAddReview = (storeId, newReview) => {
    setReviewsByStore((prev) => ({
      ...prev,
      [storeId]: [newReview, ...(prev[storeId] || [])],
    }));
  };

  const handleDeleteReview = (storeId, reviewId) => {
    setReviewsByStore((prev) => ({
      ...prev,
      [storeId]: (prev[storeId] || []).filter((item) => item.id !== reviewId),
    }));
  };

  const filteredStores = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const activeHubConfig = CBE_HUB_FILTERS.find((h) => h.id === selectedHub);

    return storesData.filter((store) => {
      const matchesBudget =
        selectedBudget === 'all' || store.budgetTags.includes(selectedBudget);

      const matchesHub =
        selectedHub === 'all' ||
        (activeHubConfig?.matchTerms &&
          store.locations.some((loc) =>
            activeHubConfig.matchTerms.some((term) =>
              loc.toLowerCase().includes(term.toLowerCase())
            )
          ));

      const matchesSearch =
        !normalizedQuery ||
        store.name.toLowerCase().includes(normalizedQuery) ||
        store.category.toLowerCase().includes(normalizedQuery) ||
        store.locations.some((loc) => loc.toLowerCase().includes(normalizedQuery));

      return matchesBudget && matchesHub && matchesSearch;
    });
  }, [searchQuery, selectedBudget, selectedHub]);

  const activeStoreIndex = useMemo(
    () => storesData.findIndex((s) => s.id === selectedStoreId),
    [selectedStoreId]
  );

  const activeStore = activeStoreIndex >= 0 ? storesData[activeStoreIndex] : null;
  const previousStore =
    activeStoreIndex >= 0
      ? storesData[(activeStoreIndex - 1 + storesData.length) % storesData.length]
      : null;
  const nextStore =
    activeStoreIndex >= 0
      ? storesData[(activeStoreIndex + 1) % storesData.length]
      : null;

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedBudget !== 'all' || selectedHub !== 'all';

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#141414]">
      <Header
        activeStore={activeStore}
        onBackHome={handleBackHome}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedBudget={selectedBudget}
        onBudgetChange={setSelectedBudget}
        selectedHub={selectedHub}
        onHubChange={setSelectedHub}
      />

      <div className="flex-1">
        {activeStore ? (
          <StoreDetailView
            store={activeStore}
            previousStore={previousStore}
            nextStore={nextStore}
            reviews={reviewsByStore[activeStore.id] || []}
            onAddReview={handleAddReview}
            onDeleteReview={handleDeleteReview}
            onReviewModalChange={setIsReviewModalOpen}
            onBackHome={handleBackHome}
            onSelectStore={handleSelectStore}
          />
        ) : (
          <main className="animate-editorial-in pb-10">
            <Hero
              totalCount={storesData.length}
              filteredCount={filteredStores.length}
              hasActiveFilters={hasActiveFilters}
              onResetFilters={handleResetFilters}
            />

            <section
              aria-label="Top 10 Fashion Stores in Coimbatore"
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            >
              {filteredStores.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                  {filteredStores.map((store) => (
                    <StoreCard
                      key={store.id}
                      store={store}
                      onSelect={handleSelectStore}
                    />
                  ))}
                </div>
              ) : (
                <div className="border border-[#E5E2DC] bg-[#F3F1EC]/60 px-6 py-16 text-center">
                  <p className="font-serif text-2xl font-medium text-[#141414]">
                    No Coimbatore stores match those filters
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5852]">
                    Try clearing your search term or switching back to &ldquo;All CBE&rdquo; to
                    browse all 10 curated fashion destinations.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="editorial-focus mt-6 border border-[#141414] bg-[#141414] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#B85D3B] hover:border-[#B85D3B]"
                  >
                    Show All 10 Stores
                  </button>
                </div>
              )}
            </section>
          </main>
        )}
      </div>

      <Footer />
    </div>
  );
}
