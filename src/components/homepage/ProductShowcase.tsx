import React, { useState, useRef, useEffect } from 'react';
import { Product, ProductEventHandler, ProductStatus } from '../../types';
import { ProductCard } from '../common/ProductCard';
import './ProductShowcase.css';

interface ProductShowcaseProps {
  products?: Product[];
  title?: string;
  description?: string;
  onViewAllClick?: () => void;
  onProductClick?: ProductEventHandler;
  onAddToCart?: ProductEventHandler;
  onAddToWishlist?: ProductEventHandler;
  onQuickView?: ProductEventHandler;
  loading?: boolean;
  showViewAll?: boolean;
  className?: string;
}

// Mock trending products data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality sound with noise cancellation',
    category_id: '1',
    price: 1999,
    stock: 25,
    images: ['/images/products/headphones.webp'],
    tags: ['hot', 'electronics'],
    attributes: { brand: 'TechPro', color: 'Black' },
    created_at: new Date(),
    status: ProductStatus.PUBLISHED,
    is_visible: true
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Track your health and fitness goals',
    category_id: '1',
    price: 2499,
    stock: 15,
    images: ['/images/products/smartwatch.webp'],
    tags: ['new', 'fitness'],
    attributes: { brand: 'FitTech', color: 'Blue' },
    created_at: new Date(),
    status: ProductStatus.PUBLISHED,
    is_visible: true
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable fashion',
    category_id: '2',
    price: 699,
    stock: 50,
    images: ['/images/products/tshirt.webp'],
    tags: ['organic', 'fashion'],
    attributes: { material: 'Organic Cotton', size: 'M' },
    created_at: new Date(),
    status: ProductStatus.PUBLISHED,
    is_visible: true
  },
  {
    id: '4',
    name: 'Professional Camera Lens',
    description: '50mm prime lens for stunning photography',
    category_id: '1',
    price: 15999,
    stock: 8,
    images: ['/images/products/camera-lens.webp'],
    tags: ['professional', 'photography'],
    attributes: { focal_length: '50mm', aperture: 'f/1.4' },
    created_at: new Date(),
    status: ProductStatus.PUBLISHED,
    is_visible: true
  },
  {
    id: '5',
    name: 'Bestselling Novel Collection',
    description: 'Top 10 fiction books bundle',
    category_id: '3',
    price: 1299,
    stock: 30,
    images: ['/images/products/book-collection.webp'],
    tags: ['bestseller', 'books'],
    attributes: { pages: '2500+', language: 'English' },
    created_at: new Date(),
    status: ProductStatus.PUBLISHED,
    is_visible: true
  },
  {
    id: '6',
    name: 'Ergonomic Office Chair',
    description: 'Comfortable seating for long work hours',
    category_id: '4',
    price: 8999,
    stock: 12,
    images: ['/images/products/office-chair.webp'],
    tags: ['ergonomic', 'office'],
    attributes: { material: 'Mesh', adjustable: true },
    created_at: new Date(),
    status: ProductStatus.PUBLISHED,
    is_visible: true
  },
  {
    id: '7',
    name: 'Yoga Mat Premium',
    description: 'Non-slip eco-friendly yoga mat',
    category_id: '5',
    price: 1499,
    stock: 20,
    images: ['/images/products/yoga-mat.webp'],
    tags: ['eco-friendly', 'yoga'],
    attributes: { thickness: '6mm', material: 'Natural Rubber' },
    created_at: new Date(),
    status: ProductStatus.PUBLISHED,
    is_visible: true
  },
  {
    id: '8',
    name: 'Skincare Routine Set',
    description: 'Complete 5-step skincare regimen',
    category_id: '6',
    price: 2999,
    stock: 18,
    images: ['/images/products/skincare-set.webp'],
    tags: ['skincare', 'beauty'],
    attributes: { skin_type: 'All Types', steps: 5 },
    created_at: new Date(),
    status: ProductStatus.PUBLISHED,
    is_visible: true
  }
];

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  products = mockProducts,
  title = "Trending Now",
  description = "Don't miss out on these popular items that everyone's talking about",
  onViewAllClick,
  onProductClick,
  onAddToCart,
  onAddToWishlist,
  onQuickView,
  loading = false,
  showViewAll = true,
  className = ""
}) => {
  const [currentIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const checkScrollability = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollability();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollability);
      return () => container.removeEventListener('scroll', checkScrollability);
    }
  }, [products]);

  const scrollToNext = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardWidth = 280 + 24; // card width + gap
      const scrollAmount = cardWidth * 2; // scroll 2 cards
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollToPrev = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardWidth = 280 + 24; // card width + gap
      const scrollAmount = cardWidth * 2; // scroll 2 cards
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const handleViewAllClick = () => {
    onViewAllClick?.();
    // Default behavior: navigate to products page
    window.location.href = '/products?sort=trending';
  };

  const displayProducts = loading 
    ? Array.from({ length: 8 }, (_, index) => ({
        id: `loading-${index}`,
        name: '',
        category_id: '',
        price: 0,
        stock: 0,
        images: [],
        tags: [],
        attributes: {},
        created_at: new Date(),
        status: ProductStatus.PUBLISHED,
        is_visible: true
      } as Product))
    : products;

  return (
    <section className={`trending-products ${className}`} id="trending-products">
      <div className="container">
        <div className="section-header">
          <div className="header-content">
            <h2 className="section-title">{title}</h2>
            <p className="section-description">{description}</p>
          </div>
          {showViewAll && !loading && (
            <button 
              className="btn-secondary view-all-btn"
              onClick={handleViewAllClick}
              aria-label="View all trending products"
            >
              View All Trending
              <svg className="btn-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
              </svg>
            </button>
          )}
        </div>
        
        <div className="products-carousel">
          <div 
            className="products-scroll"
            ref={scrollContainerRef}
            role="region"
            aria-label="Trending products carousel"
          >
            {displayProducts.map((product, index) => (
              <div key={product.id || `loading-${index}`} className="product-card-wrapper">
                <ProductCard
                  product={product}
                  onAddToCart={onAddToCart}
                  onAddToWishlist={onAddToWishlist}
                  onQuickView={onQuickView}
                  showActions={!loading}
                  className={loading ? 'loading' : ''}
                />
              </div>
            ))}
          </div>
          
          {/* Navigation Arrows */}
          {!loading && displayProducts.length > 4 && (
            <>
              <button 
                className={`carousel-nav carousel-prev ${!canScrollLeft ? 'disabled' : ''}`}
                onClick={scrollToPrev}
                disabled={!canScrollLeft}
                aria-label="Previous products"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </button>
              <button 
                className={`carousel-nav carousel-next ${!canScrollRight ? 'disabled' : ''}`}
                onClick={scrollToNext}
                disabled={!canScrollRight}
                aria-label="Next products"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </>
          )}
          
          {/* Scroll Indicators */}
          {!loading && displayProducts.length > 4 && (
            <div className="scroll-indicators">
              <div className="indicator-track">
                <div 
                  className="indicator-thumb"
                  style={{ 
                    left: `${(currentIndex / Math.max(displayProducts.length - 4, 1)) * 100}%` 
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Mobile View All Button */}
        {showViewAll && !loading && (
          <div className="mobile-view-all">
            <button 
              className="btn-secondary btn-full-width"
              onClick={handleViewAllClick}
            >
              View All Trending Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductShowcase;