import { Info, ShieldAlert } from 'lucide-react';
import { ILLUSTRATIVE_SAFETY_GUIDELINES } from '../data/mockProducts';

export function SafetyGuidanceSection() {
  return (
    <section id="safety" className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
              <ShieldAlert className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
              Illustrative Safety Guidance
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Safe handling & outdoor use guidelines
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
              General outdoor safety practices displayed alongside the product catalogue.
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-900 lg:max-w-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>
              <strong>Illustrative placeholder copy:</strong> Final safety instructions and
              regulatory notices must be reviewed and approved by the manufacturer.
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ILLUSTRATIVE_SAFETY_GUIDELINES.map((item, index) => (
            <div
              key={item.id}
              className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6"
            >
              <span className="text-xs font-semibold tracking-wider text-zinc-400">
                0{index + 1}
              </span>
              <h3 className="mt-2 text-base font-semibold text-zinc-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
