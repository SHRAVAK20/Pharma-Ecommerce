import { memo } from 'react';

const ProductCard = memo(function ProductCard({ product, onProductClick }) {
  const { name, price, originalPrice, image, shortDescription, rating, reviewCount, inStock, brand, features } = product;
  const discount = originalPrice ? Math.round((1 - price / originalPrice) * 100) : null;

  const handleClick = () => onProductClick(product);
  const handleKeyDown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onProductClick(product); } };

  const renderStars = () => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) stars.push(<span key={i} className="text-amber-500 text-sm" aria-hidden="true">★</span>);
      else if (i === fullStars && hasHalfStar) stars.push(<span key={i} className="text-amber-500 text-sm" aria-hidden="true">★</span>);
      else stars.push(<span key={i} className="text-gray-300 text-sm" aria-hidden="true">☆</span>);
    }
    return stars;
  };

  return (
    <article className={`bg-white rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col border border-black/5 hover:-translate-y-1 hover:shadow-card-hover focus:outline-[3px] focus:outline-accent focus:outline-offset-2 ${!inStock ? 'opacity-70' : ''}`} onClick={handleClick} onKeyDown={handleKeyDown} tabIndex={0} role="button" aria-label={`View details for ${name} by ${brand}, priced at ₹${price.toFixed(2)}`}>
      <figure className="relative m-0 aspect-square overflow-hidden bg-gray-100">
        {discount && <span className="absolute top-3 left-3 bg-red-600 text-white px-2.5 py-1 rounded-full text-xs font-bold z-10 tracking-wide" aria-label={`${discount}% off`}>-{discount}%</span>}
        {!inStock && <span className="absolute top-3 right-3 bg-gray-500 text-white px-2.5 py-1 rounded-full text-xs font-semibold z-10">Out of Stock</span>}
        <img src={image} alt={`${name} - ${shortDescription}`} className="w-full h-full object-cover transition-transform duration-400 hover:scale-105" loading="lazy" width="400" height="400" decoding="async" />
      </figure>
      <div className="p-5 flex flex-col gap-2 flex-grow">
        <span className="text-accent text-xs font-semibold uppercase tracking-wider">{brand}</span>
        <h3 className="text-lg font-bold text-gray-900 m-0 leading-tight line-clamp-2">{name}</h3>
        <p className="text-gray-500 text-sm leading-relaxed m-0 line-clamp-2">{shortDescription}</p>
        <div className="flex items-center gap-1.5 mt-1" aria-label={`Rated ${rating} out of 5 stars based on ${reviewCount} reviews`}>
          <span className="flex gap-px">{renderStars()}</span>
          <span className="text-gray-500 text-xs">({reviewCount.toLocaleString()})</span>
        </div>
        <ul className="flex flex-wrap gap-1.5 mt-2 p-0 list-none" aria-label="Product features">
          {features.slice(0, 3).map((feature, index) => (
            <li key={index} className="bg-accent/10 text-accent px-2.5 py-1 rounded-full text-[0.7rem] font-medium">{feature}</li>
          ))}
        </ul>
        <div className="flex items-center gap-2.5 mt-auto pt-3">
          <span className="text-xl font-extrabold text-gray-900" aria-label={`Current price: ₹${price.toFixed(2)}`}>₹{price.toFixed(2)}</span>
          {originalPrice && <span className="text-gray-500 text-[0.95rem]" aria-label={`Original price: ₹${originalPrice.toFixed(2)}`}><del>₹{originalPrice.toFixed(2)}</del></span>}
        </div>
      </div>
    </article>
  );
});

export default ProductCard;
