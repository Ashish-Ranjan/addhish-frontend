import React, { Suspense } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate 
} from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { motion, AnimatePresence } from 'framer-motion';

// Protected Route Component
import ProtectedRoute from './ProtectedRoute';

// Layout Components
import MainLayout from '../layouts/MainLayout';

// Loading Components
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorFallback from '../common/ErrorFallback';

// Types
import { UserRole } from '../../generated/graphql';

// Lazy-loaded Page Components
const Homepage = React.lazy(() => import('../homepage/Homepage'));

// Product Components
const ProductCatalog = React.lazy(() => import('../products/ProductCatalog'));
const ProductDetails = React.lazy(() => import('../products/ProductDetails'));
const SearchResults = React.lazy(() => import('../products/SearchResults'));

// Cart Components
const ShoppingCart = React.lazy(() => import('../cart/ShoppingCart'));
const Checkout = React.lazy(() => import('../cart/Checkout'));

// User Components
const UserProfile = React.lazy(() => import('../user/UserProfile'));
const Wishlist = React.lazy(() => import('../user/Wishlist'));
const OrderHistory = React.lazy(() => import('../user/OrderHistory'));
const OrderDetails = React.lazy(() => import('../user/OrderDetails'));

// Auth Components
const AuthLayout = React.lazy(() => import('../layouts/AuthLayout'));
const Login = React.lazy(() => import('../auth/Login'));
const Register = React.lazy(() => import('../auth/Register'));
const ForgotPassword = React.lazy(() => import('../auth/ForgotPassword'));
const ResetPassword = React.lazy(() => import('../auth/ResetPassword'));
const EmailVerification = React.lazy(() => import('../auth/EmailVerification'));

// Static Pages
const About = React.lazy(() => import('../static/About'));
const Contact = React.lazy(() => import('../static/Contact'));
const PrivacyPolicy = React.lazy(() => import('../static/PrivacyPolicy'));
const TermsOfService = React.lazy(() => import('../static/TermsOfService'));
const FAQ = React.lazy(() => import('../static/FAQ'));

// Admin Components
const AdminLayout = React.lazy(() => import('../admin/AdminLayout'));
const AdminDashboard = React.lazy(() => import('../admin/AdminDashboard'));
const AdminProducts = React.lazy(() => import('../admin/AdminProducts'));
const AdminOrders = React.lazy(() => import('../admin/AdminOrders'));
const AdminUsers = React.lazy(() => import('../admin/AdminUsers'));
const AdminAnalytics = React.lazy(() => import('../admin/AdminAnalytics'));

// Seller Components
const SellerDashboard = React.lazy(() => import('../sellers/SellerDashboard'));
const SellerProducts = React.lazy(() => import('../sellers/SellerProducts'));
const SellerOrders = React.lazy(() => import('../sellers/SellerOrders'));
const SellerAnalytics = React.lazy(() => import('../sellers/SellerAnalytics'));
const SellerLandingPage = React.lazy(() => import('../sellers/SellerLandingPage'));
const SellerRegistrationForm = React.lazy(() => import('../sellers/SellerRegistrationForm'));
const SellerRegistrationSuccess = React.lazy(() => import('../sellers/SellerRegistrationSuccess'));

// Error Components
const NotFound = React.lazy(() => import('../errors/NotFound'));
const Unauthorized = React.lazy(() => import('../errors/Unauthorized'));

// Page transition variants
const pageVariants = {
  initial: { opacity: 0, x: 20 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -20 }
};

const pageTransition = {
  type: 'tween' as const,
  ease: 'anticipate' as const,
  duration: 0.3
};

// Wrapper component for page transitions
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial="initial"
    animate="in"
    exit="out"
    variants={pageVariants}
    transition={pageTransition}
  >
    {children}
  </motion.div>
);

// Suspense wrapper with loading spinner
const SuspenseWrapper: React.FC<{ children: React.ReactNode; fallback?: React.ReactNode }> = ({ 
  children, 
  fallback = <LoadingSpinner size="large" text="Loading..." fullScreen /> 
}) => (
  <Suspense fallback={fallback}>
    {children}
  </Suspense>
);

