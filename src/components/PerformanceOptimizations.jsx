/**
 * Performance Optimization Notes for SEO
 * 
 * === LARGEST CONTENTFUL PAINT (LCP) ===
 * Target: < 2.5 seconds
 * 
 * Optimizations:
 * - Using Unsplash images with ?w=400 parameter for proper sizing
 * - Adding width/height attributes to prevent layout shifts
 * - Using loading=\"lazy\" for below-the-fold images
 * - Preconnecting to image CDN (Unsplash)
 * - CSS is inlined for critical styles
 * - Font preloading via Google Fonts display=swap
 * 
 * === CUMULATIVE LAYOUT SHIFT (CLS) ===
 * Target: < 0.1
 * 
 * Optimizations:
 * - All product images have explicit width/height (400x400)
 * - aspect-ratio: 1/1 on image containers reserves space
 * - Font-display: swap in Google Fonts prevents invisible text
 * - Fixed height header (72px) prevents layout shifts
 * - Product cards have min-height to maintain grid stability
 */

export const PERFORMANCE_BUDGETS = {
  LCP_TARGET_MS: 2500,
  CLS_TARGET: 0.1,
  FID_TARGET_MS: 100,
  INP_TARGET_MS: 200,
  MAX_IMAGE_WIDTH: 800,
  PRODUCT_IMAGE_SIZE: 400,
  MAX_BUNDLE_SIZE_KB: 200,
  MAX_INITIAL_JS_KB: 100
};

export default {
  PERFORMANCE_BUDGETS
};
