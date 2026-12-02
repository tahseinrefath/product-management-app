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

  return (
    <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[#050606]/15 bg-[#F5F3EF] px-4 py-3 shadow-xs sm:flex-row">
      <div className="flex items-center gap-3 text-sm text-[#050606]/75">
        <span>
          Showing <span className="font-semibold text-[#050606]">{startItem}</span>
          –<span className="font-semibold text-[#050606]">{endItem}</span> of{' '}
          <span className="font-semibold text-[#050606]">{totalItems}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <label htmlFor="page-size" className="text-[#050606]/65">
            Per page:
          </label>
          <select
            id="page-size"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="rounded-md border border-[#050606]/25 bg-[#F5F3EF] px-2 py-1 text-sm text-[#050606] focus:border-[#050606] focus:ring-2 focus:ring-[#C8FF00] focus:outline-none"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="inline-flex items-center gap-1 rounded-lg border border-[#050606]/25 bg-[#F5F3EF] px-3 py-1.5 text-sm font-medium text-[#050606] hover:bg-[#050606] hover:text-[#C8FF00] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>

        <span className="px-2 text-sm font-semibold text-[#050606]">
          Page {currentPage} of {totalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="inline-flex items-center gap-1 rounded-lg border border-[#050606]/25 bg-[#F5F3EF] px-3 py-1.5 text-sm font-medium text-[#050606] hover:bg-[#050606] hover:text-[#C8FF00] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