export const AppRouter: React.FC = () => {
  return (
    <Router>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <AnimatePresence mode="wait">
          <Routes>
            {/* Public Routes with Main Layout */}
            <Route path="/" element={<MainLayout />}>
              <Route 
                index 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <Homepage />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              
              {/* Product Routes */}
              <Route 
                path="products" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <ProductCatalog />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="products/:id" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <ProductDetails />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="categories/:slug" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <ProductCatalog />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              
              {/* Search */}
              <Route 
                path="search" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <SearchResults />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              
              {/* Cart and Checkout */}
              <Route 
                path="cart" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <ShoppingCart />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              
              {/* Protected Routes */}
              <Route 
                path="checkout" 
                element={
                  <ProtectedRoute>
                    <SuspenseWrapper>
                      <PageWrapper>
                        <Checkout />
                      </PageWrapper>
                    </SuspenseWrapper>
                  </ProtectedRoute>
                } 
              />
              
              {/* User Profile Routes */}
              <Route 
                path="profile" 
                element={
                  <ProtectedRoute>
                    <SuspenseWrapper>
                      <PageWrapper>
                        <UserProfile />
                      </PageWrapper>
                    </SuspenseWrapper>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="wishlist" 
                element={
                  <ProtectedRoute>
                    <SuspenseWrapper>
                      <PageWrapper>
                        <Wishlist />
                      </PageWrapper>
                    </SuspenseWrapper>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="orders" 
                element={
                  <ProtectedRoute>
                    <SuspenseWrapper>
                      <PageWrapper>
                        <OrderHistory />
                      </PageWrapper>
                    </SuspenseWrapper>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="orders/:id" 
                element={
                  <ProtectedRoute>
                    <SuspenseWrapper>
                      <PageWrapper>
                        <OrderDetails />
                      </PageWrapper>
                    </SuspenseWrapper>
                  </ProtectedRoute>
                } 
              />
              
              {/* Static Pages */}
              <Route 
                path="about" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <About />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="contact" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <Contact />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="privacy" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <PrivacyPolicy />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="terms" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <TermsOfService />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="faq" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <FAQ />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              
              {/* Seller Registration Routes */}
              <Route 
                path="sell" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <SellerLandingPage />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="sell/register" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <SellerRegistrationForm />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="sell/register/success" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <SellerRegistrationSuccess />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
            </Route>

            {/* Auth Routes with Auth Layout */}
            <Route path="/auth" element={<AuthLayout />}>
              <Route 
                path="login" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <Login />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="register" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <Register />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="forgot-password" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <ForgotPassword />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="reset-password" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <ResetPassword />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="verify-email" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <EmailVerification />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
            </Route>

            {/* Admin Routes */}
            <Route 
              path="/admin/*" 
              element={
                <ProtectedRoute requireRoles={[UserRole.ADMIN]}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route 
                index 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <AdminDashboard />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="products" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <AdminProducts />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="orders" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <AdminOrders />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="users" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <AdminUsers />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="analytics" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <AdminAnalytics />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
            </Route>

            {/* Seller Routes */}
            <Route 
              path="/seller/*" 
              element={
                <ProtectedRoute requireRoles={[UserRole.SELLER, UserRole.ADMIN]}>
                  <SellerDashboard />
                </ProtectedRoute>
              }
            >
              <Route 
                index 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <SellerDashboard />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="products" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <SellerProducts />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="orders" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <SellerOrders />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
              <Route 
                path="analytics" 
                element={
                  <SuspenseWrapper>
                    <PageWrapper>
                      <SellerAnalytics />
                    </PageWrapper>
                  </SuspenseWrapper>
                } 
              />
            </Route>

            {/* Legacy route redirects */}
            <Route path="/login" element={<Navigate to="/auth/login" replace />} />
            <Route path="/register" element={<Navigate to="/auth/register" replace />} />

            {/* Error Pages */}
            <Route 
              path="/unauthorized" 
              element={
                <SuspenseWrapper>
                  <PageWrapper>
                    <Unauthorized />
                  </PageWrapper>
                </SuspenseWrapper>
              } 
            />
            
            {/* 404 Not Found */}
            <Route 
              path="*" 
              element={
                <SuspenseWrapper>
                  <PageWrapper>
                    <NotFound />
                  </PageWrapper>
                </SuspenseWrapper>
              } 
            />
          </Routes>
        </AnimatePresence>
      </ErrorBoundary>
    </Router>
  );
};

export default AppRouter;