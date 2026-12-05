import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CatalogueFilters } from './components/CatalogueFilters';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SafetyGuidanceSection } from './components/SafetyGuidanceSection';
import { CATEGORIES, MOCK_PRODUCTS } from './data/mockProducts';
import type { CategoryId, Product } from './types/catalogue';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: MOCK_PRODUCTS.length,
      sparklers: 0,
      'ground-chakkars': 0,
      'flower-pots': 0,
      'sky-shots': 0,
      'sound-crackers': 0,
    };

    for (const product of MOCK_PRODUCTS) {
      counts[product.category] += 1;
    }

    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return MOCK_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.sku.toLowerCase().includes(normalizedQuery) ||
        product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        product.shortDescription.toLowerCase().includes(normalizedQuery) ||
        product.packagingQuantity.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryInfo = useMemo(
    () => CATEGORIES.find((category) => category.id === selectedCategory),
    [selectedCategory]
  );

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen max-w-full overflow-x-hidden bg-[#FAFAF9] text-[#0C0A09]">
      <Header />

      <main>
        <Hero
          totalProducts={MOCK_PRODUCTS.length}
          totalCategories={CATEGORIES.length - 1}
        />

        <section
          id="catalogue"
          className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
        >
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#B48327]" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.22em] text-[#78716C] uppercase">
                  Collection
                </span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0C0A09] sm:text-4xl">
                Product Catalogue
              </h2>
              {activeCategoryInfo && (
                <p className="mt-2 text-sm font-light text-[#57534E]">
                  {activeCategoryInfo.description}
                </p>
              )}
            </div>
          </div>

          <CatalogueFilters
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            categoryCounts={categoryCounts}
            filteredCount={filteredProducts.length}
          />

          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={setActiveProduct}
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-stone-300 bg-white px-6 py-16 text-center">
              <h3 className="font-serif text-2xl font-normal text-[#1C1917]">
                No matching entries found
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm font-light text-[#57534E]">
                Clear your search query or return to all collections to view the complete
                mock catalogue.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 cursor-pointer bg-[#1C1917] px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FAFAF9] uppercase transition-colors hover:bg-[#44403C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-2"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        <SafetyGuidanceSection />
        <AboutSection />
      </main>

      <Footer />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}

export default App;
