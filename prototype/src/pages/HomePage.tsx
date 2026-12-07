import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { AboutSection } from '../components/AboutSection';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { SafetyGuidanceSection } from '../components/SafetyGuidanceSection';
import { CATEGORIES, MOCK_PRODUCTS } from '../data/mockProducts';

export function HomePage() {
  const featuredProducts = MOCK_PRODUCTS.filter((product) => product.featured);
  const collectionCategories = CATEGORIES.filter((cat) => cat.id !== 'all');

  return (
    <>
      <Hero
        totalProducts={MOCK_PRODUCTS.length}
        totalCategories={collectionCategories.length}
      />

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#B48327]" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#78716C] uppercase">
                Curated Selection
              </span>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0C0A09] sm:text-4xl">
              Featured Entries
            </h2>
          </div>

          <Link
            to="/catalogue"
            className="inline-flex min-h-[40px] items-center gap-2 border-b border-stone-400 self-start text-xs font-medium tracking-[0.16em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917] sm:self-auto"
          >
            View All {MOCK_PRODUCTS.length} Products
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Category Collections */}
      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="mb-10 max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#B48327]" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#78716C] uppercase">
                Browse by Collection
              </span>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0C0A09] sm:text-4xl">
              Product Categories
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {collectionCategories.map((category, index) => {
              const count = MOCK_PRODUCTS.filter(
                (item) => item.category === category.id
              ).length;

              return (
                <Link
                  key={category.id}
                  to={`/category/${category.slug}`}
                  className="group flex flex-col justify-between border border-stone-200 bg-[#FAFAF9] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-stone-400"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg italic text-[#B48327]">
                        0{index + 1}
                      </span>
                      <span className="text-[10px] font-medium tracking-[0.18em] text-[#78716C] uppercase">
                        {count} {count === 1 ? 'Item' : 'Items'}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-medium text-[#0C0A09]">
                      {category.label}
                    </h3>
                    <p className="mt-2 text-sm font-light leading-relaxed text-[#57534E]">
                      {category.description}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[#1C1917] uppercase transition-transform duration-200 group-hover:translate-x-1">
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5 text-[#B48327]" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <SafetyGuidanceSection />
      <AboutSection />
    </>
  );
}
