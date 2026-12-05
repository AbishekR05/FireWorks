import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PLACEHOLDER_CATALOGUE_META } from '../data/mockProducts';

const NAV_LINKS = [
  { href: '#catalogue', label: 'Catalogue' },
  { href: '#safety', label: 'Safety' },
  { href: '#about', label: 'Maison' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAFAF9]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8 sm:py-5 lg:px-10">
        <a
          href="#top"
          className="group flex items-baseline gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4"
        >
          <span className="font-serif text-xl font-medium tracking-tight text-[#1C1917] sm:text-2xl">
            {PLACEHOLDER_CATALOGUE_META.brandPlaceholderName}
          </span>
          <span className="hidden text-[10px] font-medium tracking-[0.22em] text-[#78716C] uppercase md:inline">
            {PLACEHOLDER_CATALOGUE_META.brandPlaceholderSubtitle}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex lg:gap-10" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.18em] text-[#57534E] uppercase transition-colors duration-200 hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#catalogue"
            className="cursor-pointer border border-[#1C1917] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#1C1917] uppercase transition-colors duration-200 hover:bg-[#1C1917] hover:text-[#FAFAF9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2"
          >
            View Collection
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-stone-300 text-[#1C1917] transition-colors hover:border-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          className="border-t border-stone-200 bg-[#FAFAF9] px-4 py-5 sm:px-8 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-stone-200/60 text-xs font-medium tracking-[0.18em] text-[#44403C] uppercase transition-colors hover:text-[#1C1917]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#catalogue"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 flex min-h-[44px] items-center justify-center bg-[#1C1917] px-5 py-3 text-xs font-medium tracking-[0.18em] text-[#FAFAF9] uppercase transition-colors hover:bg-[#44403C]"
            >
              View Collection
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
