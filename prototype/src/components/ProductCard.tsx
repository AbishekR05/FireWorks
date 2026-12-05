import { AlertTriangle, ArrowUpRight, Eye, Package } from 'lucide-react';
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
    <article className="group flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white p-4 transition-all duration-200 hover:border-zinc-300 hover:shadow-sm">
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="w-full cursor-pointer rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
        aria-label={`View details for ${product.name}`}
      >
        <ProductPlaceholderImage
          label={product.placeholderVisual.label}
          sku={product.sku}
          tone={product.placeholderVisual.tone}
          alt={product.imageAlt}
        />
      </button>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700">
            {product.categoryLabel}
          </span>
          {product.safetyWarning && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
              <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
              Safety Note
            </span>
          )}
        </div>

        <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-950">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="cursor-pointer text-left transition-colors hover:text-zinc-700 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-600">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center gap-2 border-t border-zinc-100 pt-3 text-xs text-zinc-500">
          <Package className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
          <span className="truncate">{product.packagingQuantity}</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-medium text-zinc-800 transition-colors duration-150 hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Details
          </button>
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-2.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1"
          >
            Enquire
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
