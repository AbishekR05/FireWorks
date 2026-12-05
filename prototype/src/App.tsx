import { useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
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
    <div className="min-h-screen max-w-full overflow-x-hidden bg-[#FAFAFA] text-[#09090B]">
      <Header />

      <main>
        <Hero
          totalProducts={MOCK_PRODUCTS.length}
          totalCategories={CATEGORIES.length - 1}
        />

        <section
          id="catalogue"
          className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                Product Catalogue
              </h2>
              {activeCategoryInfo && (
                <p className="mt-1.5 text-sm text-zinc-600">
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
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={setActiveProduct}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
                <SearchX className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-zinc-900">
                No matching products found
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-zinc-600">
                Try clearing your search term or switching back to all categories to view
                the full mock catalogue.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 cursor-pointer rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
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
