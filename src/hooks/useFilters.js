import { useState, useEffect, useMemo, useCallback } from 'react';

export function useFilters(products) {
  const getInitialState = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      category: params.get('category') || 'all',
      priceRange: params.get('price') || 'all',
      sortBy: params.get('sort') || 'featured',
      inStockOnly: params.get('inStock') === 'true'
    };
  };

  const [filters, setFilters] = useState(getInitialState);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.category !== 'all') params.set('category', filters.category);
    if (filters.priceRange !== 'all') params.set('price', filters.priceRange);
    if (filters.sortBy !== 'featured') params.set('sort', filters.sortBy);
    if (filters.inStockOnly) params.set('inStock', 'true');
    const queryString = params.toString();
    const newUrl = queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname;
    window.history.replaceState(null, '', newUrl);
  }, [filters]);

  useEffect(() => {
    const handlePopState = () => setFilters(getInitialState());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setCategory = useCallback((category) => setFilters(prev => ({ ...prev, category })), []);
  const setPriceRange = useCallback((priceRange) => setFilters(prev => ({ ...prev, priceRange })), []);
  const setSortBy = useCallback((sortBy) => setFilters(prev => ({ ...prev, sortBy })), []);
  const setInStockOnly = useCallback((inStockOnly) => setFilters(prev => ({ ...prev, inStockOnly })), []);
  const clearFilters = useCallback(() => setFilters({ category: 'all', priceRange: 'all', sortBy: 'featured', inStockOnly: false }), []);

  const getPriceRange = (rangeId) => {
    const ranges = {
      'all': { min: 0, max: Infinity },
      'under-150': { min: 0, max: 150 },
      '150-250': { min: 150, max: 250 },
      '250-350': { min: 250, max: 350 },
      'over-350': { min: 350, max: Infinity }
    };
    return ranges[rangeId] || ranges['all'];
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (filters.category !== 'all') result = result.filter(p => p.category === filters.category);
    const { min, max } = getPriceRange(filters.priceRange);
    result = result.filter(p => p.price >= min && p.price < max);
    if (filters.inStockOnly) result = result.filter(p => p.inStock);
    switch (filters.sortBy) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'reviews': result.sort((a, b) => b.reviewCount - a.reviewCount); break;
    }
    return result;
  }, [products, filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'all') count++;
    if (filters.priceRange !== 'all') count++;
    if (filters.inStockOnly) count++;
    return count;
  }, [filters]);

  return { filters, filteredProducts, activeFilterCount, setCategory, setPriceRange, setSortBy, setInStockOnly, clearFilters };
}
