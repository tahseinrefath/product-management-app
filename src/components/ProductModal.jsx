import { useState, useEffect, useRef } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { CATEGORIES } from '../data/products';

const EMPTY_FORM = {
  name: '',
  category: CATEGORIES[0],
  price: '',
  stock: '',
  status: 'Active',
};

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-[#FEE2E2] px-2 py-0.5 text-xs font-medium text-[#B91C1C]">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

export default function ProductModal({
  isOpen,
  editingProduct,
  onClose,
  onSave,
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const nameInputRef = useRef(null);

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
      requestAnimationFrame(() => {
        nameInputRef.current?.focus();
      });
    }
  }, [isOpen, editingProduct]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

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
    if (
      formData.price.trim() === '' ||
      !Number.isFinite(priceNum) ||
      priceNum < 0
    ) {
      newErrors.price = 'Enter a valid non-negative number.';
    }

    const stockNum = Number(formData.stock);
    if (
      formData.stock.trim() === '' ||
      !Number.isFinite(stockNum) ||
      !Number.isInteger(stockNum) ||
      stockNum < 0
    ) {
      newErrors.stock = 'Enter a valid non-negative whole number.';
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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/35 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-modal w-full max-w-lg rounded-2xl p-6"
      >
        <div className="flex items-center justify-between border-b border-[#5B5570]/15 pb-4">
          <div>
            <h2
              id="product-modal-title"
              className="text-lg font-bold text-[#18181B]"
            >
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p className="text-xs text-[#5B5570]">
              {editingProduct
                ? 'Update product attributes and inventory details.'
                : 'Fill in the details to add a new product to the catalog.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#5B5570] hover:bg-[#EDE9FE] hover:text-[#5B46D6]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="product-name"
              className="block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
            >
              Product Name *
            </label>
            <input
              ref={nameInputRef}
              id="product-name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="e.g. Wireless Keyboard"
              aria-invalid={Boolean(errors.name)}
              className={`mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm text-[#18181B] placeholder-[#5B5570]/45 focus:ring-2 focus:outline-none ${
                errors.name
                  ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                  : 'border-[#5B5570]/20 focus:border-[#5B46D6] focus:ring-[#5B46D6]/20'
              }`}
            />
            <FieldError message={errors.name} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="product-category"
                className="block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
              >
                Category *
              </label>
              <select
                id="product-category"
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#5B5570]/20 bg-white px-3 py-2 text-sm text-[#18181B] focus:border-[#5B46D6] focus:ring-2 focus:ring-[#5B46D6]/20 focus:outline-none"
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <FieldError message={errors.category} />
            </div>

            <div>
              <label
                htmlFor="product-status"
                className="block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
              >
                Status
              </label>
              <select
                id="product-status"
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#5B5570]/20 bg-white px-3 py-2 text-sm text-[#18181B] focus:border-[#5B46D6] focus:ring-2 focus:ring-[#5B46D6]/20 focus:outline-none"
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
                className="block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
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
                aria-invalid={Boolean(errors.price)}
                className={`mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm text-[#18181B] placeholder-[#5B5570]/45 focus:ring-2 focus:outline-none ${
                  errors.price
                    ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                    : 'border-[#5B5570]/20 focus:border-[#5B46D6] focus:ring-[#5B46D6]/20'
                }`}
              />
              <FieldError message={errors.price} />
            </div>

            <div>
              <label
                htmlFor="product-stock"
                className="block text-xs font-semibold tracking-wide text-[#5B5570] uppercase"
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
                aria-invalid={Boolean(errors.stock)}
                className={`mt-1.5 w-full rounded-xl border bg-white px-3 py-2 text-sm text-[#18181B] placeholder-[#5B5570]/45 focus:ring-2 focus:outline-none ${
                  errors.stock
                    ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                    : 'border-[#5B5570]/20 focus:border-[#5B46D6] focus:ring-[#5B46D6]/20'
                }`}
              />
              <FieldError message={errors.stock} />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-[#5B5570]/15 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#5B5570]/20 bg-white px-4 py-2 text-sm font-medium text-[#5B5570] hover:bg-[#F4F4F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#5B46D6] px-5 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(91,70,214,0.25)] hover:bg-[#4C38C2] focus:ring-2 focus:ring-[#5B46D6]/40 focus:outline-none"
            >
              {editingProduct ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
