import { PLACEHOLDER_CATALOGUE_META } from '../data/mockProducts';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#FAFAF9]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-xs text-[#78716C] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-base font-medium text-[#1C1917]">
            {PLACEHOLDER_CATALOGUE_META.brandPlaceholderName}
          </span>
          <span className="text-[10px] tracking-[0.18em] uppercase">
            · Standalone Prototype
          </span>
        </div>
        <p className="max-w-xl font-light leading-relaxed">
          Mock product data &amp; illustrative safety guidance only. No backend, database,
          cart, or online ordering functionality.
        </p>
      </div>
    </footer>
  );
}
