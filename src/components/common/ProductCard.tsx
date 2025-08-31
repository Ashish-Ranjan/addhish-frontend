import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ProductCardProps, DEFAULT_PRODUCT_IMAGE } from '../../types';
import { CompactSocialProof } from './SocialProof';
import { useAnalytics, useComponentAnalytics } from '../../hooks/useAnalytics';
import './ProductCard.css';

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
        
        {/* Product Badges */}
        <div className="product-badges">
          {isOutOfStock && (
            <span className="badge badge-out-of-stock">Out of Stock</span>
          )}
          {!isOutOfStock && isLowStock && (
            <span className="badge badge-low-stock">Only {product.stock} left</span>
          )}
          {discountPercentage > 0 && !isOutOfStock && (
            <span className="badge badge-discount">{discountPercentage}% OFF</span>
          )}
          {product.tags?.includes('new') && (
            <span className="badge badge-new">New</span>
          )}
          {product.tags?.includes('hot') && (
            <span className="badge badge-hot">Hot</span>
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
          <span className="current-price">
            {formatPrice(product.price)}
          </span>
          {discountPercentage > 0 && (
            <>
              <span className="original-price">
                {formatPrice(product.price * 1.25)}
              </span>
              <span className="discount">
                {discountPercentage}% off
              </span>
            </>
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

        {/* Social Proof */}
        <div className="product-social-proof">
          <CompactSocialProof 
            productId={product.id}
            className="card-social-proof"
          />
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;