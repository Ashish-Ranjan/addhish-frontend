# Enterprise E-Commerce Design System Guide

## Overview

This design system provides a comprehensive foundation for building conversion-optimized, accessible, and beautiful e-commerce experiences. Built with enterprise scalability and WCAG 2.1 AA compliance in mind.

## Table of Contents

1. [Design Tokens](#design-tokens)
2. [Typography](#typography)
3. [Color System](#color-system)
4. [Component Library](#component-library)
5. [Conversion Optimization](#conversion-optimization)
6. [Mobile-First Patterns](#mobile-first-patterns)
7. [Accessibility Guidelines](#accessibility-guidelines)
8. [Usage Examples](#usage-examples)
9. [Best Practices](#best-practices)

## Design Tokens

### Color System

Our color system is designed for trust, conversion, and accessibility.

#### Primary Colors (Trust & Reliability)
```css
--color-primary-500: #1976D2;  /* Trust Blue - Main Brand */
--color-primary-600: #1565C0;  /* Darker Blue */
--color-primary-700: #0D47A1;  /* Deep Blue */
```

#### Secondary Colors (Growth & Success)
```css
--color-secondary-500: #388E3C;  /* Success Green */
--color-secondary-600: #2E7D32;  /* Forest Green */
```

#### Accent Colors (CTAs & Urgency)
```css
--color-accent-500: #FF5722;   /* Conversion Orange */
--color-accent-600: #F4511E;   /* Deep Orange */
```

### Typography Scale

Mobile-first typography optimized for readability:

```css
--font-size-xs: 0.75rem;    /* 12px - Captions */
--font-size-sm: 0.875rem;   /* 14px - Secondary text */
--font-size-base: 1rem;     /* 16px - Body text */
--font-size-lg: 1.25rem;    /* 20px - Small headers */
--font-size-xl: 1.5rem;     /* 24px - Subsection headers */
--font-size-2xl: 1.75rem;   /* 28px - Section headers */
--font-size-3xl: 2rem;      /* 32px - Page titles */
```

### Spacing System

8px base grid system for consistent spacing:

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px - Base */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
```

## Typography

### Usage Guidelines

#### Headings
```css
.responsive-heading-1 {
  font-size: var(--font-size-2xl); /* Mobile: 24px */
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

@media (min-width: 768px) {
  .responsive-heading-1 {
    font-size: var(--font-size-3xl); /* Tablet: 32px */
  }
}

@media (min-width: 1024px) {
  .responsive-heading-1 {
    font-size: var(--font-size-4xl); /* Desktop: 48px */
  }
}
```

#### Body Text
```css
.responsive-body {
  font-size: var(--font-size-sm);  /* Mobile: 14px */
  line-height: var(--line-height-relaxed);
}

@media (min-width: 768px) {
  .responsive-body {
    font-size: var(--font-size-base); /* Tablet+: 16px */
  }
}
```

## Color System

### Conversion-Optimized Colors

#### Trust Indicators
- **Trust Green**: `#4CAF50` - Success states, security badges
- **Trust Blue**: `var(--color-primary-500)` - Verification badges

#### Urgency & Scarcity
- **Urgency Red**: `#F44336` - Limited time offers
- **Scarcity Orange**: `var(--color-accent-500)` - Low stock warnings

#### Social Proof
- **Background**: `#F8F9FA` - Testimonials, reviews
- **Border**: `#E8EAED` - Subtle container borders
- **Text**: `var(--color-neutral-600)` - Social proof text

### Accessibility Compliance

All colors meet WCAG 2.1 AA standards:
- Normal text: 4.5:1 contrast ratio minimum
- Large text (18px+ or 14px+ bold): 3:1 contrast ratio minimum
- Interactive elements: Clear focus indicators

## Component Library

### Buttons

#### Primary CTA Button
```html
<button class="btn btn-primary btn-mobile">
  Add to Cart
</button>
```

#### Secondary Button
```html
<button class="btn btn-secondary btn-mobile">
  Buy Now
</button>
```

#### Mobile-Optimized Button
```html
<button class="btn btn-accent btn-mobile-full mobile-cta-sticky">
  Complete Purchase
</button>
```

### Product Cards

Enhanced with conversion optimization features:

```html
<article class="product-card">
  <div class="product-image">
    <img src="product.jpg" alt="Product Name" class="product-img" />
    <div class="product-badges">
      <span class="badge badge-urgency badge-red">Only 3 left!</span>
      <span class="badge badge-discount">25% OFF</span>
    </div>
    <div class="product-quick-actions">
      <button class="quick-action-btn" aria-label="Add to wishlist">♡</button>
      <button class="quick-action-btn" aria-label="Quick view">👁</button>
    </div>
  </div>
  
  <div class="product-content">
    <h3 class="product-title">Amazing Product Name</h3>
    <div class="product-rating">
      <span class="stars">★★★★☆</span>
      <span class="rating-count">(248)</span>
    </div>
    
    <div class="product-pricing">
      <div class="price-main">
        <span class="current-price">₹1,299</span>
        <div class="price-savings">
          <span class="original-price">₹1,599</span>
          <span class="you-save">You Save: ₹300</span>
        </div>
      </div>
    </div>
    
    <div class="trust-indicators">
      <div class="trust-indicator">
        <span class="trust-icon">🚚</span>
        <span class="trust-text">Free Delivery</span>
      </div>
      <div class="trust-indicator">
        <span class="trust-icon">↩️</span>
        <span class="trust-text">30-Day Returns</span>
      </div>
    </div>
  </div>
</article>
```

## Conversion Optimization

### Trust Badges

Build trust with customers using these components:

```html
<div class="trust-badge trust-badge-security">
  <span class="trust-badge-icon">🔒</span>
  <span class="trust-badge-text">Secure Checkout</span>
</div>
```

### Urgency Indicators

Create urgency to drive conversions:

```html
<div class="urgency-indicator urgency-high urgency-low_stock">
  <span class="urgency-icon">⚠️</span>
  <span class="urgency-text">Only 2 left in stock!</span>
</div>
```

### Social Proof Counters

Leverage social proof for conversion:

```html
<div class="social-proof-counter social-proof-purchases">
  <span class="social-proof-icon">🛒</span>
  <span class="social-proof-text">12 people bought this today</span>
</div>
```

### Flash Sale Timer

Create time-sensitive urgency:

```html
<div class="flash-sale-timer">
  <div class="timer-label">⚡ Flash Sale Ends In:</div>
  <div class="timer-display">
    <div class="timer-unit">
      <span class="timer-value">02</span>
      <span class="timer-label-sm">Hours</span>
    </div>
    <span class="timer-separator">:</span>
    <div class="timer-unit">
      <span class="timer-value">45</span>
      <span class="timer-label-sm">Min</span>
    </div>
  </div>
</div>
```

## Mobile-First Patterns

### Responsive Grid
```css
.responsive-grid-products {
  display: grid;
  grid-template-columns: 1fr;        /* Mobile: 1 column */
  gap: var(--space-4);
}

@media (min-width: 640px) {
  .responsive-grid-products {
    grid-template-columns: repeat(2, 1fr);  /* Tablet: 2 columns */
  }
}

@media (min-width: 1024px) {
  .responsive-grid-products {
    grid-template-columns: repeat(3, 1fr);  /* Desktop: 3 columns */
  }
}
```

### Mobile CTA Patterns
```html
<button class="mobile-cta-sticky">
  Add to Cart - ₹1,299
</button>
```

### Touch-Friendly Navigation
```css
.nav-item {
  min-width: var(--touch-target-comfortable);  /* 48px */
  min-height: var(--touch-target-comfortable);
  padding: var(--space-3);
}
```

## Accessibility Guidelines

### WCAG 2.1 AA Compliance

#### Focus Management
```css
:focus-visible {
  outline: 3px solid var(--color-primary-500);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}
```

#### Screen Reader Support
```html
<span class="sr-only">Items in cart: 3</span>
<div aria-live="polite" class="live-region">
  Product added to cart
</div>
```

#### High Contrast Mode
```css
@media (prefers-contrast: high) {
  .btn, .card, .product-card {
    border-width: 2px;
    border-color: currentColor;
  }
}
```

#### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Touch Target Requirements

All interactive elements meet minimum 44px touch target:

```css
button, a, .btn, .nav-item {
  min-width: var(--touch-target-min);   /* 44px */
  min-height: var(--touch-target-min);
}
```

## Usage Examples

### Complete Product Card Implementation

```tsx
import React from 'react';
import { TrustBadge, UrgencyIndicator, SocialProofCounter } from './ConversionOptimization';

export const EnhancedProductCard: React.FC<ProductProps> = ({ product }) => {
  return (
    <article className="product-card">
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-img"
          loading="lazy"
        />
        
        {product.stock <= 5 && (
          <UrgencyIndicator
            type="low_stock"
            text={`Only ${product.stock} left!`}
            intensity="high"
          />
        )}
      </div>
      
      <div className="product-content">
        <h3 className="product-title">{product.name}</h3>
        
        <div className="product-pricing">
          <span className="current-price">₹{product.price}</span>
          {product.originalPrice && (
            <span className="you-save">
              Save ₹{product.originalPrice - product.price}
            </span>
          )}
        </div>
        
        <div className="trust-indicators">
          <TrustBadge type="shipping" text="Free Delivery" size="sm" />
          <TrustBadge type="returns" text="Easy Returns" size="sm" />
        </div>
        
        <SocialProofCounter
          type="purchases"
          count={product.todaysPurchases}
          timeframe="today"
        />
      </div>
    </article>
  );
};
```

### Responsive Layout Example

```html
<div class="responsive-container">
  <h1 class="responsive-heading-1">Featured Products</h1>
  
  <div class="responsive-grid responsive-grid-products">
    <!-- Product cards go here -->
  </div>
  
  <div class="mobile-trust-bar show-on-mobile-only">
    <div class="mobile-trust-item">
      <span class="mobile-trust-icon">🔒</span>
      <span>Secure</span>
    </div>
    <div class="mobile-trust-item">
      <span class="mobile-trust-icon">🚚</span>
      <span>Free Shipping</span>
    </div>
    <div class="mobile-trust-item">
      <span class="mobile-trust-icon">↩️</span>
      <span>Easy Returns</span>
    </div>
  </div>
</div>
```

## Best Practices

### Performance
1. Use `loading="lazy"` for product images
2. Implement progressive disclosure for mobile
3. Use CSS containment: `contain: layout style paint;`
4. Optimize animations with `will-change` property

### Accessibility
1. Always provide alternative text for images
2. Use semantic HTML elements
3. Implement proper ARIA labels and roles
4. Test with screen readers
5. Ensure keyboard navigation works

### Conversion Optimization
1. Display trust indicators prominently
2. Use urgency and scarcity sparingly but effectively
3. Show social proof near call-to-action buttons
4. Make pricing benefits clear (savings, discounts)
5. Optimize for mobile-first experience

### Code Organization
1. Use CSS custom properties for consistency
2. Follow BEM naming convention for CSS classes
3. Keep component styles modular and reusable
4. Document component usage and variations
5. Test across different screen sizes and devices

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- iOS Safari 14+
- Android Chrome 90+

## Contributing

When adding new components or patterns:
1. Follow existing naming conventions
2. Ensure WCAG 2.1 AA compliance
3. Test on mobile and desktop
4. Document component props and usage
5. Add appropriate TypeScript types
6. Include accessibility considerations

---

For questions or contributions to this design system, please refer to the component documentation and ensure all changes maintain accessibility and conversion optimization standards.