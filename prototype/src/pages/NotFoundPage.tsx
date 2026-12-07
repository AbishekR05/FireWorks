import { Link } from '../lib/router';

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-8 sm:py-32">
      <span className="text-[11px] font-medium tracking-[0.22em] text-[#B48327] uppercase">
        404 · Page Not Found
      </span>
      <h1 className="mt-4 font-serif text-4xl font-normal text-[#0C0A09] sm:text-5xl">
        This page could not be found.
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm font-light leading-relaxed text-[#57534E]">
        The requested product or collection may have moved. Return to the home page or
        browse the full catalogue.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center border border-stone-300 bg-white px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]"
        >
          Return Home
        </Link>
        <Link
          to="/catalogue"
          className="inline-flex min-h-[44px] items-center bg-[#1C1917] px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FAFAF9] uppercase transition-colors hover:bg-[#44403C]"
        >
          Browse Catalogue
        </Link>
      </div>
    </section>
  );
}
