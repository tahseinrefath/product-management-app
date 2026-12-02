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
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Scroll state for sticky navbar animation
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const hasActiveFilters =
    searchTerm !== '' ||
    selectedCategory !== 'All' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    sortOrder !== 'default';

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
      if (min !== null && Number.isFinite(min) && product.price < min) {
        return false;
      }
      if (max !== null && Number.isFinite(max) && product.price > max) {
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

  // Keep selectedIds synced with filteredProducts
  useEffect(() => {
    const visibleIds = new Set(filteredProducts.map((p) => p.id));
    setSelectedIds((prev) => {
      const next = prev.filter((id) => visibleIds.has(id));
      return next.length === prev.length ? prev : next;
    });
  }, [filteredProducts]);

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

  // Filter handlers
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
    let nextId =
      products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    let duplicatedCount = 0;

    const updated = [];
    for (const product of products) {
      updated.push(product);
      if (selectedIds.includes(product.id)) {
        updated.push({
          ...product,
          id: nextId++,
        });
        duplicatedCount += 1;
      }
    }

    setProducts(updated);
    setSelectedIds([]);
    showToast(
      `Duplicated ${duplicatedCount} product${duplicatedCount > 1 ? 's' : ''}.`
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
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-br from-[#C4B5FD] via-[#E5D4F7] to-[#FAD3CC] text-[#18181B]">
      {/* Soft lavender-to-peach ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 -left-20 h-[28rem] w-[28rem] rounded-full bg-[#A78BFA]/35 blur-[130px]" />
        <div className="absolute top-1/3 -right-24 h-[30rem] w-[30rem] rounded-full bg-[#FCA5A5]/25 blur-[140px]" />
        <div className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-white/40 blur-[120px]" />
      </div>

      <header
        className={`animate-nav-enter sticky top-0 z-30 transition-all duration-300 ease-out ${
          isScrolled ? 'px-3 pt-2.5 sm:px-6 lg:px-8' : ''
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between transition-all duration-300 ease-out ${
            isScrolled
              ? 'rounded-2xl border border-white/75 bg-white/80 px-4 py-2.5 shadow-[0_12px_36px_rgba(91,70,214,0.12)] ring-1 ring-[#5B46D6]/15 backdrop-blur-2xl sm:px-6'
              : 'border-b border-white/50 bg-white/45 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8'
          }`}
        >
          <div className="group flex items-center gap-3">
            <div
              className={`flex items-center justify-center rounded-xl bg-[#5B46D6] text-white shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:rotate-6 ${
                isScrolled ? 'h-9 w-9' : 'h-10 w-10'
              }`}
            >
              <Boxes
                className={`transition-all duration-300 ${
                  isScrolled ? 'h-4 w-4' : 'h-5 w-5'
                }`}
              />
            </div>
            <div>
              <h1
                className={`font-bold tracking-tight text-[#18181B] transition-all duration-300 ${
                  isScrolled ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
                }`}
              >
                Product Management
              </h1>
              <p
                className={`overflow-hidden text-xs text-[#5B5570] transition-all duration-300 ${
                  isScrolled ? 'max-h-0 opacity-0' : 'max-h-5 opacity-100'
                }`}
              >
                Inventory, pricing & availability control
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleOpenAddModal}
            className={`inline-flex items-center gap-2 rounded-xl bg-[#5B46D6] font-semibold text-white shadow-[0_6px_18px_rgba(91,70,214,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4C38C2] hover:shadow-[0_8px_22px_rgba(91,70,214,0.35)] focus:ring-2 focus:ring-[#5B46D6]/40 focus:outline-none ${
              isScrolled ? 'px-3.5 py-2 text-xs sm:text-sm' : 'px-4 py-2.5 text-sm'
            }`}
          >
            <Plus className="h-4 w-4" />
            <span>Add Product</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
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
          hasActiveFilters={hasActiveFilters}
          filteredCount={filteredProducts.length}
          totalCount={products.length}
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
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
          onAddProduct={handleOpenAddModal}
          totalFilteredCount={filteredProducts.length}
          paginationFooter={
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={filteredProducts.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={handlePageSizeChange}
            />
          }
        />

        <div className="flex items-center justify-center gap-2 pt-1 text-xs font-medium text-[#5B5570]">
          <span className="h-2 w-2 rounded-full bg-[#5B46D6]" />
          <span>Last updated just now</span>
        </div>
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
