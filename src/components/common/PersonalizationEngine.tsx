import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Product } from '../../types';
import './PersonalizationEngine.css';

interface PersonalizationEngineProps {
  className?: string;
  maxRecommendations?: number;
  context?: 'homepage' | 'product-page' | 'cart' | 'search' | 'category';
}

interface SmartRecommendationsProps {
  title: string;
  products: Product[];
  onProductClick?: (product: Product) => void;
  className?: string;
  showReason?: boolean;
}

interface UserBehavior {
  productViews: { productId: string; timestamp: Date; duration: number }[];
  searches: { query: string; timestamp: Date; results: number }[];
  purchases: { productId: string; timestamp: Date; price: number }[];
  categoryInterests: { [categoryId: string]: number };
  priceRange: { min: number; max: number };
  brandPreferences: { [brand: string]: number };
  timeOfDay: { morning: number; afternoon: number; evening: number; night: number };
  deviceType: 'mobile' | 'tablet' | 'desktop';
}

interface RecommendationReason {
  type: 'trending' | 'similar_products' | 'frequently_bought' | 'price_match' | 'brand_preference' | 'category_interest';
  confidence: number;
  explanation: string;
}

interface PersonalizedProduct extends Product {
  recommendationScore: number;
  reason?: RecommendationReason;
}

// Mock user behavior data - replace with real analytics
const mockUserBehavior: UserBehavior = {
  productViews: [
    { productId: '1', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), duration: 45000 },
    { productId: '3', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), duration: 30000 },
    { productId: '2', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), duration: 60000 },
  ],
  searches: [
    { query: 'iPhone', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), results: 15 },
    { query: 'wireless headphones', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), results: 32 },
  ],
  purchases: [
    { productId: '4', timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), price: 399 },
  ],
  categoryInterests: {
    electronics: 0.8,
    computers: 0.6,
    audio: 0.7,
  },
  priceRange: { min: 200, max: 2000 },
  brandPreferences: {
    Apple: 0.9,
    Sony: 0.7,
    Samsung: 0.6,
  },
  timeOfDay: { morning: 0.2, afternoon: 0.3, evening: 0.4, night: 0.1 },
  deviceType: 'mobile',
};

// Mock products data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    description: 'Latest Apple smartphone with advanced features',
    category_id: 'electronics',
    price: 1199,
    stock: 50,
    images: ['/images/products/iphone15.jpg'],
    tags: ['phone', 'apple', 'smartphone', 'premium'],
    attributes: { brand: 'Apple', color: 'Space Black', storage: '256GB' },
    created_at: new Date(),
    status: 'PUBLISHED' as any,
    is_visible: true,
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Premium Android phone with S Pen',
    category_id: 'electronics',
    price: 1099,
    stock: 30,
    images: ['/images/products/galaxy-s24.jpg'],
    tags: ['phone', 'samsung', 'android', 'premium'],
    attributes: { brand: 'Samsung', color: 'Titanium Gray', storage: '256GB' },
    created_at: new Date(),
    status: 'PUBLISHED' as any,
    is_visible: true,
  },
  {
    id: '3',
    name: 'MacBook Pro 14"',
    description: 'Professional laptop for creators and developers',
    category_id: 'computers',
    price: 1999,
    stock: 25,
    images: ['/images/products/macbook-pro.jpg'],
    tags: ['laptop', 'apple', 'macbook', 'professional'],
    attributes: { brand: 'Apple', processor: 'M3 Pro', ram: '16GB' },
    created_at: new Date(),
    status: 'PUBLISHED' as any,
    is_visible: true,
  },
  {
    id: '4',
    name: 'Sony WH-1000XM5',
    description: 'Industry-leading noise canceling headphones',
    category_id: 'audio',
    price: 399,
    stock: 40,
    images: ['/images/products/sony-headphones.jpg'],
    tags: ['headphones', 'sony', 'wireless', 'noise-canceling'],
    attributes: { brand: 'Sony', type: 'Over-ear', wireless: true },
    created_at: new Date(),
    status: 'PUBLISHED' as any,
    is_visible: true,
  },
  {
    id: '5',
    name: 'AirPods Pro',
    description: 'Apple wireless earbuds with active noise cancellation',
    category_id: 'audio',
    price: 249,
    stock: 60,
    images: ['/images/products/airpods-pro.jpg'],
    tags: ['earbuds', 'apple', 'wireless', 'noise-canceling'],
    attributes: { brand: 'Apple', type: 'In-ear', wireless: true },
    created_at: new Date(),
    status: 'PUBLISHED' as any,
    is_visible: true,
  },
  {
    id: '6',
    name: 'iPad Air',
    description: 'Versatile tablet for work and creativity',
    category_id: 'electronics',
    price: 599,
    stock: 35,
    images: ['/images/products/ipad-air.jpg'],
    tags: ['tablet', 'apple', 'ipad', 'productivity'],
    attributes: { brand: 'Apple', display: '10.9"', storage: '64GB' },
    created_at: new Date(),
    status: 'PUBLISHED' as any,
    is_visible: true,
  },
];

