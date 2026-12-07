import { AlertTriangle, ArrowUpRight, Bookmark, Check } from 'lucide-react';
import { Link } from '../lib/router';
import { useEnquiryShortlist } from '../context/useEnquiryShortlist';
import { buildWhatsAppEnquiryUrl } from '../data/mockProducts';
import type { Product } from '../types/catalogue';
import { ProductPlaceholderImage } from './ProductPlaceholderImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const enquiryUrl = buildWhatsAppEnquiryUrl(product);
  const { isShortlisted, toggleItem } = useEnquiryShortlist();
  const shortlisted = isShortlisted(product.id);

  return (
    <article className="group flex h-full flex-col border border-stone-200/90 bg-white p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-[0_12px_28px_-16px_rgba(28,25,23,0.14)] sm:p-5">
      <Link
        to={`/products/${product.slug}`}
        className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4"
        aria-label={`View details for ${product.name}`}
      >
        <ProductPlaceholderImage
          label={product.placeholderVisual.label}
          sku={product.sku}
          tone={product.placeholderVisual.tone}
          alt={product.imageAlt}
        />
      </Link>

      <div className="mt-4 flex flex-1 flex-col sm:mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to={`/category/${product.category}`}
            className="text-[10px] font-medium tracking-[0.2em] text-[#78716C] uppercase transition-colors hover:text-[#1C1917]"
          >
            {product.categoryLabel}
          </Link>
          {product.safetyWarning && (
            <span className="inline-flex items-center gap-1 border border-amber-300/70 bg-amber-50/70 px-2 py-0.5 text-[10px] font-medium tracking-[0.1em] text-amber-900 uppercase">
              <AlertTriangle className="h-2.5 w-2.5 shrink-0 text-amber-700" aria-hidden="true" />
              Safety Note
            </span>
          )}
        </div>

        <h3 className="mt-2.5 font-serif text-xl leading-snug font-medium text-[#0C0A09]">
          <Link
            to={`/products/${product.slug}`}
            className="transition-colors duration-200 hover:text-[#57534E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed font-light text-[#57534E]">
          {product.shortDescription}
        </p>

        <div className="mt-4 border-t border-stone-200/80 pt-3.5 sm:mt-5">
          <p className="truncate text-xs text-[#78716C]">
            <span className="font-medium text-[#44403C]">Pack:</span>{' '}
            {product.packagingQuantity}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 pt-1 sm:mt-5">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex min-h-[40px] items-center border-b border-stone-400 text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase transition-colors duration-200 hover:border-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4"
          >
            Specifications
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleItem(product)}
              aria-pressed={shortlisted}
              aria-label={
                shortlisted
                  ? `Remove ${product.name} from enquiry shortlist`
                  : `Add ${product.name} to enquiry shortlist`
              }
              title={shortlisted ? 'In enquiry shortlist' : 'Add to enquiry shortlist'}
              className={`inline-flex h-[42px] w-[42px] cursor-pointer items-center justify-center border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2 ${
                shortlisted
                  ? 'border-[#B48327] bg-[#F5F4F0] text-[#1C1917]'
                  : 'border-stone-300 bg-white text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917]'
              }`}
            >
              {shortlisted ? (
                <Check className="h-3.5 w-3.5 text-[#B48327]" aria-hidden="true" />
              ) : (
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 bg-[#1C1917] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#FAFAF9] uppercase transition-colors duration-200 hover:bg-[#44403C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2"
            >
              Enquire
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
