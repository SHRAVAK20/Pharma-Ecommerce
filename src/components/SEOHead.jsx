import { useEffect } from 'react';

function SEOHead({ filters = {} }) {
  useEffect(() => {
    let pageTitle = "Vitamins & Supplements";
    const titleParts = [];
    
    if (filters.category && filters.category !== 'all') {
      titleParts.push(filters.category);
    }
    
    if (filters.priceRange && filters.priceRange !== 'all') {
      const priceLabels = {
        'under-150': 'Under ₹150',
        '150-250': '₹150-₹250',
        '250-350': '₹250-₹350',
        'over-350': 'Over ₹350'
      };
      titleParts.push(priceLabels[filters.priceRange]);
    }
    
    if (titleParts.length > 0) {
      pageTitle = `${titleParts.join(' - ')} | Vitamins & Supplements`;
    }
    
    document.title = `${pageTitle} | VitaShop`;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      let desc = "Shop premium vitamins, minerals, and supplements at VitaShop.";
      if (filters.category && filters.category !== 'all') {
        desc = `Shop ${filters.category.toLowerCase()} at VitaShop. ${desc}`;
      }
      metaDescription.setAttribute('content', desc);
    }
    
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      const baseUrl = 'https://vitashop.com/vitamins-supplements';
      const params = new URLSearchParams();
      if (filters.category && filters.category !== 'all') {
        params.set('category', filters.category);
      }
      if (filters.priceRange && filters.priceRange !== 'all') {
        params.set('price', filters.priceRange);
      }
      const queryString = params.toString();
      canonicalLink.setAttribute('href', queryString ? `${baseUrl}?${queryString}` : baseUrl);
    }
    
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', `${pageTitle} | VitaShop`);
    }
  }, [filters]);

  return null;
}

export default SEOHead;
