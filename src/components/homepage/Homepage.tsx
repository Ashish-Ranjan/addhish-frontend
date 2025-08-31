import React, { useState, useCallback } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { Header } from '../common/Header';
import { HeroSection } from './HeroSection';
import { CategoryGrid } from './CategoryGrid';
import { ProductShowcase } from './ProductShowcase';
import { TrustSection } from './TrustSection';
import { Footer } from '../common/Footer';
import { SocialProof } from '../common/SocialProof';
import { PersonalizationEngine } from '../common/PersonalizationEngine';
import { TouchNavigation, FloatingActionButton } from '../common/TouchNavigation';
import { 
  Category, 
  Product, 
  ProductEventHandler, 
  CategoryEventHandler, 
  SearchEventHandler,
  HeroStats,
  User,
  Cart 
} from '../../types';
import { SecurityUtils } from '../../utils/security';
import './Homepage.css';

interface HomepageProps {
  // Data props
  categories?: Category[];
  trendingProducts?: Product[];
  heroStats?: HeroStats;
  
  // Loading states
  categoriesLoading?: boolean;
  productsLoading?: boolean;
  
  // Event handlers
  onSearch?: SearchEventHandler;
  onCategoryClick?: CategoryEventHandler;
  onProductClick?: ProductEventHandler;
  onAddToCart?: ProductEventHandler;
  onAddToWishlist?: ProductEventHandler;
  onQuickView?: ProductEventHandler;
  
  // User data
  user?: User;
  cart?: Cart;
  
  className?: string;
}

