import ProductCard from './ProductCard';

function ProductGrid({ products, onProductClick }) {
  if (products.length === 0) {
    return (
      <section className="w-full" aria-label="Product listing">
        <div className="text-center py-20 px-5 bg-white rounded-2xl border border-dashed border-gray-200">
          <div className="text-6xl mb-4" aria-hidden="true">🔍</div>
          <h2 className="text-gray-900 m-0 mb-2 text-2xl font-bold">No products found</h2>
          <p className="text-gray-500 m-0 text-base">Try adjusting your filters to find what you're looking for.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full" aria-label="Product listing">
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6 list-none p-0 m-0 max-md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] max-md:gap-4 max-sm:grid-cols-1" role="list">
        {products.map((product) => (
          <li key={product.id} className="flex">
            <ProductCard product={product} onProductClick={onProductClick} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ProductGrid;
