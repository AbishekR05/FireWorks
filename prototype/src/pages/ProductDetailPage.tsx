import { useState } from 'react';
import { AlertTriangle, Bookmark, Check, MessageCircle } from 'lucide-react';
import { Link } from '../lib/router';
import { useParams } from '../lib/routerHooks';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { ProductPlaceholderImage } from '../components/ProductPlaceholderImage';
import { useEnquiryShortlist } from '../context/useEnquiryShortlist';
import { buildWhatsAppEnquiryUrl, MOCK_PRODUCTS } from '../data/mockProducts';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);
  const { isShortlisted, toggleItem } = useEnquiryShortlist();

  if (!product) {
    return <NotFoundPage />;
  }

  const galleryLabels =
    product.galleryLabels.length > 0
      ? product.galleryLabels
      : [product.placeholderVisual.label];
  const activeGalleryLabel =
    galleryLabels[selectedGalleryIndex] ?? product.placeholderVisual.label;

  const relatedProducts = MOCK_PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id
  ).slice(0, 3);

  const enquiryUrl = buildWhatsAppEnquiryUrl(product);
  const shortlisted = isShortlisted(product.id);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-16 lg:px-10">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Catalogue', to: '/catalogue' },
          { label: product.categoryLabel, to: `/category/${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="grid gap-8 md:grid-cols-12 md:gap-10 lg:gap-14">
        <div className="space-y-4 md:col-span-5">
          <ProductPlaceholderImage
            label={`${product.placeholderVisual.label} — ${activeGalleryLabel}`}
            sku={product.sku}
            tone={product.placeholderVisual.tone}
            alt={`${product.imageAlt} (${activeGalleryLabel})`}
            size="modal"
          />

          {galleryLabels.length > 1 && (
            <div className="grid grid-cols-3 gap-2.5" role="group" aria-label="Product views">
              {galleryLabels.map((label, idx) => {
                const isSelected = idx === selectedGalleryIndex;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSelectedGalleryIndex(idx)}
                    aria-pressed={isSelected}
                    className={`min-h-[44px] cursor-pointer border px-2.5 py-2 text-left text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] ${
                      isSelected
                        ? 'border-[#1C1917] bg-white text-[#1C1917]'
                        : 'border-stone-200 bg-[#F5F4F0] text-[#57534E] hover:border-stone-400'
                    }`}
                  >
                    <span className="block text-[9px] tracking-[0.16em] text-[#78716C] uppercase">
                      View 0{idx + 1}
                    </span>
                    <span className="mt-0.5 block truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-6 md:col-span-7">
          <div className="border-b border-stone-200 pb-5">
            <Link
              to={`/category/${product.category}`}
              className="text-[11px] font-medium tracking-[0.2em] text-[#78716C] uppercase transition-colors hover:text-[#1C1917]"
            >
              {product.categoryLabel} · {product.sku}
            </Link>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#0C0A09] sm:text-4xl">
              {product.name}
            </h1>
          </div>

          <p className="text-base leading-[1.8] font-light text-[#44403C]">
            {product.description}
          </p>

          <dl className="divide-y divide-stone-200 border-y border-stone-200">
            <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
              <dt className="text-[11px] font-medium tracking-[0.14em] text-[#78716C] uppercase">
                Packaging
              </dt>
              <dd className="text-sm text-[#1C1917]">{product.packagingQuantity}</dd>
            </div>
            <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
              <dt className="text-[11px] font-medium tracking-[0.14em] text-[#78716C] uppercase">
                Dimensions
              </dt>
              <dd className="text-sm text-[#1C1917]">{product.unitDimensions}</dd>
            </div>
            <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
              <dt className="text-[11px] font-medium tracking-[0.14em] text-[#78716C] uppercase">
                Effect / Duration
              </dt>
              <dd className="text-sm text-[#1C1917]">{product.effectDuration}</dd>
            </div>
            <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
              <dt className="text-[11px] font-medium tracking-[0.14em] text-[#78716C] uppercase">
                Classification
              </dt>
              <dd className="text-sm text-[#1C1917]">{product.safetyClassification}</dd>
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

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2.5 bg-[#1C1917] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#FAFAF9] uppercase transition-colors duration-200 hover:bg-[#44403C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2 sm:flex-none"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire via WhatsApp
            </a>

            <button
              type="button"
              onClick={() => toggleItem(product)}
              aria-pressed={shortlisted}
              className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 border px-5 py-3.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2 ${
                shortlisted
                  ? 'border-[#B48327] bg-[#F5F4F0] text-[#1C1917]'
                  : 'border-stone-300 bg-white text-[#1C1917] hover:border-[#1C1917]'
              }`}
            >
              {shortlisted ? (
                <>
                  <Check className="h-4 w-4 text-[#B48327]" aria-hidden="true" />
                  In Enquiry Shortlist
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  Add to Shortlist
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-16 border-t border-stone-200 pt-12 sm:mt-20">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-serif text-2xl font-normal text-[#0C0A09] sm:text-3xl">
              More in {product.categoryLabel}
            </h2>
            <Link
              to={`/category/${product.category}`}
              className="border-b border-stone-400 text-xs font-medium tracking-[0.16em] text-[#1C1917] uppercase hover:border-[#1C1917]"
            >
              View Category
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
