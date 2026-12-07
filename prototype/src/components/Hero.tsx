import { ArrowRight, Shield } from 'lucide-react';
import { Link } from '../lib/router';
import { PLACEHOLDER_CATALOGUE_META } from '../data/mockProducts';

interface HeroProps {
  totalProducts: number;
  totalCategories: number;
}

export function Hero({ totalProducts, totalCategories }: HeroProps) {
  return (
    <section id="top" className="border-b border-stone-200/90 bg-[#F5F4F0]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-20 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="animate-fade-up lg:col-span-8">
            <div className="mb-5 flex items-center gap-3 sm:mb-7">
              <span className="h-px w-8 bg-[#B48327]" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.2em] text-[#57534E] uppercase sm:tracking-[0.22em]">
                Curated Product Lookbook · Prototype
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.25rem,6vw,4.75rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[#0C0A09]">
              Light, craft, and <span className="italic text-[#44403C]">celebration</span>
              <br className="hidden sm:block" /> presented in quiet detail.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.7] font-light text-[#57534E] sm:mt-7 sm:text-lg sm:leading-[1.75]">
              An informational showcase of outdoor fireworks—organised by category,
              packaging specification, and illustrative safety guidance, with direct
              WhatsApp enquiries.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <Link
                to="/catalogue"
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-3 bg-[#1C1917] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#FAFAF9] uppercase transition-colors duration-200 hover:bg-[#44403C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2"
              >
                Explore the Catalogue
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/safety"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 border border-stone-300 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#44403C] uppercase transition-colors duration-200 hover:border-[#1C1917] hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2 sm:min-h-0 sm:border-0 sm:border-b sm:border-stone-400 sm:px-0 sm:py-0 sm:pb-1"
              >
                <Shield className="h-3.5 w-3.5 text-[#B48327]" aria-hidden="true" />
                Safety Protocol
              </Link>
            </div>
          </div>

          <div
            className="animate-fade-up lg:col-span-4"
            style={{ animationDelay: '90ms' }}
          >
            <div className="border border-stone-300/80 bg-[#FAFAF9] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3.5 sm:pb-4">
                <span className="text-[10px] font-medium tracking-[0.22em] text-[#78716C] uppercase">
                  Edition Index
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#B48327]" aria-hidden="true" />
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-6 border-b border-stone-200 pb-4 sm:mt-5 sm:pb-5">
                <div>
                  <dt className="text-[11px] tracking-[0.14em] text-[#78716C] uppercase">
                    Catalogue Items
                  </dt>
                  <dd className="mt-1 font-serif text-3xl font-medium text-[#1C1917]">
                    {totalProducts.toString().padStart(2, '0')}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.14em] text-[#78716C] uppercase">
                    Collections
                  </dt>
                  <dd className="mt-1 font-serif text-3xl font-medium text-[#1C1917]">
                    {totalCategories.toString().padStart(2, '0')}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed font-light text-[#57534E] sm:mt-5">
                {PLACEHOLDER_CATALOGUE_META.prototypeNotice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
