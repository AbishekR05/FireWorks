import { Link } from '../lib/router';
import { PLACEHOLDER_CATALOGUE_META } from '../data/mockProducts';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/safety', label: 'Safety' },
  { to: '/about', label: 'Maison' },
  { to: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#FAFAF9]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 border-b border-stone-200/80 pb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-medium text-[#1C1917]">
              {PLACEHOLDER_CATALOGUE_META.brandPlaceholderName}
            </span>
            <span className="text-[10px] tracking-[0.18em] text-[#78716C] uppercase">
              · Phase 2 Prototype
            </span>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[11px] font-medium tracking-[0.16em] text-[#57534E] uppercase transition-colors hover:text-[#1C1917]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="mt-6 max-w-2xl text-xs font-light leading-relaxed text-[#78716C]">
          Mock product data &amp; illustrative safety guidance only. No backend, database,
          cart, or online ordering functionality.
        </p>
      </div>
    </footer>
  );
}
