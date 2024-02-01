import { categories, priceRanges, sortOptions } from '../data/products';

function Filters({ filters, activeFilterCount, onCategoryChange, onPriceChange, onSortChange, onStockChange, onClearFilters }) {
  return (
    <aside className="bg-white rounded-2xl p-6 border border-black/5 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto max-[900px]:static max-[900px]:max-h-none max-[900px]:p-5" aria-label="Product filters">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/5">
        <h2 className="text-lg font-bold text-gray-900 m-0">Filters</h2>
        {activeFilterCount > 0 && (
          <button className="bg-transparent border-none text-accent text-[0.85rem] font-semibold cursor-pointer px-3 py-1.5 rounded-md transition-all hover:bg-accent/10 focus:outline-2 focus:outline-accent focus:outline-offset-2" onClick={onClearFilters} type="button">Clear all ({activeFilterCount})</button>
        )}
      </div>
      <fieldset className="border-none p-0 m-0 mb-6">
        <legend className="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-3 p-0">Category</legend>
        <div className="flex flex-col gap-2 max-[900px]:flex-row max-[900px]:flex-wrap">
          {categories.map(cat => (
            <label key={cat.id} className={`flex items-center gap-2.5 cursor-pointer px-3 py-2 -mx-3 rounded-lg transition-colors hover:bg-black/5 max-[900px]:m-0 max-[900px]:px-3.5 max-[900px]:py-2 max-[900px]:border max-[900px]:border-gray-200 max-[900px]:rounded-3xl ${filters.category === cat.id ? 'max-[900px]:bg-accent/10 max-[900px]:border-accent' : ''}`}>
              <input type="radio" name="category" value={cat.id} checked={filters.category === cat.id} onChange={(e) => onCategoryChange(e.target.value)} className="appearance-none w-[18px] h-[18px] border-2 border-gray-200 rounded-full cursor-pointer transition-all checked:border-accent checked:bg-accent focus:outline-2 focus:outline-accent focus:outline-offset-2 flex-shrink-0" />
              <span className={`text-[0.95rem] transition-colors ${filters.category === cat.id ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>{cat.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="border-none p-0 m-0 mb-6">
        <legend className="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-3 p-0">Price Range</legend>
        <div className="flex flex-col gap-2 max-[900px]:flex-row max-[900px]:flex-wrap">
          {priceRanges.map(range => (
            <label key={range.id} className={`flex items-center gap-2.5 cursor-pointer px-3 py-2 -mx-3 rounded-lg transition-colors hover:bg-black/5 max-[900px]:m-0 max-[900px]:px-3.5 max-[900px]:py-2 max-[900px]:border max-[900px]:border-gray-200 max-[900px]:rounded-3xl ${filters.priceRange === range.id ? 'max-[900px]:bg-accent/10 max-[900px]:border-accent' : ''}`}>
              <input type="radio" name="price" value={range.id} checked={filters.priceRange === range.id} onChange={(e) => onPriceChange(e.target.value)} className="appearance-none w-[18px] h-[18px] border-2 border-gray-200 rounded-full cursor-pointer transition-all checked:border-accent checked:bg-accent focus:outline-2 focus:outline-accent focus:outline-offset-2 flex-shrink-0" />
              <span className={`text-[0.95rem] transition-colors ${filters.priceRange === range.id ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>{range.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="border-none p-0 m-0 mb-6">
        <legend className="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-3 p-0">Availability</legend>
        <label className="flex items-center gap-2.5 cursor-pointer px-3 py-2 -mx-3 rounded-lg transition-colors hover:bg-black/5 max-[900px]:m-0 max-[900px]:px-3.5 max-[900px]:py-2 max-[900px]:border max-[900px]:border-gray-200 max-[900px]:rounded-3xl">
          <input type="checkbox" checked={filters.inStockOnly} onChange={(e) => onStockChange(e.target.checked)} className="appearance-none w-[18px] h-[18px] border-2 border-gray-200 rounded cursor-pointer transition-all checked:border-accent checked:bg-accent focus:outline-2 focus:outline-accent focus:outline-offset-2 flex-shrink-0" />
          <span className={`text-[0.95rem] transition-colors ${filters.inStockOnly ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>In Stock Only</span>
        </label>
      </fieldset>
      <div className="hidden max-[900px]:block">
        <label className="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-3" htmlFor="mobile-sort">Sort By</label>
        <select id="mobile-sort" className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-primary text-gray-900 text-[0.95rem] cursor-pointer appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2712%27%20height=%2712%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%236b6b6b%27%20stroke-width=%272%27%3E%3Cpath%20d=%27M6%209l6%206%206-6%27/%3E%3C/svg%3E')] bg-no-repeat bg-[right_16px_center] pr-10 focus:outline-2 focus:outline-accent focus:outline-offset-2 focus:border-accent" value={filters.sortBy} onChange={(e) => onSortChange(e.target.value)}>
          {sortOptions.map(opt => <option key={opt.id} value={opt.id}>{opt.name}</option>)}
        </select>
      </div>
    </aside>
  );
}

export default Filters;
