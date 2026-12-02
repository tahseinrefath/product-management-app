import { Search, RotateCcw, X, AlertCircle, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/products';

export default function ProductFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
  sortOrder,
  onSortOrderChange,
  onResetFilters,
  hasActiveFilters,
  filteredCount,
  totalCount,
}) {
  const hasInvalidPriceRange =
    minPrice !== '' &&
    maxPrice !== '' &&
    !Number.isNaN(Number(minPrice)) &&
    !Number.isNaN(Number(maxPrice)) &&
    Number(minPrice) > Number(maxPrice);

  const inputClass =
    'w-full rounded-xl border border-[#5B5570]/15 bg-white/85 px-3 py-2 text-sm text-[#18181B] placeholder-[#5B5570]/50 transition-colors focus:border-[#5B46D6] focus:ring-2 focus:ring-[#5B46D6]/20 focus:outline-none';

  return (
    <section
      aria-label="Search and filters"
      className="glass-panel rounded-2xl p-4 sm:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#5B5570]/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-[#EDE9FE] p-1.5 text-[#5B46D6]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </div>
          <h2 className="text-sm font-semibold text-[#18181B]">
            Search & Filters
          </h2>
          <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 text-xs font-semibold text-[#5B46D6]">
            {filteredCount} of {totalCount} products
          </span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#5B46D6] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#4C38C2] focus:ring-2 focus:ring-[#5B46D6]/30 focus:outline-none"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <label
            htmlFor="filter-search"
            className="mb-1 block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
          >
            Product Name
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5B5570]/60" />
            <input
              id="filter-search"
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products by name..."
              className="w-full rounded-xl border border-[#5B5570]/15 bg-white/85 py-2 pr-8 pl-9 text-sm text-[#18181B] placeholder-[#5B5570]/50 transition-colors focus:border-[#5B46D6] focus:ring-2 focus:ring-[#5B46D6]/20 focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-[#5B5570] hover:bg-[#EDE9FE] hover:text-[#5B46D6]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="filter-category"
            className="mb-1 block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
          >
            Category
          </label>
          <select
            id="filter-category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className={inputClass}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-min-price"
            className="mb-1 block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
          >
            Min Price (₹)
          </label>
          <input
            id="filter-min-price"
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            placeholder="0"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="filter-max-price"
            className="mb-1 block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
          >
            Max Price (₹)
          </label>
          <input
            id="filter-max-price"
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            placeholder="Any"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="filter-sort"
            className="mb-1 block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
          >
            Sort By Price
          </label>
          <select
            id="filter-sort"
            value={sortOrder}
            onChange={(e) => onSortOrderChange(e.target.value)}
            className={inputClass}
          >
            <option value="default">Default Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {hasInvalidPriceRange && (
        <div
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>
            Minimum price is greater than maximum price. Adjust your range or
            reset filters to view matching products.
          </span>
        </div>
      )}
    </section>
  );
}
