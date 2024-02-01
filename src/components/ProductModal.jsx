import { useEffect, useRef } from 'react';

function ProductModal({ product, onClose, triggerRef }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  const renderStars = () => {
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 >= 0.5;
    const stars = [];
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<span key={i} className="text-amber-500 text-base" aria-hidden="true">★</span>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<span key={i} className="text-amber-500 text-base" aria-hidden="true">★</span>);
      } else {
        stars.push(<span key={i} className="text-gray-300 text-base" aria-hidden="true">☆</span>);
      }
    }
    return stars;
  };

  useEffect(() => {
    closeButtonRef.current?.focus();
    document.body.style.overflow = 'hidden';
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
      
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements && focusableElements.length > 0) {
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];
          
          if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef?.current?.focus();
    };
  }, [onClose, triggerRef]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[1000] p-5 animate-fade-in max-md:p-0 max-md:items-end"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="bg-white rounded-[20px] max-w-[900px] w-full max-h-[90vh] overflow-y-auto relative animate-slide-up shadow-modal max-md:max-h-[95vh] max-md:rounded-b-none"
        ref={modalRef}
        role="document"
      >
        <button
          ref={closeButtonRef}
          className="absolute top-4 right-4 w-11 h-11 border-none bg-primary text-gray-500 rounded-full cursor-pointer flex items-center justify-center transition-all z-10 hover:bg-gray-900 hover:text-white focus:outline-[3px] focus:outline-accent focus:outline-offset-2"
          onClick={onClose}
          aria-label="Close product details"
          type="button"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="grid grid-cols-2 gap-0 max-md:grid-cols-1">
          <figure className="m-0 relative bg-gray-100 rounded-l-[20px] overflow-hidden max-md:rounded-none max-md:rounded-t-[20px]">
            {discount && (
              <span 
                className="absolute top-5 left-5 bg-red-600 text-white px-4 py-2 rounded-3xl text-sm font-bold"
                aria-label={`${discount}% off`}
              >
                -{discount}%
              </span>
            )}
            <img
              src={product.image}
              alt={`${product.name} - ${product.shortDescription}`}
              className="w-full h-full object-cover min-h-[400px] max-md:min-h-[280px] max-md:max-h-[300px]"
              width="500"
              height="500"
            />
          </figure>

          <article className="p-10 flex flex-col gap-4 max-md:p-6 max-md:gap-3">
            <span className="text-accent text-xs font-semibold uppercase tracking-[1.5px]">
              {product.brand}
            </span>
            
            <h2 id="modal-title" className="text-[1.75rem] font-extrabold text-gray-900 m-0 leading-tight max-md:text-[1.4rem]">
              {product.name}
            </h2>

            <div 
              className="flex items-center gap-2.5 flex-wrap"
              aria-label={`Rated ${product.rating} out of 5 stars based on ${product.reviewCount} reviews`}
            >
              <span className="flex gap-0.5">{renderStars()}</span>
              <span className="text-gray-500 text-sm">
                {product.rating} ({product.reviewCount.toLocaleString()} reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-3 flex-wrap">
              <span 
                className="text-[2rem] font-extrabold text-gray-900 max-md:text-[1.6rem]"
                aria-label={`Current price: ₹${product.price.toFixed(2)}`}
              >
                ₹{product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span 
                  className="text-gray-500 text-lg"
                  aria-label={`Original price: ₹${product.originalPrice.toFixed(2)}`}
                >
                  <del>₹{product.originalPrice.toFixed(2)}</del>
                </span>
              )}
              {discount && (
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-[0.85rem] font-semibold">
                  You save ₹{(product.originalPrice - product.price).toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-gray-500 text-base leading-relaxed my-2">
              {product.shortDescription}
            </p>

            <div className="bg-primary p-5 rounded-xl my-2">
              <h3 className="text-xs font-bold text-gray-900 m-0 mb-3 uppercase tracking-wide">
                Key Features
              </h3>
              <ul className="list-none p-0 m-0 flex flex-col gap-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2.5 text-gray-500 text-[0.95rem]">
                    <span className="text-accent font-bold" aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div 
              className={`flex items-center gap-2 text-sm px-4 py-3 rounded-lg ${
                product.inStock 
                  ? 'bg-accent/10 text-accent' 
                  : 'bg-red-100 text-red-600'
              }`}
            >
              {product.inStock ? (
                <>
                  <span className="text-[0.6rem]" aria-hidden="true">●</span>
                  <span>In Stock - Ships within 1-2 business days</span>
                </>
              ) : (
                <>
                  <span className="text-[0.6rem]" aria-hidden="true">●</span>
                  <span>Currently Out of Stock</span>
                </>
              )}
            </div>

            <div className="flex gap-3 mt-2">
              <button 
                className="flex-1 px-8 py-4 bg-accent text-white border-none rounded-xl text-base font-bold cursor-pointer transition-all hover:bg-accent-dark hover:-translate-y-0.5 focus:outline-[3px] focus:outline-accent focus:outline-offset-2 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:opacity-60 disabled:transform-none"
                disabled={!product.inStock}
                type="button"
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button 
                className="w-14 h-14 border-2 border-gray-200 bg-transparent rounded-xl cursor-pointer flex items-center justify-center text-gray-500 transition-all hover:border-red-600 hover:text-red-600 hover:bg-red-50 focus:outline-[3px] focus:outline-accent focus:outline-offset-2"
                aria-label="Add to wishlist"
                type="button"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>

            <p className="text-gray-500 text-[0.85rem] mt-auto">
              Category: <a href={`#${product.category.toLowerCase()}`} className="text-accent underline underline-offset-2 hover:text-accent-dark">{product.category}</a>
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
