import { ArrowDownRight, ShieldCheck, MessageCircle } from 'lucide-react';
import { PLACEHOLDER_CATALOGUE_META } from '../data/mockProducts';

interface HeroProps {
  totalProducts: number;
  totalCategories: number;
}

export function Hero({ totalProducts, totalCategories }: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-zinc-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" aria-hidden="true" />
              Informational Product Catalogue — Prototype
            </div>
            <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.12]">
              Crafted outdoor fireworks, presented with clarity and care.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Explore our product range by category, inspect packaging specifications and
              illustrative safety guidance, and reach out directly via WhatsApp for product
              enquiries.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#catalogue"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
              >
                Explore Products
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#safety"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-medium text-zinc-800 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
              >
                <ShieldCheck className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                Safety Guidance
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6">
              <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                Catalogue Snapshot
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-4 border-b border-zinc-200 pb-4">
                <div>
                  <dt className="text-xs text-zinc-500">Mock Items</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
                    {totalProducts}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Categories</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
                    {totalCategories}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                <span>
                  Enquiry-only showcase — no online checkout.{' '}
                  {PLACEHOLDER_CATALOGUE_META.prototypeNotice}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
