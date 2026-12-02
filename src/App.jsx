import { useState, useMemo, useEffect } from 'react';
import { Plus, Boxes } from 'lucide-react';
import { INITIAL_PRODUCTS } from './data/products';
import DashboardSummary from './components/DashboardSummary';
import ProductFilters from './components/ProductFilters';
import BulkActionsBar from './components/BulkActionsBar';
import ProductTable from './components/ProductTable';
import Pagination from './components/Pagination';
import ProductModal from './components/ProductModal';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  // Filter & sort state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortOrder, setSortOrder] = useState('default');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Selection state
  const [selectedIds, setSelectedIds] = useState([]);

  // Modal & dialog state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null); // { type: 'single', product } | { type: 'bulk' }

  // Toast feedback
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const min = minPrice !== '' ? Number(minPrice) : null;
    const max = maxPrice !== '' ? Number(maxPrice) : null;

    const result = products.filter((product) => {
      if (query && !product.name.toLowerCase().includes(query)) {
        return false;
      }
      if (
        selectedCategory !== 'All' &&
        product.category !== selectedCategory
      ) {
        return false;
      }
      if (min !== null && !Number.isNaN(min) && product.price < min) {
        return false;
      }
      if (max !== null && !Number.isNaN(max) && product.price > max) {
        return false;
      }
      return true;
    });

    if (sortOrder === 'price-asc') {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'price-desc') {
      return [...result].sort((a, b) => b.price - a.price);
    }
    return result;
  }, [
    products,
    searchTerm,
    selectedCategory,
    minPrice,
    maxPrice,
    sortOrder,
  ]);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredProducts.slice(startIndex, startIndex + pageSize);
  }, [filteredProducts, currentPage, pageSize]);

  // Reset page to 1 when filters change
  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    setCurrentPage(1);
  };

  const handleMinPriceChange = (value) => {
    setMinPrice(value);
    setCurrentPage(1);
  };

  const handleMaxPriceChange = (value) => {
    setMaxPrice(value);
    setCurrentPage(1);
  };

  const handleSortOrderChange = (value) => {
    setSortOrder(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setMinPrice('');
    setMaxPrice('');
    setSortOrder('default');
    setCurrentPage(1);
  };

  const handlePageSizeChange = (newSize) => {
    setPageSize(newSize);
    setCurrentPage(1);
  };

  // Add / Edit product
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setIsProductModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (productData) => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id ? { ...p, ...productData } : p
        )
      );
      showToast(`"${productData.name}" updated successfully.`);
    } else {
      const nextId =
        products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
      setProducts((prev) => [{ id: nextId, ...productData }, ...prev]);
      setCurrentPage(1);
      showToast(`"${productData.name}" added successfully.`);
    }
    setIsProductModalOpen(false);
    setEditingProduct(null);
  };

  // Single & Bulk Delete
  const handleRequestSingleDelete = (product) => {
    setDeleteTarget({ type: 'single', product });
  };

  const handleRequestBulkDelete = () => {
    setDeleteTarget({ type: 'bulk' });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;

    if (deleteTarget.type === 'single') {
      const targetId = deleteTarget.product.id;
      setProducts((prev) => prev.filter((p) => p.id !== targetId));
      setSelectedIds((prev) => prev.filter((id) => id !== targetId));
      showToast(`"${deleteTarget.product.name}" deleted.`);
    } else if (deleteTarget.type === 'bulk') {
      const count = selectedIds.length;
      setProducts((prev) => prev.filter((p) => !selectedIds.includes(p.id)));
      setSelectedIds([]);
      showToast(`${count} product${count > 1 ? 's' : ''} deleted.`);
    }

    setDeleteTarget(null);
  };

  // Selection handlers
  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    const pageIds = paginatedProducts.map((p) => p.id);
    const allSelected =
      pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));

    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  // Bulk Duplicate / Copy
  const handleBulkDuplicate = () => {
    const maxId =
      products.length > 0 ? Math.max(...products.map((p) => p.id)) : 0;
    const selectedProducts = products.filter((p) => selectedIds.includes(p.id));

    const duplicates = selectedProducts.map((product, index) => ({
      ...product,
      id: maxId + index + 1,
    }));

    setProducts((prev) => [...prev, ...duplicates]);
    setSelectedIds([]);
    showToast(
      `Duplicated ${duplicates.length} product${duplicates.length > 1 ? 's' : ''}.`
    );
  };

  // Bulk Status Update
  const handleBulkStatusChange = (newStatus) => {
    const count = selectedIds.length;
    setProducts((prev) =>
      prev.map((p) =>
        selectedIds.includes(p.id) ? { ...p, status: newStatus } : p
      )
    );
    setSelectedIds([]);
    showToast(
      `Updated ${count} product${count > 1 ? 's' : ''} to ${newStatus}.`
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#050606]">
      <header className="border-b border-[#050606]/15 bg-[#050606] text-[#F5F3EF]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8FF00] text-[#050606] shadow-xs">
              <Boxes className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#F5F3EF]">
                Product Management
              </h1>
              <p className="text-xs text-[#F5F3EF]/70">
                Manage inventory, pricing, and product availability
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleOpenAddModal}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C8FF00] px-4 py-2.5 text-sm font-semibold text-[#050606] shadow-xs transition-opacity hover:opacity-90 focus:ring-2 focus:ring-[#C8FF00]/50 focus:outline-none"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <DashboardSummary products={products} />

        <ProductFilters
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          minPrice={minPrice}
          onMinPriceChange={handleMinPriceChange}
          maxPrice={maxPrice}
          onMaxPriceChange={handleMaxPriceChange}
          sortOrder={sortOrder}
          onSortOrderChange={handleSortOrderChange}
          onResetFilters={handleResetFilters}
        />

        <BulkActionsBar
          selectedCount={selectedIds.length}
          onBulkStatusChange={handleBulkStatusChange}
          onBulkDuplicate={handleBulkDuplicate}
          onBulkDelete={handleRequestBulkDelete}
          onClearSelection={() => setSelectedIds([])}
        />

        <ProductTable
          products={paginatedProducts}
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          onToggleSelectAll={handleToggleSelectAll}
          onEdit={handleOpenEditModal}
          onDelete={handleRequestSingleDelete}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={filteredProducts.length}
          onPageChange={setCurrentPage}
          onPageSizeChange={handlePageSizeChange}
        />
      </main>

      <ProductModal
        isOpen={isProductModalOpen}
        editingProduct={editingProduct}
        onClose={() => {
          setIsProductModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title={
          deleteTarget?.type === 'bulk'
            ? 'Delete Selected Products'
            : 'Delete Product'
        }
        message={
          deleteTarget?.type === 'bulk'
            ? `Are you sure you want to delete ${selectedIds.length} selected product${selectedIds.length > 1 ? 's' : ''}? This action cannot be undone.`
            : `Are you sure you want to delete "${deleteTarget?.product?.name}"? This action cannot be undone.`
        }
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}
