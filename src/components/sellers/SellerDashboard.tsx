import React, { useState, useEffect } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
// Note: GraphQL integration will be added when backend is available
import { OverviewSection } from './dashboard/OverviewSection';
import { ProductsSection } from './dashboard/ProductsSection';
import { DashboardOverview } from './dashboard/DashboardOverview';
import { OnboardingProgress } from './dashboard/OnboardingProgress';
import { ProfileSection } from './dashboard/ProfileSection';
import { SellerDashboardData } from '../../graphql/seller';

// Types imported from GraphQL file

interface SellerDashboardProps {
  sellerId?: string;
}

// Navigation items
const navigationItems = [
  { id: 'overview', label: 'Overview', icon: 'dashboard', path: '/seller/dashboard' },
  { id: 'products', label: 'Products', icon: 'inventory', path: '/seller/dashboard/products' },
  { id: 'orders', label: 'Orders', icon: 'orders', path: '/seller/dashboard/orders' },
  { id: 'analytics', label: 'Analytics', icon: 'analytics', path: '/seller/dashboard/analytics' },
  { id: 'profile', label: 'Profile', icon: 'person', path: '/seller/dashboard/profile' },
  { id: 'help', label: 'Help', icon: 'help', path: '/seller/dashboard/help' }
];

// Sidebar Navigation Component
const Sidebar: React.FC<{ activeSection: string; onSectionChange: (section: string) => void; isMobile: boolean; isOpen: boolean; onClose: () => void }> = ({ 
  activeSection, 
  onSectionChange, 
  isMobile, 
  isOpen, 
  onClose 
}) => {
  const sidebarClasses = `
    seller-dashboard-sidebar
    ${isMobile ? 'fixed inset-y-0 left-0 z-50' : 'relative'}
    ${isMobile && !isOpen ? '-translate-x-full' : 'translate-x-0'}
    ${isOpen ? 'active' : ''}
    w-64 bg-white border-r border-neutral-200 transition-transform duration-300 ease-in-out
    flex flex-col h-full
  `;

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && isOpen && (
        <div 
          className={`mobile-sidebar-backdrop fixed inset-0 bg-neutral-900 bg-opacity-50 z-40 ${isOpen ? 'active' : ''}`}
          onClick={onClose}
          role="presentation"
        />
      )}
      
      <aside className={sidebarClasses}>
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Seller Dashboard</h2>
          {isMobile && (
            <button
              onClick={onClose}
              className="p-2 text-neutral-500 hover:text-neutral-700"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSectionChange(item.id);
                  if (isMobile) onClose();
                }}
                className={`
                  w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors
                  ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                      : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900'
                  }
                `}
              >
                <span className="mr-3">{getIcon(item.icon)}</span>
                {item.label}
              </button>
            );
          })}
        </nav>
        
        {/* Support Section */}
        <div className="p-4 border-t border-neutral-200">
          <div className="bg-primary-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-primary-900 mb-2">Need Help?</h3>
            <p className="text-xs text-primary-700 mb-3">Contact our seller support team</p>
            <button className="w-full px-3 py-2 text-xs font-medium text-primary-700 border border-primary-200 rounded-md hover:bg-primary-100 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

