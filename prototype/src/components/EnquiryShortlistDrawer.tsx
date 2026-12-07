import { useEffect } from 'react';
import { MessageCircle, Trash2, X } from 'lucide-react';
import { Link } from '../lib/router';
import { useEnquiryShortlist } from '../context/useEnquiryShortlist';
import { buildWhatsAppShortlistUrl } from '../data/mockProducts';

export function EnquiryShortlistDrawer() {
  const { items, isDrawerOpen, closeDrawer, removeItem, clearAll } =
    useEnquiryShortlist();

  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const whatsappUrl = items.length > 0 ? buildWhatsAppShortlistUrl(items) : '#';

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-[#0C0A09]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-drawer-title"
      onClick={closeDrawer}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-stone-300 bg-[#FAFAF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-stone-200 px-5 py-5 sm:px-7">
          <div>
            <span className="text-[10px] font-medium tracking-[0.2em] text-[#78716C] uppercase">
              Enquiry Reference
            </span>
            <h2
              id="shortlist-drawer-title"
              className="mt-1 font-serif text-2xl font-medium text-[#0C0A09]"
            >
              Enquiry Shortlist ({items.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close enquiry shortlist"
            className="flex h-11 w-11 cursor-pointer items-center justify-center border border-stone-300 text-[#57534E] transition-colors hover:border-[#1C1917] hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          {items.length === 0 ? (
            <div className="border border-stone-200 bg-white p-6 text-center">
              <p className="font-serif text-xl text-[#1C1917]">No items shortlisted yet</p>
              <p className="mt-2 text-xs leading-relaxed font-light text-[#57534E]">
                Add products from the catalogue to combine multiple product references into
                a single WhatsApp enquiry message.
              </p>
              <Link
                to="/catalogue"
                onClick={closeDrawer}
                className="mt-5 inline-flex min-h-[42px] items-center bg-[#1C1917] px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#FAFAF9] uppercase transition-colors hover:bg-[#44403C]"
              >
                Browse Catalogue
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-stone-200 border-y border-stone-200">
              {items.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <span className="text-[10px] font-medium tracking-[0.18em] text-[#78716C] uppercase">
                      {item.categoryLabel} · {item.sku}
                    </span>
                    <Link
                      to={`/products/${item.slug}`}
                      onClick={closeDrawer}
                      className="mt-1 block font-serif text-lg font-medium text-[#0C0A09] hover:text-[#57534E]"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 truncate text-xs font-light text-[#57534E]">
                      {item.packagingQuantity}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name} from shortlist`}
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-stone-200 text-[#78716C] transition-colors hover:border-[#1C1917] hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-stone-200 bg-white px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7">
            <p className="mb-4 text-[11px] font-light text-[#78716C]">
              Sends a single mock WhatsApp enquiry listing your {items.length} selected{' '}
              {items.length === 1 ? 'product' : 'products'} (no pricing or ordering).
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[#1C1917] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#FAFAF9] uppercase transition-colors hover:bg-[#44403C]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp ({items.length})
              </a>
              <button
                type="button"
                onClick={clearAll}
                className="min-h-[40px] cursor-pointer text-[11px] font-medium tracking-[0.16em] text-[#78716C] uppercase transition-colors hover:text-[#1C1917]"
              >
                Clear Shortlist
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
