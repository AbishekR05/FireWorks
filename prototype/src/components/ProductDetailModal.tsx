import { useEffect } from 'react';
import { AlertTriangle, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppEnquiryUrl } from '../data/mockProducts';
import type { Product } from '../types/catalogue';
import { ProductPlaceholderImage } from './ProductPlaceholderImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;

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
  }, [product, onClose]);

  if (!product) return null;

  const enquiryUrl = buildWhatsAppEnquiryUrl(product);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-[#0C0A09]/55 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto border-t border-stone-300 bg-[#FAFAF9] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:max-h-[90vh] sm:border sm:p-8 lg:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4 sm:pb-5">
          <div>
            <span className="text-[11px] font-medium tracking-[0.2em] text-[#78716C] uppercase">
              {product.categoryLabel} · {product.sku}
            </span>
            <h2
              id="product-modal-title"
              className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-[#0C0A09] sm:mt-2 sm:text-3xl"
            >
              {product.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-stone-300 text-[#57534E] transition-colors hover:border-[#1C1917] hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid gap-6 sm:mt-7 sm:gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <ProductPlaceholderImage
              label={product.placeholderVisual.label}
              sku={product.sku}
              tone={product.placeholderVisual.tone}
              alt={product.imageAlt}
              size="modal"
            />
          </div>

          <div className="space-y-5 sm:space-y-6 md:col-span-7">
            <p className="text-sm leading-[1.75] font-light text-[#44403C] sm:text-base sm:leading-[1.8]">
              {product.description}
            </p>

            <dl className="divide-y divide-stone-200 border-y border-stone-200">
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#78716C] uppercase">
                  Packaging
                </dt>
                <dd className="text-sm font-normal text-[#1C1917]">
                  {product.packagingQuantity}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#78716C] uppercase">
                  Dimensions
                </dt>
                <dd className="text-sm font-normal text-[#1C1917]">
                  {product.unitDimensions}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#78716C] uppercase">
                  Effect / Duration
                </dt>
                <dd className="text-sm font-normal text-[#1C1917]">
                  {product.effectDuration}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                <dt className="text-[11px] font-medium tracking-[0.14em] text-[#78716C] uppercase">
                  Classification
                </dt>
                <dd className="text-sm font-normal text-[#1C1917]">
                  {product.safetyClassification}
                </dd>
              </div>
            </dl>

            {product.safetyWarning && (
              <div className="flex items-start gap-3 border border-amber-300/80 bg-amber-50/70 p-4 text-sm text-amber-950">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase">
                    Product Safety Note (Illustrative)
                  </p>
                  <p className="mt-1 leading-relaxed font-light text-amber-900">
                    {product.safetyWarning}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <p className="text-[11px] text-[#78716C]">
                Mock WhatsApp enquiry — pre-fills product title and SKU.
              </p>
              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[#1C1917] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#FAFAF9] uppercase transition-colors duration-200 hover:bg-[#44403C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
