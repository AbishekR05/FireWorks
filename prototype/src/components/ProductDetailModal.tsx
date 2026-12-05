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
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-5 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700">
              {product.categoryLabel} · {product.sku}
            </span>
            <h2
              id="product-modal-title"
              className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl"
            >
              {product.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="cursor-pointer rounded-full border border-zinc-200 p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <ProductPlaceholderImage
            label={product.placeholderVisual.label}
            sku={product.sku}
            tone={product.placeholderVisual.tone}
            alt={product.imageAlt}
            size="modal"
          />

          <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
            {product.description}
          </p>

          <dl className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-zinc-500">Packaging Quantity</dt>
              <dd className="mt-0.5 text-sm font-medium text-zinc-900">
                {product.packagingQuantity}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500">Dimensions</dt>
              <dd className="mt-0.5 text-sm font-medium text-zinc-900">
                {product.unitDimensions}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500">Effect / Duration</dt>
              <dd className="mt-0.5 text-sm font-medium text-zinc-900">
                {product.effectDuration}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500">Classification</dt>
              <dd className="mt-0.5 text-sm font-medium text-zinc-900">
                {product.safetyClassification}
              </dd>
            </div>
          </dl>

          {product.safetyWarning && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Product-Specific Safety Note (Illustrative)</p>
                <p className="mt-1 leading-relaxed text-amber-900">{product.safetyWarning}</p>
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-zinc-500">
              Mock WhatsApp enquiry link — pre-fills product name and SKU.
            </p>
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
