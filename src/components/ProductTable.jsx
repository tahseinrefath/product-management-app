import { Edit2, Trash2, PackageOpen } from 'lucide-react';

function StatusBadge({ status }) {
  const isActive = status === 'Active';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        isActive
          ? 'bg-[#C8FF00] text-[#050606]'
          : 'bg-[#050606]/10 text-[#050606]/70'
      }`}
    >
      {status}
    </span>
  );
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
}) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#050606]/15 bg-[#F5F3EF] px-6 py-16 text-center shadow-xs">
        <div className="rounded-full bg-[#050606] p-3 text-[#C8FF00]">
          <PackageOpen className="h-8 w-8" />
        </div>
        <h3 className="mt-3 text-base font-semibold text-[#050606]">
          No products found
        </h3>
        <p className="mt-1 text-sm text-[#050606]/65">
          Try adjusting your search or filter criteria, or add a new product.
        </p>
      </div>
    );
  }

  const allCurrentSelected =
    products.length > 0 && products.every((p) => selectedIds.includes(p.id));

  return (
    <div className="overflow-hidden rounded-xl border border-[#050606]/15 bg-[#F5F3EF] shadow-xs">
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full divide-y divide-[#050606]/15 text-left text-sm">
          <thead className="bg-[#050606] text-xs font-semibold tracking-wider text-[#F5F3EF] uppercase">
            <tr>
              <th scope="col" className="w-12 px-4 py-3.5">
                <input
                  type="checkbox"
                  checked={allCurrentSelected}
                  onChange={onToggleSelectAll}
                  aria-label="Select all products on this page"
                  className="h-4 w-4 rounded border-[#F5F3EF]/40 accent-[#C8FF00]"
                />
              </th>
              <th scope="col" className="px-4 py-3.5">
                Product Name
              </th>
              <th scope="col" className="px-4 py-3.5">
                Category
              </th>
              <th scope="col" className="px-4 py-3.5">
                Price
              </th>
              <th scope="col" className="px-4 py-3.5">
                Stock Quantity
              </th>
              <th scope="col" className="px-4 py-3.5">
                Status
              </th>
              <th scope="col" className="px-4 py-3.5 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#050606]/10 bg-[#F5F3EF]">
            {products.map((product) => {
              const isSelected = selectedIds.includes(product.id);
              return (
                <tr
                  key={product.id}
                  className={`transition-colors ${
                    isSelected ? 'bg-[#C8FF00]/25' : 'hover:bg-[#050606]/5'
                  }`}
                >
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelect(product.id)}
                      aria-label={`Select ${product.name}`}
                      className="h-4 w-4 rounded border-[#050606]/30 accent-[#050606]"
                    />
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#050606]">
                    {product.name}
                  </td>
                  <td className="px-4 py-3.5 text-[#050606]/75">
                    {product.category}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#050606]">
                    {formatPrice(product.price)}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`font-medium ${
                        product.stock === 0
                          ? 'text-[#050606] underline decoration-[#050606] decoration-2'
                          : 'text-[#050606]/85'
                      }`}
                    >
                      {product.stock === 0 ? 'Out of stock (0)' : product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={product.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(product)}
                        className="rounded-lg p-1.5 text-[#050606]/70 hover:bg-[#050606] hover:text-[#C8FF00]"
                        title="Edit product"
                        aria-label={`Edit ${product.name}`}
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(product)}
                        className="rounded-lg p-1.5 text-[#050606]/70 hover:bg-[#050606] hover:text-[#F5F3EF]"
                        title="Delete product"
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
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
      <div className="divide-y divide-[#050606]/15 md:hidden">
        <div className="flex items-center justify-between bg-[#050606] px-4 py-3 text-[#F5F3EF]">
          <label className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase">
            <input
              type="checkbox"
              checked={allCurrentSelected}
              onChange={onToggleSelectAll}
              className="h-4 w-4 rounded border-[#F5F3EF]/40 accent-[#C8FF00]"
            />
            Select All
          </label>
        </div>

        {products.map((product) => {
          const isSelected = selectedIds.includes(product.id);
          return (
            <div
              key={product.id}
              className={`p-4 ${isSelected ? 'bg-[#C8FF00]/25' : 'bg-[#F5F3EF]'}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleSelect(product.id)}
                    aria-label={`Select ${product.name}`}
                    className="mt-1 h-4 w-4 rounded border-[#050606]/30 accent-[#050606]"
                  />
                  <div>
                    <h4 className="font-semibold text-[#050606]">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#050606]/65">
                      {product.category}
                    </p>
                  </div>
                </div>
                <StatusBadge status={product.status} />
              </div>

              <div className="mt-3 flex items-center justify-between pl-7 text-sm">
                <div className="space-y-0.5">
                  <p className="font-semibold text-[#050606]">
                    {formatPrice(product.price)}
                  </p>
                  <p className="text-xs text-[#050606]/70">
                    Stock: {product.stock === 0 ? 'Out of stock' : product.stock}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(product)}
                    className="rounded-lg border border-[#050606]/20 p-2 text-[#050606] hover:bg-[#050606] hover:text-[#C8FF00]"
                    aria-label={`Edit ${product.name}`}
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(product)}
                    className="rounded-lg border border-[#050606]/20 p-2 text-[#050606] hover:bg-[#050606] hover:text-[#F5F3EF]"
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
    </div>
  );
}
