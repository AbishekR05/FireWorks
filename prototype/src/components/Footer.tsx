import { PLACEHOLDER_CATALOGUE_META } from '../data/mockProducts';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <span className="font-semibold text-zinc-900">
            {PLACEHOLDER_CATALOGUE_META.brandPlaceholderName}
          </span>{' '}
          · Standalone Frontend Prototype
        </div>
        <p className="max-w-xl leading-relaxed">
          Mock product data &amp; illustrative safety guidance only. No backend, database,
          cart, or online ordering functionality.
        </p>
      </div>
    </footer>
  );
}
