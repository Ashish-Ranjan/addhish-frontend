import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { Homepage } from '../homepage/Homepage';
import ProductCatalog from '../products/ProductCatalog';
import { AuthLayout } from '../layouts/AuthLayout';
import Login from '../auth/Login';
import Register from '../auth/Register';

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

export const MinimalRouter: React.FC = () => {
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

        {/* Auth routes with AuthLayout */}
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Legacy auth route redirects */}
        <Route path="/login" element={<AuthLayout />}>
          <Route index element={<Login />} />
        </Route>
        <Route path="/register" element={<AuthLayout />}>
          <Route index element={<Register />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default MinimalRouter;