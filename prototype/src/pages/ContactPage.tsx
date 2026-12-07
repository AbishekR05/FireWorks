import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  buildWhatsAppGeneralUrl,
  PLACEHOLDER_CATALOGUE_META,
} from '../data/mockProducts';

export function ContactPage() {
  const generalWhatsAppUrl = buildWhatsAppGeneralUrl();

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-16 lg:px-10">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#B48327]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.22em] text-[#78716C] uppercase">
              Enquiries · Placeholder Details
            </span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0C0A09] sm:text-4xl lg:text-5xl">
            Direct manufacturer enquiries.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-[1.75] font-light text-[#57534E]">
            All contact numbers, email addresses, and location details below are neutral
            placeholders pending verification during Phase 1 manufacturer discovery.
          </p>

          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 bg-[#1C1917] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#FAFAF9] uppercase transition-colors duration-200 hover:bg-[#44403C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Message via WhatsApp
          </a>
        </div>

        <div className="lg:col-span-6">
          <dl className="divide-y divide-stone-200 border border-stone-200 bg-white px-6 py-2 sm:px-8">
            <div className="flex items-start gap-4 py-5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B48327]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-medium tracking-[0.16em] text-[#78716C] uppercase">
                  Telephone / WhatsApp
                </dt>
                <dd className="mt-1 text-sm text-[#1C1917]">
                  {PLACEHOLDER_CATALOGUE_META.phonePlaceholder}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-4 py-5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B48327]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-medium tracking-[0.16em] text-[#78716C] uppercase">
                  Email
                </dt>
                <dd className="mt-1 text-sm text-[#1C1917]">
                  {PLACEHOLDER_CATALOGUE_META.emailPlaceholder}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-4 py-5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B48327]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-medium tracking-[0.16em] text-[#78716C] uppercase">
                  Factory / Office Address
                </dt>
                <dd className="mt-1 text-sm font-light text-[#44403C]">
                  {PLACEHOLDER_CATALOGUE_META.addressPlaceholder}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-4 py-5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B48327]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-medium tracking-[0.16em] text-[#78716C] uppercase">
                  Business Hours
                </dt>
                <dd className="mt-1 text-sm font-light text-[#44403C]">
                  {PLACEHOLDER_CATALOGUE_META.hoursPlaceholder}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