export const Homepage: React.FC<HomepageProps> = ({
  categories,
  trendingProducts,
  heroStats,
  categoriesLoading = false,
  productsLoading = false,
  onSearch,
  onCategoryClick,
  onProductClick,
  onAddToCart,
  onAddToWishlist,
  onQuickView,
  user,
  cart,
  className = ""
}) => {
  const [isLoading, setIsLoading] = useState(false);

  // SEO and Meta data
  const pageTitle = "Addhish - Your Ultimate Shopping Destination";
  const pageDescription = "Discover amazing products at unbeatable prices. Shop from millions of items across electronics, fashion, books, and more with fast delivery and secure payments.";
  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';

  // Event handlers
  const handleSearch = useCallback((query: string) => {
    setIsLoading(true);
    onSearch?.(query);
    // In a real app, this would trigger a search API call
    setTimeout(() => setIsLoading(false), 500);
  }, [onSearch]);

  const handleCategoryClick = useCallback((category: Category) => {
    onCategoryClick?.(category);
    // Default behavior: navigate to category page
    if (!onCategoryClick) {
      window.location.href = `/categories/${category.slug}`;
    }
  }, [onCategoryClick]);

  const handleProductClick = useCallback((product: Product) => {
    onProductClick?.(product);
    // Default behavior: navigate to product page
    if (!onProductClick) {
      window.location.href = `/products/${product.id}`;
    }
  }, [onProductClick]);

  const handleAddToCart = useCallback((product: Product) => {
    onAddToCart?.(product);
    // Show success notification (in real app, this would be handled by a toast system)
    // Note: Product added to cart successfully
  }, [onAddToCart]);

  const handleAddToWishlist = useCallback((product: Product) => {
    onAddToWishlist?.(product);
    // Show success notification
    // Note: Product added to wishlist successfully
  }, [onAddToWishlist]);

  const handleQuickView = useCallback((product: Product) => {
    onQuickView?.(product);
    // Open quick view modal
    // Note: Quick view modal would open here
  }, [onQuickView]);

  const handleStartShopping = useCallback(() => {
    // Scroll to trending products section
    const productsSection = document.getElementById('trending-products');
    if (productsSection) {
      productsSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  const handleExploreCategories = useCallback(() => {
    // Scroll to categories section
    const categoriesSection = document.getElementById('featured-categories');
    if (categoriesSection) {
      categoriesSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  const handleViewAllTrending = useCallback(() => {
    // Navigate to trending products page
    window.location.href = '/products?sort=trending';
  }, []);

  const handleViewAllCategories = useCallback(() => {
    // Navigate to categories page
    window.location.href = '/categories';
  }, []);

  const handleCartClick = useCallback(() => {
    // Navigate to cart page
    window.location.href = '/cart';
  }, []);

  const handleAccountClick = useCallback(() => {
    if (user) {
      // Navigate to account page
      window.location.href = '/account';
    } else {
      // Navigate to login page
      window.location.href = '/login';
    }
  }, [user]);

  // Structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": pageTitle,
    "description": pageDescription,
    "url": pageUrl,
    "mainEntity": {
      "@type": "WebSite",
      "name": "Addhish",
      "url": pageUrl,
      "potentialAction": {
        "@type": "SearchAction",
        "target": `${pageUrl}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": "Addhish",
      "url": pageUrl,
      "logo": {
        "@type": "ImageObject",
        "url": `${pageUrl}/favicon.svg`,
        "width": 1024,
        "height": 1024
      }
    }
  };

  return (
    <div className={`homepage ${className}`}>
      {/* SEO Meta Tags */}
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="online shopping, ecommerce, electronics, fashion, books, deals, fast delivery" />
        <meta name="author" content="Addhish" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${pageUrl}/images/og-homepage.jpg`} />
        <meta property="og:site_name" content="Addhish" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@addhish" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={`${pageUrl}/images/twitter-homepage.jpg`} />
        
        {/* Mobile optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#3b82f6" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Structured data */}
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: SecurityUtils.safeJsonStringify(structuredData)
          }}
        />
        
        {/* Canonical URL */}
        <link rel="canonical" href={pageUrl} />
      </Helmet>

      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Header */}
      <Header
        user={user}
        cart={cart}
        onSearch={handleSearch}
        onCartClick={handleCartClick}
        onAccountClick={handleAccountClick}
      />

      {/* Main Content */}
      <main id="main-content" role="main">
        {/* Hero Section */}
        <HeroSection
          stats={heroStats}
          onStartShopping={handleStartShopping}
          onExploreCategories={handleExploreCategories}
        />

        {/* Featured Categories */}
        <CategoryGrid
          categories={categories}
          loading={categoriesLoading}
          onCategoryClick={handleCategoryClick}
          onViewAllClick={handleViewAllCategories}
        />

        {/* Trending Products */}
        <ProductShowcase
          products={trendingProducts}
          loading={productsLoading}
          onProductClick={handleProductClick}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
          onQuickView={handleQuickView}
          onViewAllClick={handleViewAllTrending}
        />

        {/* Personalization Engine */}
        <PersonalizationEngine
          context="homepage"
          maxRecommendations={8}
        />

        {/* Trust Section */}
        <TrustSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Social Proof Indicators */}
      <SocialProof
        position="bottom-right"
        showViewers={true}
        showRecentPurchases={true}
        showStockLevels={true}
        showCountdown={false}
      />

      {/* Mobile Touch Navigation */}
      <TouchNavigation
        currentRoute="/home"
        onNavigate={(route) => {
          window.location.href = route;
        }}
      />

      {/* Floating Action Button for Quick Actions */}
      <FloatingActionButton
        icon="💬"
        label="Chat Support"
        onClick={() => {
          // Note: Chat support would open here
          // In real app, this would open chat widget
        }}
        position="bottom-left"
        size="medium"
        variant="primary"
      />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="loading-overlay" aria-live="polite" aria-label="Loading">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <span className="loading-text">Loading...</span>
          </div>
        </div>
      )}

      {/* Back to Top Button */}
      <BackToTopButton />
    </div>
  );
};

// Back to Top Button Component
const BackToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      className="back-to-top"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path fillRule="evenodd" d="M8 12a.5.5 0 0 0 .5-.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 .5.5z"/>
      </svg>
    </button>
  );
};

export default Homepage;