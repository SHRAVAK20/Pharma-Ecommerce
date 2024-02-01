/**
 * StructuredData Component
 * Generates JSON-LD structured data for SEO
 */
function generateProductSchema(product, position) {
  return {
    "@type": "ListItem",
    "position": position,
    "item": {
      "@type": "Product",
      "@id": `https://vitashop.com/products/${product.slug}`,
      "name": product.name,
      "description": product.shortDescription,
      "image": product.image,
      "brand": {
        "@type": "Brand",
        "name": product.brand
      },
      "offers": {
        "@type": "Offer",
        "url": `https://vitashop.com/products/${product.slug}`,
        "priceCurrency": "INR",
        "price": product.price.toFixed(2),
        "availability": product.inStock 
          ? "https://schema.org/InStock" 
          : "https://schema.org/OutOfStock",
        "seller": {
          "@type": "Organization",
          "name": "VitaShop"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": product.rating,
        "reviewCount": product.reviewCount,
        "bestRating": 5,
        "worstRating": 1
      }
    }
  };
}

export function generatePageStructuredData(products) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "VitaShop",
      "url": "https://vitashop.com",
      "logo": "https://vitashop.com/logo.png",
      "description": "Premium vitamins and supplements for optimal health"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://vitashop.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Vitamins & Supplements",
          "item": "https://vitashop.com/vitamins-supplements"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Vitamins & Supplements",
      "description": "Browse our collection of premium vitamins, minerals, and supplements",
      "url": "https://vitashop.com/vitamins-supplements",
      "numberOfItems": products.length,
      "itemListElement": products.map((product, index) => 
        generateProductSchema(product, index + 1)
      )
    }
  ];
}

function StructuredData({ products }) {
  const structuredData = generatePageStructuredData(products);
  return (
    <>
      {structuredData.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
    </>
  );
}

export default StructuredData;
