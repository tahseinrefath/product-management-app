import { Search, RotateCcw } from 'lucide-react';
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
}) {
  const hasActiveFilters =
    searchTerm !== '' ||
    selectedCategory !== 'All' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    sortOrder !== 'default';

  const inputClass =
    'w-full rounded-lg border border-[#050606]/20 bg-[#F5F3EF] px-3 py-2 text-sm text-[#050606] placeholder-[#050606]/45 focus:border-[#050606] focus:ring-2 focus:ring-[#C8FF00] focus:outline-none';

  return (
    <div className="rounded-xl border border-[#050606]/15 bg-[#F5F3EF] p-4 shadow-xs">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#050606]/50" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products by name..."
            className="w-full rounded-lg border border-[#050606]/20 bg-[#F5F3EF] py-2 pr-3 pl-9 text-sm text-[#050606] placeholder-[#050606]/45 focus:border-[#050606] focus:ring-2 focus:ring-[#C8FF00] focus:outline-none"
          />
        </div>

        <div>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            aria-label="Filter by category"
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
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            placeholder="Min Price"
            aria-label="Minimum price"
            className={inputClass}
          />
        </div>

        <div>
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            placeholder="Max Price"
            aria-label="Maximum price"
            className={inputClass}
          />
        </div>

        <div className="flex gap-2">
          <select
            value={sortOrder}
            onChange={(e) => onSortOrderChange(e.target.value)}
            aria-label="Sort by price"
            className={inputClass}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              title="Reset filters"
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-[#050606]/25 bg-[#050606] px-3 py-2 text-sm font-medium text-[#C8FF00] hover:opacity-90"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
