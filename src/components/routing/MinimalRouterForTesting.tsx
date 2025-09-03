import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { Homepage } from '../homepage/Homepage';
import ProductCatalog from '../products/ProductCatalog';
import { AuthLayout } from '../layouts/AuthLayout';
import LoginForTesting from '../auth/LoginForTesting';
import Register from '../auth/Register';
import SellerDashboard from '../sellers/SellerDashboard';
import SellerRegistrationForm from '../sellers/SellerRegistrationForm';
import SellerLandingPage from '../sellers/SellerLandingPage';
import SellerRegistrationSuccess from '../sellers/SellerRegistrationSuccess';

// Simple layout component  
const MinimalLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface-background">
      {/* Skip Navigation Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 
                   bg-primary-600 text-white px-4 py-2 rounded-lg z-50
                   focus:outline-none focus:ring-2 focus:ring-primary-300"
      >
        Skip to main content
      </a>

      {/* Main Content Area */}
      <main 
        id="main-content" 
        role="main" 
        className="min-h-screen"
        tabIndex={-1}
      >
        <Outlet />
      </main>
    </div>
  );
};

// Seller Layout Component (dedicated for seller dashboard)
const SellerLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Skip Navigation Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 
                   bg-primary-600 text-white px-4 py-2 rounded-lg z-50
                   focus:outline-none focus:ring-2 focus:ring-primary-300"
      >
        Skip to main content
      </a>

      {/* Main Content Area - Full screen for dashboard */}
      <main 
        id="main-content" 
        role="main" 
        className="h-screen"
        tabIndex={-1}
      >
        <Outlet />
      </main>
    </div>
  );
};

// Simple placeholder component
const ComingSoon: React.FC<{ title: string }> = ({ title }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-neutral-800 mb-4">{title}</h1>
      <p className="text-xl text-neutral-600 mb-8">This feature is coming soon!</p>
      <a 
        href="/" 
        className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
      >
        Return Home
      </a>
    </div>
  </div>
);

export const MinimalRouterForTesting: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Main app routes */}
        <Route path="/" element={<MinimalLayout />}>
          <Route index element={<Homepage />} />
          <Route path="products" element={<ProductCatalog />} />
          <Route path="products/:id" element={<ComingSoon title="Product Details" />} />
          <Route path="cart" element={<ComingSoon title="Shopping Cart" />} />
          <Route path="search" element={<ComingSoon title="Search Results" />} />
          <Route path="*" element={<ComingSoon title="Page Not Found" />} />
        </Route>

        {/* Seller Landing and Registration Routes */}
        <Route path="/sell" element={<MinimalLayout />}>
          <Route index element={<SellerLandingPage />} />
          <Route path="register" element={<SellerRegistrationForm />} />
          <Route path="success" element={<SellerRegistrationSuccess />} />
        </Route>

        {/* Seller Registration Routes - Multiple paths for flexibility */}
        <Route path="/seller/register" element={<AuthLayout />}>
          <Route index element={<SellerRegistrationForm />} />
        </Route>
        <Route path="/sellers" element={<AuthLayout />}>
          <Route index element={<SellerRegistrationForm />} />
        </Route>

        {/* Seller Dashboard Routes */}
        <Route path="/seller" element={<SellerLayout />}>
          <Route path="dashboard" element={<SellerDashboard />} />
          <Route path="dashboard/products" element={<SellerDashboard />} />
          <Route path="dashboard/orders" element={<SellerDashboard />} />
          <Route path="dashboard/analytics" element={<SellerDashboard />} />
          <Route path="dashboard/profile" element={<SellerDashboard />} />
          <Route path="dashboard/help" element={<SellerDashboard />} />
          <Route path="*" element={<SellerDashboard />} />
        </Route>

        {/* Auth routes with AuthLayout - Using Testing Components */}
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<LoginForTesting />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Legacy auth route redirects - Using Testing Components */}
        <Route path="/login" element={<AuthLayout />}>
          <Route index element={<LoginForTesting />} />
        </Route>
        <Route path="/register" element={<AuthLayout />}>
          <Route index element={<Register />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default MinimalRouterForTesting;