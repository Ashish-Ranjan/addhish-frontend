import React from 'react';
import { HeroStats } from '../../types';
import './HeroSection.css';

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  stats?: HeroStats;
  onStartShopping?: () => void;
  onExploreCategories?: () => void;
  onStartSelling?: () => void;
  heroImage?: string;
  className?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title = "Discover Amazing Products",
  subtitle = "at Unbeatable Prices",
  description = "Shop from millions of products across categories with fast delivery and secure payments. Your one-stop destination for everything you need.",
  stats = {
    products: "10M+",
    customers: "500K+",
    sellers: "50K+"
  },
  onStartShopping,
  onExploreCategories,
  onStartSelling,
  heroImage = "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=500&fit=crop&auto=format",
  className = ""
}) => {
  const handleStartShopping = () => {
    onStartShopping?.();
    // Default behavior: scroll to products section or navigate
    const productsSection = document.getElementById('trending-products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreCategories = () => {
    onExploreCategories?.();
    // Default behavior: scroll to categories section or navigate
    const categoriesSection = document.getElementById('featured-categories');
    if (categoriesSection) {
      categoriesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartSelling = () => {
    onStartSelling?.();
    // Default behavior: navigate to seller registration
    window.location.href = '/seller/register';
  };

  return (
    <section className={`hero-section ${className}`} aria-label="Homepage hero section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            {title}
            <span className="hero-accent">{subtitle}</span>
          </h1>
          
          <p className="hero-description">
            {description}
          </p>
          
          <div className="hero-actions">
            <button 
              className="btn-primary btn-lg"
              onClick={handleStartShopping}
              aria-label="Start shopping now"
            >
              Start Shopping
            </button>
            <button 
              className="btn-secondary btn-lg"
              onClick={handleExploreCategories}
              aria-label="Explore product categories"
            >
              Explore Categories
            </button>
            <button 
              className="btn-accent btn-lg"
              onClick={handleStartSelling}
              aria-label="Start selling on our platform"
              style={{
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                color: 'white',
                border: 'none',
                boxShadow: '0 4px 12px rgba(249, 115, 22, 0.25)',
                marginTop: '0.5rem'
              }}
            >
              🚀 Start Selling
            </button>
          </div>
          
          <div className="hero-stats" role="group" aria-label="Platform statistics">
            <div className="stat">
              <span className="stat-number" aria-label={`${stats.products} products available`}>
                {stats.products}
              </span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat">
              <span className="stat-number" aria-label={`${stats.customers} happy customers`}>
                {stats.customers}
              </span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat">
              <span className="stat-number" aria-label={`${stats.sellers} trusted sellers`}>
                {stats.sellers}
              </span>
              <span className="stat-label">Trusted Sellers</span>
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <img 
            src={heroImage} 
            alt="Happy customers shopping online with various products displayed"
            className="hero-image"
            loading="eager"
            width="600"
            height="500"
            onError={(e) => {
              // Fallback to another image if the primary fails
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=500&fit=crop&auto=format";
            }}
          />
          
          {/* Decorative floating elements */}
          <div className="floating-elements" aria-hidden="true">
            <div className="floating-card floating-card-1">
              <div className="card-icon">🛍️</div>
              <div className="card-text">Free Delivery</div>
            </div>
            <div className="floating-card floating-card-2">
              <div className="card-icon">⭐</div>
              <div className="card-text">Top Rated</div>
            </div>
            <div className="floating-card floating-card-3">
              <div className="card-icon">🔒</div>
              <div className="card-text">Secure Pay</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="hero-background-decoration" aria-hidden="true">
        <div className="decoration-circle decoration-circle-1"></div>
        <div className="decoration-circle decoration-circle-2"></div>
        <div className="decoration-circle decoration-circle-3"></div>
      </div>
    </section>
  );
};

export default HeroSection;