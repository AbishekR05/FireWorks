import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppEnquiryUrl } from '../data/mockProducts';
import type { Product } from '../types/catalogue';
import { ProductPlaceholderImage } from './ProductPlaceholderImage';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export function ProductCard({ product, onSelectProduct }: ProductCardProps) {
  const enquiryUrl = buildWhatsAppEnquiryUrl(product);

  return (
    <article className="group flex h-full flex-col border border-stone-200/90 bg-white p-4 transition-colors duration-300 hover:border-stone-400 sm:p-5">
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4"
        aria-label={`View details for ${product.name}`}
      >
        <ProductPlaceholderImage
          label={product.placeholderVisual.label}
          sku={product.sku}
          tone={product.placeholderVisual.tone}
          alt={product.imageAlt}
        />
      </button>

      <div className="mt-4 flex flex-1 flex-col sm:mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-medium tracking-[0.2em] text-[#78716C] uppercase">
            {product.categoryLabel}
          </span>
          {product.safetyWarning && (
            <span className="inline-flex items-center gap-1 border border-amber-300/70 bg-amber-50/70 px-2 py-0.5 text-[10px] font-medium tracking-[0.1em] text-amber-900 uppercase">
              <AlertTriangle className="h-2.5 w-2.5 shrink-0 text-amber-700" aria-hidden="true" />
              Safety Note
            </span>
          )}
        </div>

        <h3 className="mt-2.5 font-serif text-xl leading-snug font-medium text-[#0C0A09]">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="cursor-pointer text-left transition-colors duration-200 hover:text-[#57534E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2"
          >
            {product.name}
          </button>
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

        <div className="mt-4 flex items-center justify-between gap-3 pt-1 sm:mt-5">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="inline-flex min-h-[40px] cursor-pointer items-center border-b border-stone-400 text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase transition-colors duration-200 hover:border-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4"
          >
            Specifications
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
    </article>
  );
}
