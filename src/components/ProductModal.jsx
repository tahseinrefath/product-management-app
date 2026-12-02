import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES } from '../data/products';

const EMPTY_FORM = {
  name: '',
  category: CATEGORIES[0],
  price: '',
  stock: '',
  status: 'Active',
};

export default function ProductModal({
  isOpen,
  editingProduct,
  onClose,
  onSave,
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (editingProduct) {
        setFormData({
          name: editingProduct.name,
          category: editingProduct.category,
          price: String(editingProduct.price),
          stock: String(editingProduct.stock),
          status: editingProduct.status,
        });
      } else {
        setFormData(EMPTY_FORM);
      }
      setErrors({});
    }
  }, [isOpen, editingProduct]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required.';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required.';
    }

    const priceNum = Number(formData.price);
    if (formData.price === '' || Number.isNaN(priceNum) || priceNum < 0) {
      newErrors.price = 'Please enter a valid non-negative price.';
    }

    const stockNum = Number(formData.stock);
    if (
      formData.stock === '' ||
      Number.isNaN(stockNum) ||
      !Number.isInteger(stockNum) ||
      stockNum < 0
    ) {
      newErrors.stock = 'Please enter a valid non-negative whole number.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      name: formData.name.trim(),
      category: formData.category,
      price: Number(formData.price),
      stock: Number(formData.stock),
      status: formData.status,
    });
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050606]/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-xl border border-[#050606]/20 bg-[#F5F3EF] p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#050606]/15 pb-4">
          <h2 className="text-lg font-semibold text-[#050606]">
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#050606]/60 hover:bg-[#050606]/10 hover:text-[#050606]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="product-name"
              className="block text-sm font-medium text-[#050606]"
            >
              Product Name *
            </label>
            <input
              id="product-name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="e.g. Wireless Keyboard"
              className={`mt-1 w-full rounded-lg border bg-[#F5F3EF] px-3 py-2 text-sm text-[#050606] placeholder-[#050606]/40 focus:ring-2 focus:outline-none ${
                errors.name
                  ? 'border-[#050606] ring-2 ring-[#C8FF00]'
                  : 'border-[#050606]/25 focus:border-[#050606] focus:ring-[#C8FF00]'
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-xs font-medium text-[#050606]">
                {errors.name}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="product-category"
                className="block text-sm font-medium text-[#050606]"
              >
                Category *
              </label>
              <select
                id="product-category"
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#050606]/25 bg-[#F5F3EF] px-3 py-2 text-sm text-[#050606] focus:border-[#050606] focus:ring-2 focus:ring-[#C8FF00] focus:outline-none"
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs font-medium text-[#050606]">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="product-status"
                className="block text-sm font-medium text-[#050606]"
              >
                Status
              </label>
              <select
                id="product-status"
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#050606]/25 bg-[#F5F3EF] px-3 py-2 text-sm text-[#050606] focus:border-[#050606] focus:ring-2 focus:ring-[#C8FF00] focus:outline-none"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="product-price"
                className="block text-sm font-medium text-[#050606]"
              >
                Price (₹) *
              </label>
              <input
                id="product-price"
                type="number"
                min="0"
                step="any"
                value={formData.price}
                onChange={(e) => handleChange('price', e.target.value)}
                placeholder="0"
                className={`mt-1 w-full rounded-lg border bg-[#F5F3EF] px-3 py-2 text-sm text-[#050606] placeholder-[#050606]/40 focus:ring-2 focus:outline-none ${
                  errors.price
                    ? 'border-[#050606] ring-2 ring-[#C8FF00]'
                    : 'border-[#050606]/25 focus:border-[#050606] focus:ring-[#C8FF00]'
                }`}
              />
              {errors.price && (
                <p className="mt-1 text-xs font-medium text-[#050606]">
                  {errors.price}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="product-stock"
                className="block text-sm font-medium text-[#050606]"
              >
                Stock Quantity *
              </label>
              <input
                id="product-stock"
                type="number"
                min="0"
                step="1"
                value={formData.stock}
                onChange={(e) => handleChange('stock', e.target.value)}
                placeholder="0"
                className={`mt-1 w-full rounded-lg border bg-[#F5F3EF] px-3 py-2 text-sm text-[#050606] placeholder-[#050606]/40 focus:ring-2 focus:outline-none ${
                  errors.stock
                    ? 'border-[#050606] ring-2 ring-[#C8FF00]'
                    : 'border-[#050606]/25 focus:border-[#050606] focus:ring-[#C8FF00]'
                }`}
              />
              {errors.stock && (
                <p className="mt-1 text-xs font-medium text-[#050606]">
                  {errors.stock}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-[#050606]/15 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#050606]/25 bg-[#F5F3EF] px-4 py-2 text-sm font-medium text-[#050606] hover:bg-[#050606]/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#050606] px-4 py-2 text-sm font-semibold text-[#C8FF00] hover:opacity-90"
            >
              {editingProduct ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
