import { useMemo } from 'react';
import { useSearchParams } from '../lib/routerHooks';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CatalogueFilters } from '../components/CatalogueFilters';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, MOCK_PRODUCTS } from '../data/mockProducts';
import type { CategoryId } from '../types/catalogue';

const VALID_CATEGORY_IDS = new Set<CategoryId>(CATEGORIES.map((c) => c.id));

export function CataloguePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCategory = searchParams.get('category') as CategoryId | null;
  const selectedCategory: CategoryId =
    rawCategory && VALID_CATEGORY_IDS.has(rawCategory) ? rawCategory : 'all';
  const searchQuery = searchParams.get('q') ?? '';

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

  const handleSelectCategory = (category: CategoryId) => {
    const next = new URLSearchParams(searchParams);
    if (category === 'all') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const handleSearchChange = (query: string) => {
    const next = new URLSearchParams(searchParams);
    if (query.trim() === '') {
      next.delete('q');
    } else {
      next.set('q', query);
    }
    setSearchParams(next, { replace: true });
  };

  const handleResetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-16 lg:px-10">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Catalogue' }]} />

      <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#B48327]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.22em] text-[#78716C] uppercase">
              Collection
            </span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#0C0A09] sm:text-4xl lg:text-5xl">
            Product Catalogue
          </h1>
          {activeCategoryInfo && (
            <p className="mt-2 text-sm font-light text-[#57534E] sm:text-base">
              {activeCategoryInfo.description}
            </p>
          )}
        </div>
      </div>

      <CatalogueFilters
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        categoryCounts={categoryCounts}
        filteredCount={filteredProducts.length}
      />

      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-stone-300 bg-white px-6 py-16 text-center">
          <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
            No matching entries found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm font-light text-[#57534E]">
            Clear your search query or return to all collections to view the complete mock
            catalogue.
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
  );
}
