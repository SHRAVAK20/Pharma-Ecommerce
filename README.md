# VitaShop - SEO-Friendly E-commerce Product Listing Page

A modern, SEO-optimized Product Listing Page (PLP) for the "Vitamins & Supplements" category, built with React, Vite, and Tailwind CSS.

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
npm run dev
```

The development server will start at `http://localhost:5173`

## 📋 Written Questions

### 1. What makes this page SEO-friendly?

**Semantic HTML:**
- Proper heading hierarchy with H1 for the main title
- Landmark elements (header, main, nav, footer, section, article)
- Meaningful element choices (figure for images, article for products)

**Technical SEO:**
- Comprehensive meta tags (title, description, canonical)
- JSON-LD structured data for rich snippets
- URL-based filter state for crawlability
- Breadcrumb navigation with Schema.org markup

**Performance:**
- Lazy loading images
- Explicit image dimensions prevent layout shifts
- Preconnect to external resources
- Tailwind CSS for optimized CSS delivery

**Accessibility:**
- Screen reader-friendly content
- Keyboard navigation
- Alt text for images (also helps SEO)

### 2. What would you change if the catalog had 100,000 products?

1. **Server-Side Pagination** - Load products in pages (20-50 per page) with SEO-friendly pagination
2. **Backend Search & Filtering** - Move filtering logic to backend/API, use Elasticsearch or Algolia
3. **Virtual Scrolling** - Only render visible products using react-virtual
4. **CDN & Caching** - Cache product data at edge with stale-while-revalidate
5. **Incremental Static Regeneration (ISR)** - Pre-render popular category pages

### 3. What SEO mistakes do frontend engineers commonly make?

- Using divs instead of semantic HTML elements
- Multiple H1 tags or skipping heading levels
- Missing or duplicate meta descriptions
- Client-side rendering without SSR/SSG consideration
- Images without alt text or dimensions
- Blocking resources that delay rendering
- Filters that don't update URLs
- Not implementing canonical URLs

### 4. How does SEO differ between a client-side React SPA and an SSR/SSG approach?

| Aspect | Client-Side SPA | SSR/SSG |
|--------|----------------|---------|
| Initial HTML | Empty div, JS renders content | Full HTML content in response |
| Crawlability | Depends on JS execution | Immediately crawlable |
| Time to Index | Slower, less reliable | Faster, more reliable |
| Meta Tags | Must be injected via JS | Present in initial HTML |

**Recommendation:** For e-commerce SEO, use Next.js with SSG/ISR for best results.

### 5. How would you measure SEO and performance in production?

**SEO Monitoring:**
- Google Search Console - Monitor indexing status and rankings
- Ahrefs/SEMrush - Track keyword rankings and backlinks
- Screaming Frog - Crawl site like search engines

**Performance Monitoring:**
- Core Web Vitals (LCP, CLS, INP) from real users
- Lighthouse CI - Automated performance audits
- Real User Monitoring (RUM) - Measure actual user experience
- Synthetic Monitoring - WebPageTest for detailed waterfall

## 🛠️ Tech Stack

- **React 19** with Vite 7
- **Tailwind CSS v4** for styling
- **URL-based state** for filter management
- **JSON-LD** structured data for SEO

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Site header with navigation
│   ├── HeroBanner.jsx      # Category hero with H1 and breadcrumbs
│   ├── ProductCard.jsx     # Individual product display
│   ├── ProductGrid.jsx     # Product grid layout
│   ├── ProductModal.jsx    # Product detail modal
│   ├── Filters.jsx         # Sidebar filter controls
│   ├── SortBar.jsx         # Sort and results display
│   ├── StructuredData.jsx  # JSON-LD schema generation
│   └── SEOHead.jsx         # Dynamic meta tag management
├── hooks/
│   └── useFilters.js       # Filter state with URL sync
└── data/
    └── products.js         # Mock product data (INR prices)
```

## 🎨 Features

- ✅ Product listing with grid layout
- ✅ Product detail modal with accessibility
- ✅ Category and price filtering
- ✅ URL-based filter state
- ✅ Sorting options
- ✅ JSON-LD structured data
- ✅ Responsive design with Tailwind CSS
- ✅ Performance optimizations

## 📄 License

MIT License
