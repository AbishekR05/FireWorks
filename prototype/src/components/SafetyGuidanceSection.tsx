import { Info } from 'lucide-react';
import { ILLUSTRATIVE_SAFETY_GUIDELINES } from '../data/mockProducts';

export function SafetyGuidanceSection() {
  return (
    <section id="safety" className="border-t border-stone-200 bg-[#F5F4F0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-8 border-b border-stone-300/80 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#B48327]" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#57534E] uppercase">
                Illustrative Safety Guidance
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-normal tracking-tight text-[#0C0A09] sm:text-4xl">
              Measured care for every outdoor celebration.
            </h2>
          </div>

          <div className="flex items-start gap-2.5 border border-amber-300/80 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950 lg:max-w-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>
              <strong>Illustrative placeholder copy:</strong> Final safety notices must be
              reviewed and approved by the manufacturer.
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {ILLUSTRATIVE_SAFETY_GUIDELINES.map((item, index) => (
            <div key={item.id} className="border-t border-stone-300/70 pt-5">
              <span className="font-serif text-lg italic text-[#B48327]">
                0{index + 1}
              </span>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#1C1917]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-light text-[#57534E]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
