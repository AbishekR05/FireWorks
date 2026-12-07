import { useState } from 'react';
import { Bookmark, Menu, X } from 'lucide-react';
import { Link, NavLink } from '../lib/router';
import { useEnquiryShortlist } from '../context/useEnquiryShortlist';
import { PLACEHOLDER_CATALOGUE_META } from '../data/mockProducts';

const NAV_LINKS = [
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/safety', label: 'Safety' },
  { to: '/about', label: 'Maison' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { items, openDrawer } = useEnquiryShortlist();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAFAF9]/92 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8 sm:py-5 lg:px-10">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-baseline gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4"
        >
          <span className="font-serif text-xl font-medium tracking-tight text-[#1C1917] transition-opacity duration-200 group-hover:opacity-80 sm:text-2xl">
            {PLACEHOLDER_CATALOGUE_META.brandPlaceholderName}
          </span>
          <span className="hidden text-[10px] font-medium tracking-[0.22em] text-[#78716C] uppercase lg:inline">
            {PLACEHOLDER_CATALOGUE_META.brandPlaceholderSubtitle}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 md:flex lg:gap-9"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-200 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:origin-left after:bg-[#B48327] after:transition-transform after:duration-300 after:ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4 ${
                  isActive
                    ? 'text-[#1C1917] after:scale-x-100'
                    : 'text-[#57534E] after:scale-x-0 hover:text-[#1C1917] hover:after:scale-x-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex cursor-pointer items-center gap-2 border border-stone-300 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase transition-all duration-200 hover:border-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#B48327]" aria-hidden="true" />
            <span>Shortlist</span>
            {items.length > 0 && (
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center bg-[#1C1917] px-1 text-[10px] text-[#FAFAF9]">
                {items.length}
              </span>
            )}
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open enquiry shortlist (${items.length} items)`}
            className="relative inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-1.5 border border-stone-300 px-3 text-[#1C1917] transition-colors hover:border-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
          >
            <Bookmark className="h-4 w-4 text-[#B48327]" aria-hidden="true" />
            {items.length > 0 && (
              <span className="text-[11px] font-medium">{items.length}</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="relative inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-stone-300 text-[#1C1917] transition-colors duration-200 hover:border-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-dropdown-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <Menu
              className={`absolute h-5 w-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileMenuOpen
                  ? 'rotate-90 scale-75 opacity-0'
                  : 'rotate-0 scale-100 opacity-100'
              }`}
              aria-hidden="true"
            />
            <X
              className={`absolute h-5 w-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileMenuOpen
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-75 opacity-0'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Smooth grid-row + opacity + slide dropdown */}
      <div
        id="mobile-dropdown-nav"
        aria-hidden={!mobileMenuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          mobileMenuOpen
            ? 'grid-rows-[1fr] border-t border-stone-200 opacity-100'
            : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <nav className="overflow-hidden bg-[#FAFAF9]" aria-label="Mobile navigation">
          <div
            className={`flex flex-col gap-1 px-4 py-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 ${
              mobileMenuOpen ? 'translate-y-0' : '-translate-y-2'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center border-b border-stone-200/60 text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-150 ${
                    isActive
                      ? 'text-[#1C1917]'
                      : 'text-[#44403C] hover:text-[#1C1917]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/catalogue"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 flex min-h-[44px] items-center justify-center bg-[#1C1917] px-5 py-3 text-xs font-medium tracking-[0.18em] text-[#FAFAF9] uppercase transition-colors duration-200 hover:bg-[#44403C]"
            >
              View Collection
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
