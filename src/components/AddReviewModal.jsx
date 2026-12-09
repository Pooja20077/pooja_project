import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, MapPin, Trash2, X } from 'lucide-react';

/**
 * Compresses an uploaded image file into a lightweight data URL so multiple
 * photo reviews fit comfortably in browser localStorage.
 */
function readAndCompressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image.'));
    reader.onload = () => {
      const rawDataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1000;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(rawDataUrl);
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export default function AddReviewModal({ store, isOpen, onClose, onSubmitReview }) {
  const [name, setName] = useState('');
  const [orderId, setOrderId] = useState('');
  const [location, setLocation] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [imageName, setImageName] = useState('');
  const [error, setError] = useState('');
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  const fileInputRef = useRef(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setName('');
    setOrderId('');
    setLocation(store.locations.length === 1 ? store.locations[0] : '');
    setReviewText('');
    setImagePreview('');
    setImageName('');
    setError('');
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen, store]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WEBP).');
      return;
    }
    setError('');
    setIsProcessingImage(true);
    try {
      const compressed = await readAndCompressImage(file);
      setImagePreview(compressed);
      setImageName(file.name);
    } catch {
      setError('Unable to load that image. Please try another file.');
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview('');
    setImageName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedOrderId = orderId.trim();
    const trimmedReview = reviewText.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!trimmedOrderId) {
      setError('Please enter your Order ID.');
      return;
    }
    if (!location) {
      setError('Please select a Coimbatore store location.');
      return;
    }
    if (!trimmedReview) {
      setError('Please write your review before posting.');
      return;
    }

    onSubmitReview({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      storeId: store.id,
      name: trimmedName,
      orderId: trimmedOrderId,
      location,
      reviewText: trimmedReview,
      image: imagePreview || null,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-review-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-editorial-in relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#E5E2DC] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B85D3B]">
              Customer Review · {store.name}
            </p>
            <h2
              id="add-review-modal-title"
              className="mt-1 font-serif text-2xl font-medium text-[#141414] sm:text-3xl"
            >
              Share Your Shopping Experience
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close review modal"
            className="editorial-focus border border-[#E5E2DC] bg-white p-2 text-[#5C5852] transition-colors hover:border-[#141414] hover:text-[#141414]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Review Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="border border-[#B85D3B]/40 bg-[#B85D3B]/10 px-3.5 py-2.5 text-xs font-medium text-[#8F3E20]"
            >
              {error}
            </div>
          )}

          {/* Name & Order ID */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="review-name"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D3A35]"
              >
                Name <span className="text-[#B85D3B]">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="review-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya Krishnan"
                className="editorial-focus mt-1.5 w-full border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#9A948B] focus:border-[#141414]"
              />
            </div>

            <div>
              <label
                htmlFor="review-order-id"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D3A35]"
              >
                Order ID <span className="text-[#B85D3B]">*</span>
              </label>
              <input
                id="review-order-id"
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. CBE-84920"
                className="editorial-focus mt-1.5 w-full border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#9A948B] focus:border-[#141414]"
              />
            </div>
          </div>

          {/* Select Location */}
          <div>
            <label
              htmlFor="review-location"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D3A35]"
            >
              Select Location <span className="text-[#B85D3B]">*</span>
            </label>
            <div className="relative mt-1.5">
              <MapPin
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B85D3B]"
                aria-hidden="true"
              />
              <select
                id="review-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="editorial-focus w-full appearance-none border border-[#E5E2DC] bg-white py-2.5 pl-9 pr-8 text-sm text-[#141414] focus:border-[#141414] cursor-pointer"
              >
                <option value="">Select {store.name} branch in Coimbatore...</option>
                {store.locations.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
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

          {/* Upload an Image */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D3A35]">
              Upload an Image <span className="font-normal text-[#7A756D]">(Optional)</span>
            </span>

            <input
              ref={fileInputRef}
              id="review-image-upload"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="sr-only"
            />

            {!imagePreview ? (
              <label
                htmlFor="review-image-upload"
                className="editorial-focus mt-1.5 flex cursor-pointer items-center justify-center gap-2.5 border border-dashed border-[#C9C3B8] bg-[#F3F1EC]/60 px-4 py-5 text-sm text-[#4F4B45] transition-colors hover:border-[#141414] hover:bg-[#F3F1EC]"
              >
                <ImagePlus className="h-4 w-4 text-[#B85D3B]" aria-hidden="true" />
                <span>
                  {isProcessingImage
                    ? 'Processing image...'
                    : 'Click to upload outfit, receipt, or store photo'}
                </span>
              </label>
            ) : (
              <div className="mt-1.5 flex items-center justify-between gap-4 border border-[#E5E2DC] bg-white p-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={imagePreview}
                    alt="Uploaded review preview"
                    className="h-16 w-16 shrink-0 border border-[#E5E2DC] object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#141414]">
                      {imageName || 'Uploaded photo'}
                    </p>
                    <label
                      htmlFor="review-image-upload"
                      className="mt-1 inline-block cursor-pointer text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B85D3B] hover:underline"
                    >
                      Change Image
                    </label>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  aria-label="Remove uploaded image"
                  className="editorial-focus shrink-0 border border-[#E5E2DC] p-2 text-[#7A756D] transition-colors hover:border-[#B85D3B] hover:text-[#B85D3B]"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Review Textarea */}
          <div>
            <label
              htmlFor="review-text"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D3A35]"
            >
              Your Review <span className="text-[#B85D3B]">*</span>
            </label>
            <textarea
              id="review-text"
              rows={4}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder={`Share what you bought at ${store.name}, fit, fabric feel, or billing experience...`}
              className="editorial-focus mt-1.5 w-full resize-y border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#141414] placeholder:text-[#9A948B] focus:border-[#141414]"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E5E2DC] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="editorial-focus border border-[#E5E2DC] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5852] transition-colors hover:border-[#141414] hover:text-[#141414]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isProcessingImage}
              className="editorial-focus bg-[#141414] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6] transition-colors hover:bg-[#B85D3B] disabled:opacity-50"
            >
              Post Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
