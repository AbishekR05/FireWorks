import { Image } from 'lucide-react';
import type { PlaceholderTone } from '../types/catalogue';

interface ProductPlaceholderImageProps {
  label: string;
  sku: string;
  tone: PlaceholderTone;
  alt: string;
  size?: 'card' | 'modal';
}

const TONE_CLASSES: Record<PlaceholderTone, string> = {
  warm: 'bg-stone-100 text-stone-700 border-stone-200/70',
  stone: 'bg-neutral-100 text-neutral-700 border-neutral-200/70',
  slate: 'bg-slate-100 text-slate-700 border-slate-200/70',
  zinc: 'bg-zinc-100 text-zinc-700 border-zinc-200/70',
  neutral: 'bg-zinc-100/80 text-zinc-700 border-zinc-200/70',
};

export function ProductPlaceholderImage({
  label,
  sku,
  tone,
  alt,
  size = 'card',
}: ProductPlaceholderImageProps) {
  const heightClass = size === 'modal' ? 'aspect-[16/10]' : 'aspect-[4/3]';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border ${heightClass} ${TONE_CLASSES[tone]}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(24, 24, 27, 0.14) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/85 text-zinc-700 shadow-xs">
          <Image className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold tracking-wide text-zinc-800">{label}</span>
        <span className="mt-1 text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
          Placeholder Image · {sku}
        </span>
      </div>
    </div>
  );
}
