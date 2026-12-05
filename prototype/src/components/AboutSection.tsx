import { Building2, CheckCircle2 } from 'lucide-react';

const HIGHLIGHTS = [
  'Informational product showcase organised by clear categories and packaging specs',
  'Direct WhatsApp product enquiries with pre-filled product reference details',
  'Dedicated safety guidance and optional per-product handling warnings',
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-zinc-200 bg-[#FAFAFA]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-2xl border border-zinc-200 bg-white p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
              <Building2 className="h-4 w-4 text-zinc-600" aria-hidden="true" />
              About the Manufacturer (Placeholder)
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Designed for clarity, not a generic online store.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              This section reserves space for the manufacturer’s verified company profile,
              quality standards, and contact details. In this standalone prototype, all brand
              identifiers remain neutral placeholders until official assets are supplied.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ul className="space-y-3.5 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5">
              {HIGHLIGHTS.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-zinc-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