// Header Component
const Header: React.FC<{ sellerData: SellerDashboardData | null; onMobileMenuToggle: () => void }> = ({ sellerData, onMobileMenuToggle }) => {
  return (
    <header className="bg-white border-b border-neutral-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Mobile menu button */}
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 text-neutral-500 hover:text-neutral-700"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        </button>
        
        {/* Seller info */}
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <h1 className="text-xl font-semibold text-neutral-900">
              {sellerData ? `Welcome back, ${sellerData.displayName}` : 'Loading...'}
            </h1>
            {sellerData && (
              <p className="text-sm text-neutral-500">
                {sellerData.sellerType === 'business' ? 'Business Seller' : 'Individual Seller'} • 
                <span className={`${
                  sellerData.verificationStatus === 'verified' ? 'text-secondary-600' :
                  sellerData.verificationStatus === 'pending' ? 'text-accent-600' :
                  'text-red-600'
                }`}>
                  {sellerData.verificationStatus === 'verified' ? 'Verified' :
                   sellerData.verificationStatus === 'pending' ? 'Verification Pending' :
                   'Verification Required'}
                </span>
              </p>
            )}
          </div>
          
          {/* Profile avatar */}
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            {sellerData?.profilePhoto ? (
              <img 
                src={sellerData.profilePhoto} 
                alt={sellerData.displayName}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <span className="text-sm font-medium text-primary-700">
                {sellerData?.displayName?.charAt(0).toUpperCase() || 'S'}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

// Icon helper function
const getIcon = (iconName: string) => {
  const icons: { [key: string]: React.ReactElement } = {
    dashboard: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
      </svg>
    ),
    inventory: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
      </svg>
    ),
    orders: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2L3 7v11a1 1 0 001 1h12a1 1 0 001-1V7l-7-5zM8 15a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
      </svg>
    ),
    analytics: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
        <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
      </svg>
    ),
    person: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
      </svg>
    ),
    help: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
      </svg>
    )
  };
  
  return icons[iconName] || icons.dashboard;
};

// Main Dashboard Component
const SellerDashboard: React.FC<SellerDashboardProps> = ({ sellerId }) => {
  const [activeSection, setActiveSection] = useState('overview');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    handleResize(); // Set initial value
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Mock data for development - will be replaced with GraphQL when backend is ready
  const mockSellerData: SellerDashboardData = {
    id: sellerId || 'temp-seller-id',
    displayName: 'John Business Owner',
    email: 'john@electronics.com',
    sellerType: 'business',
    verificationStatus: 'pending',
    profileCompletionPercentage: 75,
    totalProducts: 0,
    totalSales: 0,
    totalOrders: 0,
    rating: null,
    createdAt: new Date().toISOString(),
    businessName: 'John\'s Electronics Store'
  };

  const sellerData = mockSellerData;

  return (
    <>
      <Helmet>
        <title>Seller Dashboard - E-Commerce Platform</title>
        <meta name="description" content="Manage your seller account, products, and orders" />
      </Helmet>
      
      <div className="flex h-screen bg-neutral-50">
        {/* Sidebar */}
        <Sidebar 
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          isMobile={isMobile}
          isOpen={isMobileSidebarOpen}
          onClose={() => setIsMobileSidebarOpen(false)}
        />
        
        {/* Main Content */}
        <div className="seller-dashboard-content flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <Header 
            sellerData={sellerData}
            onMobileMenuToggle={() => setIsMobileSidebarOpen(true)}
          />
          
          {/* Main Content Area */}
          <main className="main-content flex-1 overflow-y-auto p-6 scroll-smooth">
            {renderDashboardContent(activeSection, sellerData)}
          </main>
        </div>
      </div>
    </>
  );
};

// Content renderer function
const renderDashboardContent = (section: string, sellerData: SellerDashboardData) => {
  switch (section) {
    case 'overview':
      return <DashboardOverview sellerData={sellerData} loading={false} />;
    case 'products':
      return <ProductsSection sellerData={sellerData} />;
    case 'orders':
      return <OrdersSection />;
    case 'analytics':
      return <AnalyticsSection />;
    case 'profile':
      return <ProfileSection sellerData={sellerData} />;
    case 'help':
      return <HelpSection />;
    default:
      return <DashboardOverview sellerData={sellerData} loading={false} />;
  }
};

// Placeholder sections for future development

const OrdersSection: React.FC = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-200">
    <h2 className="text-2xl font-bold text-neutral-900 mb-4">Orders</h2>
    <p className="text-neutral-600">Order management coming in Week 3</p>
  </div>
);

const AnalyticsSection: React.FC = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-200">
    <h2 className="text-2xl font-bold text-neutral-900 mb-4">Analytics</h2>
    <p className="text-neutral-600">Analytics and reporting features coming soon</p>
  </div>
);


const HelpSection: React.FC = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-200">
    <h2 className="text-2xl font-bold text-neutral-900 mb-4">Help & Support</h2>
    <p className="text-neutral-600">Support documentation and contact options</p>
  </div>
);

export default SellerDashboard;