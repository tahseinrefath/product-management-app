import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}) {
  if (totalItems === 0) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#5B5570]/10 px-6 py-4 text-xs sm:flex-row">
      <div className="flex flex-wrap items-center justify-center gap-3 text-[#5B5570]">
        <span>
          Showing {startItem}–{endItem} of {totalItems} products
        </span>
        <div className="flex items-center gap-1.5">
          <label htmlFor="page-size">Per page:</label>
          <select
            id="page-size"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="rounded-lg border border-[#5B5570]/20 bg-white px-2 py-1 text-xs font-medium text-[#18181B] focus:border-[#5B46D6] focus:ring-2 focus:ring-[#5B46D6]/20 focus:outline-none"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </div>
      </div>

      <nav
        aria-label="Pagination"
        className="flex flex-wrap items-center justify-center gap-1.5"
      >
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#5B5570] transition-colors enabled:hover:bg-[#EDE9FE] enabled:hover:text-[#5B46D6] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </button>

        <div className="flex items-center gap-1">
          {pageNumbers.map((page) => {
            const isActive = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-current={isActive ? 'page' : undefined}
                className={`h-7 min-w-7 rounded-lg px-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#5B46D6] text-white'
                    : 'text-[#5B5570] hover:bg-[#EDE9FE] hover:text-[#5B46D6]'
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#5B5570] transition-colors enabled:hover:bg-[#EDE9FE] enabled:hover:text-[#5B46D6] disabled:cursor-not-allowed disabled:opacity-35"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </nav>
    </div>
  );
}