export const PersonalizationEngine: React.FC<PersonalizationEngineProps> = ({
  className = '',
  maxRecommendations = 10,
  context = 'homepage',
}) => {
  const [personalizedProducts, setPersonalizedProducts] = useState<PersonalizedProduct[]>([]);
  const [userBehavior, setUserBehavior] = useState<UserBehavior>(mockUserBehavior);

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  // Recommendation algorithms
  const collaborativeFiltering = useCallback(
    (products: Product[]): PersonalizedProduct[] => {
      return products
        .map((product) => {
          let score = 0;
          let reason: RecommendationReason = {
            type: 'similar_products',
            confidence: 0,
            explanation: 'Users with similar preferences liked this',
          };

          // Based on user's category interests
          const categoryScore = userBehavior.categoryInterests[product.category_id] || 0;
          score += categoryScore * 0.4;

          // Based on brand preferences
          const brand = product.attributes.brand as string;
          const brandScore = userBehavior.brandPreferences[brand] || 0;
          score += brandScore * 0.3;

          // Based on price range
          const priceScore =
            product.price >= userBehavior.priceRange.min && product.price <= userBehavior.priceRange.max ? 0.3 : 0;
          score += priceScore;

          reason.confidence = Math.min(score, 1);

          return {
            ...product,
            recommendationScore: score,
            reason,
          };
        })
        .sort((a, b) => b.recommendationScore - a.recommendationScore);
    },
    [userBehavior]
  );

  const contentBasedFiltering = useCallback(
    (products: Product[]): PersonalizedProduct[] => {
      const viewedProducts = userBehavior.productViews
        .map((v) => products.find((p) => p.id === v.productId))
        .filter(Boolean) as Product[];

      return products
        .map((product) => {
          let score = 0;
          let reason: RecommendationReason = {
            type: 'similar_products',
            confidence: 0,
            explanation: 'Similar to items you viewed',
          };

          // Calculate similarity with viewed products
          viewedProducts.forEach((viewedProduct) => {
            if (viewedProduct && viewedProduct.id !== product.id) {
              // Same category
              if (product.category_id === viewedProduct.category_id) {
                score += 0.3;
              }

              // Shared tags
              const sharedTags = product.tags.filter((tag) => viewedProduct.tags.includes(tag)).length;
              score += (sharedTags / Math.max(product.tags.length, viewedProduct.tags.length)) * 0.4;

              // Similar price range (within 20%)
              const priceDiff = Math.abs(product.price - viewedProduct.price) / viewedProduct.price;
              if (priceDiff <= 0.2) {
                score += 0.2;
              }

              // Same brand
              if (product.attributes.brand === viewedProduct.attributes.brand) {
                score += 0.1;
              }
            }
          });

          reason.confidence = Math.min(score, 1);

          return {
            ...product,
            recommendationScore: score,
            reason,
          };
        })
        .sort((a, b) => b.recommendationScore - a.recommendationScore);
    },
    [userBehavior]
  );

  const trendingProducts = useCallback((products: Product[]): PersonalizedProduct[] => {
    // Mock trending algorithm - in real app, this would use view counts, purchase rates, etc.
    return products
      .map((product) => {
        const trendingScore = Math.random() * 0.8 + 0.2; // Random score between 0.2-1.0

        return {
          ...product,
          recommendationScore: trendingScore,
          reason: {
            type: 'trending',
            confidence: trendingScore,
            explanation: 'Popular right now',
          } as const satisfies RecommendationReason,
        };
      })
      .sort((a, b) => b.recommendationScore - a.recommendationScore);
  }, []);

  const recentlyViewedProducts = useCallback((): PersonalizedProduct[] => {
    const recentViews = userBehavior.productViews
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 5);

    return recentViews
      .map((view) => {
        const product = mockProducts.find((p) => p.id === view.productId);
        if (!product) return null;

        return {
          ...product,
          recommendationScore: 1.0,
          reason: {
            type: 'similar_products',
            confidence: 1.0,
            explanation: `Viewed ${Math.floor((Date.now() - view.timestamp.getTime()) / (1000 * 60 * 60))}h ago`,
          },
        };
      })
      .filter(Boolean) as PersonalizedProduct[];
  }, [userBehavior]);

  // Generate recommendations based on context
  const generateRecommendations = useCallback(() => {

    let recommendations: PersonalizedProduct[] = [];

    switch (context) {
      case 'homepage': {
        // Mix of collaborative filtering and trending
        const collaborative = collaborativeFiltering(mockProducts).slice(0, 6);
        const trending = trendingProducts(mockProducts).slice(0, 4);
        recommendations = [...collaborative, ...trending]
          .sort((a, b) => b.recommendationScore - a.recommendationScore)
          .slice(0, maxRecommendations);
        break;
      }

      case 'product-page':
        // Content-based recommendations
        recommendations = contentBasedFiltering(mockProducts).slice(0, maxRecommendations);
        break;

      case 'cart':
        // Frequently bought together
        recommendations = collaborativeFiltering(mockProducts)
          .map((p) => ({
            ...p,
            reason: {
              type: 'frequently_bought' as const,
              confidence: p.recommendationScore,
              explanation: 'Frequently bought together',
            },
          }))
          .slice(0, maxRecommendations);
        break;

      default:
        recommendations = collaborativeFiltering(mockProducts).slice(0, maxRecommendations);
    }

    // Add some randomization to avoid staleness
    recommendations = recommendations
      .map((product) => ({
        ...product,
        recommendationScore: product.recommendationScore * (0.8 + Math.random() * 0.4),
      }))
      .sort((a, b) => b.recommendationScore - a.recommendationScore);

    setPersonalizedProducts(recommendations);
  }, [context, maxRecommendations, collaborativeFiltering, contentBasedFiltering, trendingProducts]);

  useEffect(() => {
    if (inView) {
      generateRecommendations();
    }
  }, [inView, generateRecommendations]);

  // Track user interaction
  const trackInteraction = useCallback((type: 'view' | 'click' | 'add-to-cart', productId: string) => {
    // In a real app, this would send to analytics service
    // Note: Analytics tracking for product interactions

    if (type === 'view') {
      setUserBehavior((prev) => ({
        ...prev,
        productViews: [
          { productId, timestamp: new Date(), duration: 0 },
          ...prev.productViews.slice(0, 49), // Keep last 50 views
        ],
      }));
    }
  }, []);

  return (
    <div ref={ref} className={`personalization-engine ${className}`}>
      {personalizedProducts.length > 0 && (
        <>
          <SmartRecommendations
            title="Recommended for You"
            products={personalizedProducts.slice(0, 6)}
            onProductClick={(product) => trackInteraction('click', product.id)}
            showReason
            className="mb-8"
            keyPrefix="recommended"
          />

          {context === 'homepage' && (
            <>
              <SmartRecommendations
                title="Trending Now"
                products={trendingProducts(mockProducts).slice(0, 4)}
                onProductClick={(product) => trackInteraction('click', product.id)}
                className="mb-8"
                keyPrefix="trending"
              />

              {userBehavior.productViews.length > 0 && (
                <SmartRecommendations
                  title="Recently Viewed"
                  products={recentlyViewedProducts()}
                  onProductClick={(product) => trackInteraction('click', product.id)}
                  className="mb-8"
                  keyPrefix="recent"
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

interface SmartRecommendationsPropsInternal extends SmartRecommendationsProps {
  keyPrefix?: string;
}

const SmartRecommendations: React.FC<SmartRecommendationsPropsInternal> = ({
  title,
  products,
  onProductClick,
  className = '',
  showReason = false,
  keyPrefix,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleProducts, setVisibleProducts] = useState(4);

  useEffect(() => {
    const updateVisibleProducts = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setVisibleProducts(1);
      } else if (width < 768) {
        setVisibleProducts(2);
      } else if (width < 1024) {
        setVisibleProducts(3);
      } else {
        setVisibleProducts(4);
      }
    };

    updateVisibleProducts();
    window.addEventListener('resize', updateVisibleProducts);
    return () => window.removeEventListener('resize', updateVisibleProducts);
  }, []);

  const canScrollLeft = currentIndex > 0;
  const canScrollRight = currentIndex < products.length - visibleProducts;

  const scroll = (direction: 'left' | 'right') => {
    if (direction === 'left' && canScrollLeft) {
      setCurrentIndex((prev) => prev - 1);
    } else if (direction === 'right' && canScrollRight) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  if (products.length === 0) return null;

  return (
    <div className={`smart-recommendations ${className}`}>
      <div className="recommendations-header">
        <h3 className="recommendations-title">{title}</h3>
        <div className="recommendations-controls">
          <button
            className={`scroll-btn ${!canScrollLeft ? 'disabled' : ''}`}
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label="Previous products"
          >
            ‹
          </button>
          <button
            className={`scroll-btn ${!canScrollRight ? 'disabled' : ''}`}
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label="Next products"
          >
            ›
          </button>
        </div>
      </div>

      <div className="recommendations-container">
        <motion.div
          className="recommendations-track"
          animate={{ x: `-${currentIndex * (100 / visibleProducts)}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {products.map((product, index) => (
            <PersonalizedProductCard
              key={keyPrefix ? `${keyPrefix}-${product.id}-${index}` : `${product.id}-${index}`}
              product={product as PersonalizedProduct}
              onProductClick={onProductClick}
              showReason={showReason}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

interface PersonalizedProductCardProps {
  product: PersonalizedProduct;
  onProductClick?: (product: Product) => void;
  showReason?: boolean;
}

const PersonalizedProductCard: React.FC<PersonalizedProductCardProps> = ({
  product,
  onProductClick,
  showReason,
}) => {
  const handleClick = useCallback(() => {
    onProductClick?.(product);
  }, [onProductClick, product]);

  return (
    <motion.div className="personalized-product-card" whileHover={{ y: -4, transition: { duration: 0.2 } }} onClick={handleClick}>
      <div className="product-image-wrapper">
        <img
          src={product.images[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&auto=format'}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        <div className="product-actions">
          <button className="action-btn wishlist-btn" aria-label="Add to wishlist">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 2C4.5 2 1.5 4.5 0 8c1.5 3.5 4.5 6 8 6s6.5-2.5 8-6c-1.5-3.5-4.5-6-8-6zm0 10c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm0-6c-1.1 0-2 0.9-2 2s0.9 2 2 2 2-0.9 2-2-0.9-2-2-2z"></path>
              </svg>
          </button>
          <button className="action-btn quick-view-btn" aria-label="Quick view">
            <svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor">
                  <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path>
                </svg>
          </button>
        </div>
        {product.recommendationScore > 0.8 && <div className="high-confidence-badge">Hot Pick</div>}
      </div>

      <div className="product-info">
        <h4 className="product-name">{product.name}</h4>
        <div className="product-price">₹{product.price.toLocaleString()}</div>

        {showReason && product.reason && (
          <div className="recommendation-reason">
            <span className="reason-icon">
              {product.reason.type === 'trending'
                ? '📈'
                : product.reason.type === 'similar_products'
                ? '🔗'
                : product.reason.type === 'frequently_bought'
                ? '🛒'
                : product.reason.type === 'brand_preference'
                ? '⭐'
                : product.reason.type === 'category_interest'
                ? '📱'
                : '💡'}
            </span>
            <span className="reason-text">{product.reason.explanation}</span>
            <div className="confidence-bar" style={{ width: `${product.reason.confidence * 100}%` }} />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PersonalizationEngine;
