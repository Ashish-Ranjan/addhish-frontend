import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ProductCardProps, DEFAULT_PRODUCT_IMAGE } from '../../types';
import { CompactSocialProof } from './SocialProof';
import { useAnalytics, useComponentAnalytics } from '../../hooks/useAnalytics';
import './ProductCard.css';

// Trust indicators and conversion elements
interface TrustIndicator {
  type: 'security' | 'shipping' | 'returns' | 'warranty' | 'verified';
  text: string;
  icon: string;
}

interface UrgencyIndicator {
  type: 'limited_time' | 'low_stock' | 'trending' | 'flash_sale';
  text: string;
  color: 'red' | 'orange' | 'green';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onAddToWishlist,
  onQuickView,
  showActions = true,
  className = ''
}) => {
  const [imageError, setImageError] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  
  // Memoize metadata object to prevent infinite re-renders
  const analyticsMetadata = useMemo(() => ({
    productId: product.id,
    productName: product.name,
    productPrice: product.price,
  }), [product.id, product.name, product.price]);
  
  // Analytics hooks
  const { trackProductView, trackAddToCart, trackClick } = useAnalytics();
  const { trackInteraction } = useComponentAnalytics('ProductCard', analyticsMetadata);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Track analytics
    trackAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category_id,
      brand: product.attributes.brand as string || 'Unknown',
    });
    
    trackInteraction('add_to_cart', product.price);
    
    onAddToCart?.(product);
  };

  const handleAddToWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsWishlisted(!isWishlisted);
    
    // Track analytics
    trackClick('wishlist_button', 'product_card', {
      action: isWishlisted ? 'remove' : 'add',
      productId: product.id,
    });
    
    trackInteraction(isWishlisted ? 'remove_from_wishlist' : 'add_to_wishlist');
    
    onAddToWishlist?.(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Track analytics
    trackClick('quick_view_button', 'product_card', {
      productId: product.id,
    });
    
    trackInteraction('quick_view');
    
    onQuickView?.(product);
  };

  const handleProductClick = () => {
    // Track product view
    trackProductView({
      id: product.id,
      name: product.name,
      category: product.category_id,
      brand: product.attributes.brand as string || 'Unknown',
      price: product.price,
    });
    
    trackInteraction('product_click');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(price);
  };

  // Trust indicators based on product attributes
  const getTrustIndicators = (): TrustIndicator[] => {
    const indicators: TrustIndicator[] = [];
    
    // Add security badge for electronics
    if (product.category_id?.includes('electronics')) {
      indicators.push({ type: 'security', text: 'Secure Checkout', icon: '🔒' });
    }
    
    // Add shipping for all products
    indicators.push({ type: 'shipping', text: 'Free Delivery', icon: '🚚' });
    
    // Add returns guarantee
    indicators.push({ type: 'returns', text: '30-Day Returns', icon: '↩️' });
    
    // Add warranty for expensive items
    if (product.price > 10000) {
      indicators.push({ type: 'warranty', text: '1 Year Warranty', icon: '🛡️' });
    }
    
    return indicators.slice(0, 2); // Show max 2 indicators
  };

  // Urgency indicators for conversion optimization
  const getUrgencyIndicators = (): UrgencyIndicator[] => {
    const indicators: UrgencyIndicator[] = [];
    
    // Low stock urgency
    if (isLowStock) {
      indicators.push({
        type: 'low_stock',
        text: `Only ${product.stock} left!`,
        color: 'red'
      });
    }
    
    // Flash sale (mock data)
    if (discountPercentage > 20) {
      indicators.push({
        type: 'flash_sale',
        text: 'Flash Sale - Limited Time!',
        color: 'orange'
      });
    }
    
    // Trending (mock data based on views)
    if (product.price > 5000 && product.price < 15000) {
      indicators.push({
        type: 'trending',
        text: '🔥 Trending Now',
        color: 'green'
      });
    }
    
    return indicators.slice(0, 1); // Show max 1 urgency indicator
  };

  const calculateDiscountPercentage = () => {
    // Mock original price for demo - in real app, this would come from product data
    const originalPrice = product.price * 1.25;
    return Math.round(((originalPrice - product.price) / originalPrice) * 100);
  };

  const getProductImage = () => {
    if (imageError || !product.images || product.images.length === 0) {
      return DEFAULT_PRODUCT_IMAGE;
    }
    return product.images[0];
  };

  const getRatingStars = (rating: number = 4.5) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    if (hasHalfStar) {
      stars.push('☆');
    }
    while (stars.length < 5) {
      stars.push('☆');
    }
    return stars.join('');
  };

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const discountPercentage = calculateDiscountPercentage();
  const trustIndicators = getTrustIndicators();
  const urgencyIndicators = getUrgencyIndicators();
  
  // Calculate savings amount
  const savingsAmount = useMemo(() => {
    if (discountPercentage > 0) {
      const originalPrice = product.price * 1.25;
      return originalPrice - product.price;
    }
    return 0;
  }, [product.price, discountPercentage]);
  
  // Mock recent activity for social proof
  const recentActivity = useMemo(() => {
    const activities = [
      '12 people bought this in last hour',
      '89% customers recommend this',
      'Top rated in category',
      '45 people are viewing this now'
    ];
    return activities[Math.floor(Math.random() * activities.length)];
  }, []);

  return (
    <motion.article 
      className={`product-card ${isOutOfStock ? 'out-of-stock' : ''} ${className}`}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleProductClick}
    >
      <div className="product-image">
        {imageLoading && (
          <div className="image-skeleton loading-shimmer" aria-hidden="true"></div>
        )}
        <img 
          src={getProductImage()}
          alt={product.name}
          className={`product-img ${imageLoading ? 'loading' : ''}`}
          loading="lazy"
          onError={handleImageError}
          onLoad={handleImageLoad}
        />
        
        {/* Enhanced Product Badges with Conversion Optimization */}
        <div className="product-badges">
          {isOutOfStock && (
            <span className="badge badge-out-of-stock">Out of Stock</span>
          )}
          {urgencyIndicators.map((indicator, index) => (
            <motion.span 
              key={index}
              className={`badge badge-urgency badge-${indicator.color}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: 'spring', bounce: 0.4 }}
            >
              {indicator.text}
            </motion.span>
          ))}
          {discountPercentage > 0 && !isOutOfStock && (
            <motion.span 
              className="badge badge-discount"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
            >
              {discountPercentage}% OFF
              {savingsAmount > 1000 && (
                <span className="savings-amount">Save ₹{Math.round(savingsAmount)}</span>
              )}
            </motion.span>
          )}
          {product.tags?.includes('new') && (
            <span className="badge badge-new">New Arrival</span>
          )}
          {product.tags?.includes('hot') && (
            <motion.span 
              className="badge badge-trending"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🔥 Trending
            </motion.span>
          )}
        </div>

        {/* Quick Action Buttons */}
        {showActions && (
          <div className="product-quick-actions">
            <button 
              className="quick-action-btn quick-view"
              onClick={handleQuickView}
              aria-label={`Quick view ${product.name}`}
              title="Quick View"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 2C4.5 2 1.5 4.5 0 8c1.5 3.5 4.5 6 8 6s6.5-2.5 8-6c-1.5-3.5-4.5-6-8-6zm0 10c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm0-6c-1.1 0-2 0.9-2 2s0.9 2 2 2 2-0.9 2-2-0.9-2-2-2z"/>
              </svg>
            </button>
            
            <button 
              className={`quick-action-btn add-to-wishlist ${isWishlisted ? 'wishlisted' : ''}`}
              onClick={handleAddToWishlist}
              aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
              title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            >
              <svg width="16" height="16" viewBox="0 0 18 18" fill="currentColor">
                <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path>
              </svg>
            </button>
          </div>
        )}

        {/* Stock Overlay */}
        {isOutOfStock && (
          <div className="stock-overlay">
            <span className="stock-message">Currently Unavailable</span>
          </div>
        )}
      </div>

      <div className="product-content">
        <h3 className="product-title" title={product.name}>
          {product.name}
        </h3>
        
        <div className="product-rating">
          <span className="stars" aria-label="4.5 out of 5 stars">
            {getRatingStars(4.5)}
          </span>
          <span className="rating-count">(248)</span>
        </div>
        
        <div className="product-pricing">
          <div className="price-main">
            <span className="current-price">
              {formatPrice(product.price)}
            </span>
            {discountPercentage > 0 && (
              <div className="price-savings">
                <span className="original-price">
                  {formatPrice(product.price * 1.25)}
                </span>
                <span className="you-save">
                  You Save: ₹{Math.round(savingsAmount)}
                </span>
              </div>
            )}
          </div>
          {product.price > 2000 && (
            <div className="emi-info">
              <span className="emi-text">
                EMI from ₹{Math.round(product.price / 12)}/month
              </span>
            </div>
          )}
        </div>

        {/* Stock Status */}
        {!isOutOfStock && isLowStock && (
          <div className="stock-status">
            <span className="stock-indicator low-stock">
              ⚠️ Only {product.stock} left in stock
            </span>
          </div>
        )}

        {showActions && (
          <div className="product-actions">
            <button 
              className={`btn-primary btn-sm add-to-cart ${isOutOfStock ? 'disabled' : ''}`}
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              aria-label={`Add ${product.name} to cart`}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button 
              className={`btn-secondary btn-sm buy-now ${isOutOfStock ? 'disabled' : ''}`}
              disabled={isOutOfStock}
              aria-label={`Buy ${product.name} now`}
            >
              Buy Now
            </button>
          </div>
        )}

        {/* Enhanced Social Proof & Trust Indicators */}
        <div className="product-social-proof">
          <CompactSocialProof 
            productId={product.id}
            className="card-social-proof"
          />
          
          {/* Trust indicators */}
          <div className="trust-indicators">
            {trustIndicators.map((indicator, index) => (
              <div key={index} className="trust-indicator">
                <span className="trust-icon">{indicator.icon}</span>
                <span className="trust-text">{indicator.text}</span>
              </div>
            ))}
          </div>
          
          {/* Recent activity for social proof */}
          <motion.div 
            className="recent-activity"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span className="activity-icon">👥</span>
            <span className="activity-text">{recentActivity}</span>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;