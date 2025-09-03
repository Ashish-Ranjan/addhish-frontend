import React from 'react';
import { Outlet } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { useAppSelector } from '../../store';

// Components
import { EnterpriseHeader } from '../common/EnterpriseHeader';
import { Footer } from '../common/Footer';
import { SocialProof } from '../common/SocialProof';
import { TouchNavigation } from '../common/TouchNavigation';
import BackToTop from '../common/BackToTop';

// Types
import type { User, Cart } from '../../types';

export const MainLayout: React.FC = () => {
  const user = useAppSelector(state => state.user.currentUser);
  const cart = useAppSelector(state => state.cart);
  const cartItemsCount = useAppSelector(state => 
    state.cart.items.reduce((count, item) => count + item.quantity, 0)
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface-background">
      {/* Global Meta Tags */}
      <Helmet>
        <html lang="en" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* PWA Meta Tags */}
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        
        {/* DNS Prefetch for performance */}
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
      </Helmet>

      {/* Skip Navigation Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 
                   bg-primary-600 text-white px-4 py-2 rounded-lg z-50
                   focus:outline-none focus:ring-2 focus:ring-primary-300"
      >
        Skip to main content
      </a>

      {/* Header */}
      <EnterpriseHeader
        user={user as User}
        cartItemsCount={cartItemsCount}
        onSearch={(query: string) => {
          // Navigate to search results page
          window.location.href = `/search?q=${encodeURIComponent(query)}`;
        }}
      />

      {/* Main Content Area */}
      <main 
        id="main-content" 
        role="main" 
        className="flex-1 min-h-0"
        tabIndex={-1}
      >
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Navigation */}
      <TouchNavigation 
        currentRoute={window.location.pathname}
        cartItemsCount={cartItemsCount}
      />

      {/* Social Proof Indicators */}
      <SocialProof
        position="bottom-right"
        showViewers={true}
        showRecentPurchases={true}
        showStockLevels={true}
        showCountdown={false}
      />

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  );
};

export default MainLayout;