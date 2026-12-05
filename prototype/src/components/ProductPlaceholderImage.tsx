import type { PlaceholderTone } from '../types/catalogue';

interface ProductPlaceholderImageProps {
  label: string;
  sku: string;
  tone: PlaceholderTone;
  alt: string;
  size?: 'card' | 'modal';
}

const TONE_CLASSES: Record<PlaceholderTone, string> = {
  warm: 'bg-[#F3EFEA] border-stone-200/90',
  stone: 'bg-[#EFECE6] border-stone-200/90',
  slate: 'bg-[#ECEEEB] border-stone-200/90',
  zinc: 'bg-[#F0EFEA] border-stone-200/90',
  neutral: 'bg-[#F4F2ED] border-stone-200/90',
};

export function ProductPlaceholderImage({
  label,
  sku,
  tone,
  alt,
  size = 'card',
}: ProductPlaceholderImageProps) {
  const aspectClass = size === 'modal' ? 'aspect-[4/3]' : 'aspect-[4/3]';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden border ${aspectClass} ${TONE_CLASSES[tone]}`}
    >
      {/* Subtle architectural frame lines */}
      <div
        className="pointer-events-none absolute inset-3 border border-stone-400/20"
        aria-hidden="true"
      />

      {/* Minimalist starburst geometric mark */}
      <svg
        viewBox="0 0 64 64"
        className="mb-3 h-10 w-10 text-[#A8A29E] transition-transform duration-500 group-hover:scale-105"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="14" strokeDasharray="2 3" />
        <line x1="32" y1="6" x2="32" y2="58" />
        <line x1="6" y1="32" x2="58" y2="32" />
        <line x1="14" y1="14" x2="50" y2="50" />
        <line x1="50" y1="14" x2="14" y2="50" />
        <circle cx="32" cy="32" r="2.5" fill="currentColor" />
      </svg>

      <span className="font-serif text-sm font-medium tracking-wide text-[#44403C]">
        {label}
      </span>
      <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-[#78716C] uppercase">
        Studio Placeholder · {sku}
      </span>
    </div>
  );
}
