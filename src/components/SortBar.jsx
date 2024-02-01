import { sortOptions } from '../data/products';

function SortBar({ productCount, totalCount, sortBy, onSortChange, activeFilterCount, onClearFilters }) {
  return (
    <div className="flex items-center justify-between gap-5 pb-5 mb-6 border-b border-black/5 flex-wrap max-sm:flex-col max-sm:items-start">
      <div className="flex items-center gap-4 flex-wrap">
        <p className="text-gray-500 text-[0.95rem] m-0" role="status" aria-live="polite">
          Showing <strong className="text-gray-900">{productCount}</strong> of <strong className="text-gray-900">{totalCount}</strong> products
        </p>
        {activeFilterCount > 0 && (
          <button className="bg-accent/10 border-none text-accent text-[0.85rem] font-semibold cursor-pointer px-3.5 py-1.5 rounded-full transition-all hover:bg-accent hover:text-white focus:outline-2 focus:outline-accent focus:outline-offset-2" onClick={onClearFilters} type="button">Clear filters ({activeFilterCount})</button>
        )}
      </div>
      <div className="flex items-center gap-2.5 max-sm:hidden">
        <label htmlFor="sort-select" className="text-gray-500 text-sm whitespace-nowrap">Sort by:</label>
        <select id="sort-select" className="px-3.5 py-2.5 pr-10 border border-gray-200 rounded-lg bg-white text-gray-900 text-sm font-medium cursor-pointer appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2712%27%20height=%2712%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%236b6b6b%27%20stroke-width=%272%27%3E%3Cpath%20d=%27M6%209l6%206%206-6%27/%3E%3C/svg%3E')] bg-no-repeat bg-[right_14px_center] transition-all hover:border-accent focus:outline-2 focus:outline-accent focus:outline-offset-2 focus:border-accent" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          {sortOptions.map(opt => <option key={opt.id} value={opt.id}>{opt.name}</option>)}
        </select>
      </div>
    </div>
  );
}

export default SortBar;
