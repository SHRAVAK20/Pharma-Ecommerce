import { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import Filters from './components/Filters';
import SortBar from './components/SortBar';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import StructuredData from './components/StructuredData';
import SEOHead from './components/SEOHead';
import { products } from './data/products';
import { useFilters } from './hooks/useFilters';
import './index.css';

/**
 * Main App Component
 * 
 * SEO Architecture Notes:
 * - This is a client-side React SPA built with Vite
 * - Current implementation focuses on semantic HTML and accessibility
 */
function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const lastFocusedElement = useRef(null);

  const {
    filters,
    filteredProducts,
    activeFilterCount,
    setCategory,
    setPriceRange,
    setSortBy,
    setInStockOnly,
    clearFilters
  } = useFilters(products);

  const handleProductClick = useCallback((product) => {
    lastFocusedElement.current = document.activeElement;
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* JSON-LD Structured Data for SEO */}
      <StructuredData products={products} />
      
      {/* Dynamic SEO Head Updates */}
      <SEOHead filters={filters} />
      
      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content" 
        className="absolute -top-24 left-4 bg-accent text-white px-6 py-3 rounded-lg font-semibold z-[1000] no-underline transition-all focus:top-4"
      >
        Skip to main content
      </a>
      
      <Header />
      
      <main id="main-content" className="flex-1">
        <HeroBanner />
        
        <div className="max-w-[1400px] mx-auto px-6 py-10 pb-20 max-sm:px-4 max-sm:py-6 max-sm:pb-16">
          <div className="grid grid-cols-[280px_1fr] gap-10 items-start max-[900px]:grid-cols-1 max-[900px]:gap-6">
            <Filters
              filters={filters}
              activeFilterCount={activeFilterCount}
              onCategoryChange={setCategory}
              onPriceChange={setPriceRange}
              onSortChange={setSortBy}
              onStockChange={setInStockOnly}
              onClearFilters={clearFilters}
            />
            <div className="min-w-0">
              <SortBar
                productCount={filteredProducts.length}
                totalCount={products.length}
                sortBy={filters.sortBy}
                onSortChange={setSortBy}
                activeFilterCount={activeFilterCount}
                onClearFilters={clearFilters}
              />
              <ProductGrid 
                products={filteredProducts} 
                onProductClick={handleProductClick}
                totalCount={products.length}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={handleCloseModal}
          triggerRef={lastFocusedElement}
        />
      )}

      {/* Footer with additional SEO-friendly links */}
      <footer className="bg-[#faf8f5] border-t border-black/5 mt-auto">
        <div className="max-w-[1400px] mx-auto px-6 pt-16 pb-10 max-sm:px-4 max-sm:pt-10 max-sm:pb-6">
          <div className="flex flex-col gap-3">
            <span className="text-xl font-extrabold text-gray-900">💊 VitaShop</span>
            <p className="text-gray-500 text-[0.95rem] leading-relaxed m-0">
              Your trusted source for premium vitamins and supplements.
            </p>
          </div>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-6 py-6 flex justify-between items-center border-t border-black/5 text-[0.85rem] text-gray-500 max-sm:flex-col max-sm:gap-2 max-sm:text-center">
          <p className="m-0">&copy; 2024 VitaShop. All rights reserved.</p>
          <p className="m-0">
            <a href="/privacy" className="text-gray-500 no-underline transition-colors hover:text-accent">Privacy Policy</a>
            {' · '}
            <a href="/terms" className="text-gray-500 no-underline transition-colors hover:text-accent">Terms of Service</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
