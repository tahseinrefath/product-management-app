import { useEffect, useRef } from 'react';
import { Edit2, Trash2, PackageOpen, RotateCcw, Plus } from 'lucide-react';

function StatusBadge({ status }) {
  const isActive = status === 'Active';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        isActive
          ? 'bg-[#EDE9FE] text-[#5B46D6]'
          : 'bg-[#F4F4F5] text-[#5B5570]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? 'bg-[#5B46D6]' : 'bg-[#5B5570]/60'
        }`}
      />
      {status}
    </span>
  );
}

function StockIndicator({ stock }) {
  if (stock === 0) {
    return (
      <span className="inline-flex items-center rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-xs font-semibold text-[#BE123C]">
        Out of stock (0)
      </span>
    );
  }
  return <span className="tabular-nums text-[#5B5570]">{stock}</span>;
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export default function ProductTable({
  products,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onEdit,
  onDelete,
  hasActiveFilters,
  onResetFilters,
  onAddProduct,
  totalFilteredCount,
  paginationFooter,
}) {
  const desktopSelectAllRef = useRef(null);
  const mobileSelectAllRef = useRef(null);

  const allCurrentSelected =
    products.length > 0 && products.every((p) => selectedIds.includes(p.id));
  const someCurrentSelected =
    products.some((p) => selectedIds.includes(p.id)) && !allCurrentSelected;

  useEffect(() => {
    if (desktopSelectAllRef.current) {
      desktopSelectAllRef.current.indeterminate = someCurrentSelected;
    }
    if (mobileSelectAllRef.current) {
      mobileSelectAllRef.current.indeterminate = someCurrentSelected;
    }
  }, [someCurrentSelected]);

  return (
    <section
      aria-label="Products listing"
      className="saas-card overflow-hidden rounded-3xl"
    >
      {/* Clean SaaS Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-6 pt-6 pb-3">
        <h2 className="text-base font-bold tracking-tight text-[#18181B]">
          Products
        </h2>
        <span className="text-xs font-semibold text-[#5B46D6]">
          {totalFilteredCount} {totalFilteredCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <div className="rounded-2xl bg-[#EDE9FE] p-3.5 text-[#5B46D6]">
            <PackageOpen className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-[#18181B]">
            No products found
          </h3>
          <p className="mt-1 max-w-sm text-sm text-[#5B5570]">
            {hasActiveFilters
              ? 'No products match your current search or filter criteria.'
              : 'Your product catalog is currently empty. Add your first product to get started.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-2 rounded-xl bg-[#5B46D6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4C38C2]"
              >
                <RotateCcw className="h-4 w-4" />
                Clear All Filters
              </button>
            ) : (
              <button
                type="button"
                onClick={onAddProduct}
                className="inline-flex items-center gap-2 rounded-xl bg-[#5B46D6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4C38C2]"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-x-auto px-6 md:block">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#5B5570]/15 text-xs font-medium text-[#5B5570]/80">
                  <th scope="col" className="w-10 py-3 pr-3">
                    <input
                      ref={desktopSelectAllRef}
                      type="checkbox"
                      checked={allCurrentSelected}
                      onChange={onToggleSelectAll}
                      aria-label="Select all products on this page"
                      className="h-4 w-4 cursor-pointer rounded border-[#5B5570]/30 accent-[#5B46D6]"
                    />
                  </th>
                  <th scope="col" className="py-3 pr-4">
                    Product Name
                  </th>
                  <th scope="col" className="py-3 pr-4">
                    Category
                  </th>
                  <th scope="col" className="py-3 pr-4">
                    Price
                  </th>
                  <th scope="col" className="py-3 pr-4">
                    Stock Quantity
                  </th>
                  <th scope="col" className="py-3 pr-4">
                    Status
                  </th>
                  <th scope="col" className="py-3 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#5B5570]/10">
                {products.map((product) => {
                  const isSelected = selectedIds.includes(product.id);
                  return (
                    <tr
                      key={product.id}
                      className={`transition-colors ${
                        isSelected
                          ? 'bg-[#EDE9FE]/55'
                          : 'hover:bg-[#EDE9FE]/25'
                      }`}
                    >
                      <td className="py-3.5 pr-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleSelect(product.id)}
                          aria-label={`Select ${product.name}`}
                          className="h-4 w-4 cursor-pointer rounded border-[#5B5570]/30 accent-[#5B46D6]"
                        />
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-[#18181B]">
                        {product.name}
                      </td>
                      <td className="py-3.5 pr-4 text-[#5B5570]">
                        {product.category}
                      </td>
                      <td className="py-3.5 pr-4 font-medium tabular-nums text-[#18181B]">
                        {formatPrice(product.price)}
                      </td>
                      <td className="py-3.5 pr-4">
                        <StockIndicator stock={product.stock} />
                      </td>
                      <td className="py-3.5 pr-4">
                        <StatusBadge status={product.status} />
                      </td>
                      <td className="py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onEdit(product)}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#5B46D6] transition-colors hover:bg-[#EDE9FE] focus:ring-2 focus:ring-[#5B46D6]/30 focus:outline-none"
                            title="Edit product"
                            aria-label={`Edit ${product.name}`}
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(product)}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#5B5570] transition-colors hover:bg-[#FEE2E2] hover:text-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/30 focus:outline-none"
                            title="Delete product"
                            aria-label={`Delete ${product.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Layout */}
          <div className="divide-y divide-[#5B5570]/10 md:hidden">
            <div className="flex items-center justify-between border-y border-[#5B5570]/10 bg-[#EDE9FE]/40 px-5 py-2.5 text-[#18181B]">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#5B5570]">
                <input
                  ref={mobileSelectAllRef}
                  type="checkbox"
                  checked={allCurrentSelected}
                  onChange={onToggleSelectAll}
                  className="h-4 w-4 rounded border-[#5B5570]/30 accent-[#5B46D6]"
                />
                Select All on Page
              </label>
            </div>

            {products.map((product) => {
              const isSelected = selectedIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  className={`px-5 py-4 transition-colors ${
                    isSelected ? 'bg-[#EDE9FE]/50' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelect(product.id)}
                        aria-label={`Select ${product.name}`}
                        className="mt-1 h-4 w-4 rounded border-[#5B5570]/30 accent-[#5B46D6]"
                      />
                      <div>
                        <h4 className="font-semibold text-[#18181B]">
                          {product.name}
                        </h4>
                        <p className="text-xs text-[#5B5570]">
                          {product.category}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={product.status} />
                  </div>

                  <div className="mt-3 flex items-center justify-between pl-7 text-sm">
                    <div className="space-y-1">
                      <p className="font-semibold tabular-nums text-[#18181B]">
                        {formatPrice(product.price)}
                      </p>
                      <div className="text-xs">
                        <StockIndicator stock={product.stock} />
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEdit(product)}
                        className="rounded-lg border border-[#5B46D6]/20 bg-[#EDE9FE]/60 p-2 text-[#5B46D6] hover:bg-[#EDE9FE]"
                        aria-label={`Edit ${product.name}`}
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(product)}
                        className="rounded-lg border border-[#5B5570]/15 bg-white p-2 text-[#5B5570] hover:bg-[#FEE2E2] hover:text-[#DC2626]"
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {paginationFooter}
    </section>
  );
}
