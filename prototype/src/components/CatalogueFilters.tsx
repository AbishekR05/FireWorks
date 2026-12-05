import { Search, X } from 'lucide-react';
import type { CategoryId, CategoryInfo } from '../types/catalogue';

interface CatalogueFiltersProps {
  categories: CategoryInfo[];
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categoryCounts: Record<CategoryId, number>;
  filteredCount: number;
}

export function CatalogueFilters({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  categoryCounts,
  filteredCount,
}: CatalogueFiltersProps) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 sm:gap-5 sm:pb-6 md:flex-row md:items-end md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <label htmlFor="catalogue-search" className="sr-only">
            Search products by name, SKU, or description
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-[#78716C]"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, SKU, or packaging..."
            className="min-h-[44px] w-full border-b border-stone-300 bg-transparent py-2.5 pr-9 pl-7 text-base text-[#1C1917] placeholder:text-[#A8A29E] transition-colors focus:border-[#1C1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4 sm:text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute top-1/2 right-0 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center text-[#78716C] transition-colors hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <p
          className="text-xs font-medium tracking-[0.16em] text-[#78716C] uppercase"
          aria-live="polite"
        >
          {filteredCount} {filteredCount === 1 ? 'Entry' : 'Entries'} Displayed
        </p>
      </div>

      {/* Horizontal scroll on mobile phones, clean wrap on tablet/desktop */}
      <div
        className="no-scrollbar -mx-4 flex flex-nowrap gap-x-6 overflow-x-auto border-b border-stone-200/80 px-4 sm:mx-0 sm:flex-wrap sm:gap-x-7 sm:gap-y-2 sm:overflow-visible sm:px-0"
        role="tablist"
        aria-label="Filter products by category"
      >
        {categories.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category.id)}
              className={`relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-4 sm:tracking-[0.15em] ${
                isActive ? 'text-[#1C1917]' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              <span>{category.label}</span>
              <span className="ml-1.5 text-[10px] text-[#A8A29E]">
                ({categoryCounts[category.id] ?? 0})
              </span>
              {isActive && (
                <span
                  className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#B48327]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
