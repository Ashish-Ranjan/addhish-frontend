import React, { Suspense } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route
} from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';

// Layout Components
import MainLayout from '../layouts/MainLayout';

// Loading Components
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorFallback from '../common/ErrorFallback';

// Page Components
import { Homepage } from '../homepage/Homepage';
import SellerRegistrationForm from '../sellers/SellerRegistrationForm';

// Simple placeholder component for development
const ComingSoon: React.FC<{ title: string }> = ({ title }) => (
  <div className="min-h-96 flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-3xl font-bold text-neutral-800 mb-4">{title}</h1>
      <p className="text-neutral-600">This page is coming soon!</p>
    </div>
  </div>
);

// Suspense wrapper with loading spinner
const SuspenseWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense fallback={<LoadingSpinner size="large" text="Loading..." fullScreen />}>
    {children}
  </Suspense>
);

export const SimpleRouter: React.FC = () => {
  return (
    <Router>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Routes>
          {/* Main Layout Routes */}
          <Route path="/" element={<MainLayout />}>
            <Route 
              index 
              element={
                <SuspenseWrapper>
                  <Homepage />
                </SuspenseWrapper>
              } 
            />
            
            {/* Product Routes - Coming Soon */}
            <Route 
              path="products" 
              element={<ComingSoon title="Product Catalog" />}
            />
            <Route 
              path="products/:id" 
              element={<ComingSoon title="Product Details" />}
            />
            
            {/* Cart */}
            <Route 
              path="cart" 
              element={<ComingSoon title="Shopping Cart" />}
            />
            
            {/* Search */}
            <Route 
              path="search" 
              element={<ComingSoon title="Search Results" />}
            />
            
            {/* Auth */}
            <Route 
              path="login" 
              element={<ComingSoon title="Login" />}
            />
            <Route 
              path="register" 
              element={<ComingSoon title="Register" />}
            />
            
            {/* Seller Routes */}
            <Route 
              path="seller/register" 
              element={
                <SuspenseWrapper>
                  <SellerRegistrationForm 
                    onSuccess={(data) => {
                      console.log('Seller registration successful:', data);
                      // TODO: Navigate to seller dashboard
                    }}
                    onCancel={() => {
                      // TODO: Navigate back to homepage
                      window.location.href = '/';
                    }}
                  />
                </SuspenseWrapper>
              }
            />
            <Route 
              path="seller/register/success" 
              element={<ComingSoon title="Registration Success" />}
            />
            <Route 
              path="seller/dashboard" 
              element={<ComingSoon title="Seller Dashboard" />}
            />
            
            {/* 404 Not Found */}
            <Route 
              path="*" 
              element={<ComingSoon title="Page Not Found" />}
            />
          </Route>
        </Routes>
      </ErrorBoundary>
    </Router>
  );
};

export default SimpleRouter;