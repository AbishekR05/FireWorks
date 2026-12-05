const PRINCIPLES = [
  {
    title: 'Editorial Clarity',
    detail: 'Structured by category and packaging specifications rather than storefront clutter.',
  },
  {
    title: 'Direct Enquiries',
    detail: 'Every item links directly to a pre-filled WhatsApp enquiry with its reference SKU.',
  },
  {
    title: 'Safety First',
    detail: 'Common outdoor guidance paired with optional per-product handling notes.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-stone-200 bg-[#FAFAF9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#B48327]" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#57534E] uppercase">
                About the Manufacturer (Placeholder)
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-normal tracking-tight text-[#0C0A09] sm:text-4xl">
              An architectural showroom, not an online store.
            </h2>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <p className="text-base leading-[1.8] font-light text-[#57534E]">
              This space is reserved for the manufacturer’s verified story, heritage, and
              quality standards. All brand identifiers, photography, and copy in this
              standalone prototype remain neutral placeholders until official assets are
              supplied.
            </p>

            <div className="grid gap-6 border-t border-stone-200 pt-8 sm:grid-cols-3">
              {PRINCIPLES.map((item) => (
                <div key={item.title}>
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[#1C1917] uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed font-light text-[#57534E]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
