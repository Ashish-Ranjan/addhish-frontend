import React from 'react';
import { SellerDashboardData } from '../../../graphql/seller';

interface DashboardOverviewProps {
  sellerData: SellerDashboardData;
  loading?: boolean;
}

// Welcome Banner Component
const WelcomeBanner: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const daysSinceJoined = Math.floor(
    (new Date().getTime() - new Date(sellerData.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  );

  const getMotivationalMessage = () => {
    if (sellerData.totalProducts === 0) {
      return "Ready to start your selling journey? List your first product and begin earning!";
    }
    if (sellerData.totalSales === 0) {
      return "Great job listing products! Your first sale is just around the corner.";
    }
    return `Amazing! You've made $${sellerData.totalSales.toLocaleString()} in sales. Keep growing!`;
  };

  return (
    <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">
            Welcome back, {sellerData.displayName}! 🎉
          </h1>
          <p className="text-primary-100 text-lg mb-3">
            You joined {daysSinceJoined} {daysSinceJoined === 1 ? 'day' : 'days'} ago as a{' '}
            {sellerData.sellerType === 'business' ? 'business' : 'individual'} seller.
          </p>
          <p className="text-white font-medium">
            {getMotivationalMessage()}
          </p>
        </div>
        
        {/* Profile Avatar */}
        <div className="flex-shrink-0 ml-6">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            {sellerData.profilePhoto ? (
              <img 
                src={sellerData.profilePhoto} 
                alt={sellerData.displayName}
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <span className="text-2xl font-bold text-white">
                {sellerData.displayName?.charAt(0).toUpperCase() || 'S'}
              </span>
            )}
          </div>
        </div>
      </div>
      
      {/* CTA Button for new sellers */}
      {sellerData.totalProducts === 0 && (
        <div className="mt-4">
          <button className="bg-white text-primary-600 font-semibold px-6 py-3 rounded-lg hover:bg-primary-50 transition-colors shadow-lg">
            🚀 List Your First Product Now
          </button>
        </div>
      )}
    </div>
  );
};

// Key Metrics Cards
const MetricsGrid: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const metrics = [
    {
      title: 'Products Listed',
      value: sellerData.totalProducts.toString(),
      subtext: sellerData.totalProducts === 0 ? 'Add your first product' : 'Active listings',
      icon: '📦',
      color: 'primary',
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-600',
      borderColor: 'border-primary-200',
      trend: sellerData.totalProducts > 0 ? `${sellerData.totalProducts} active` : null
    },
    {
      title: 'Total Sales',
      value: `$${sellerData.totalSales.toLocaleString()}`,
      subtext: sellerData.totalSales === 0 ? 'Start selling today' : 'Lifetime earnings',
      icon: '💰',
      color: 'secondary',
      bgColor: 'bg-secondary-50',
      textColor: 'text-secondary-600',
      borderColor: 'border-secondary-200',
      trend: sellerData.totalSales > 0 ? '+12% this month' : null
    },
    {
      title: 'Total Orders',
      value: sellerData.totalOrders.toString(),
      subtext: sellerData.totalOrders === 0 ? 'Awaiting first order' : 'Orders fulfilled',
      icon: '📋',
      color: 'accent',
      bgColor: 'bg-accent-50',
      textColor: 'text-accent-600',
      borderColor: 'border-accent-200',
      trend: sellerData.totalOrders > 0 ? '3 pending' : null
    },
    {
      title: 'Seller Rating',
      value: sellerData.rating ? `${sellerData.rating.toFixed(1)} ⭐` : 'New',
      subtext: sellerData.rating ? 'Average rating' : 'Build your reputation',
      icon: '⭐',
      color: 'neutral',
      bgColor: 'bg-neutral-50',
      textColor: 'text-neutral-600',
      borderColor: 'border-neutral-200',
      trend: sellerData.rating ? 'Based on 24 reviews' : null
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics.map((metric, index) => (
        <div 
          key={index} 
          className={`${metric.bgColor} ${metric.borderColor} border rounded-lg p-6 transition-transform hover:scale-105 hover:shadow-md`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">{metric.icon}</span>
            {metric.trend && (
              <span className="text-xs font-medium text-neutral-500 bg-white px-2 py-1 rounded">
                {metric.trend}
              </span>
            )}
          </div>
          
          <div className="mb-4">
            <h3 className={`text-sm font-semibold ${metric.textColor} mb-1`}>
              {metric.title}
            </h3>
            <p className="text-2xl font-bold text-neutral-900 mb-1">
              {metric.value}
            </p>
            <p className="text-sm text-neutral-600">
              {metric.subtext}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

// Verification Status Component
const VerificationAlert: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  if (sellerData.verificationStatus === 'verified') {
    return null; // Don't show if already verified
  }

  const statusConfig = {
    pending: {
      icon: '⏳',
      title: 'Account Verification Pending',
      message: 'We\'re reviewing your documents. This usually takes 1-2 business days.',
      bgColor: 'bg-accent-50',
      borderColor: 'border-accent-200',
      textColor: 'text-accent-800',
      buttonColor: 'bg-accent-100 text-accent-700 border-accent-300 hover:bg-accent-200'
    },
    rejected: {
      icon: '❌',
      title: 'Verification Required',
      message: 'Please update your documents and resubmit for verification to start selling.',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-800',
      buttonColor: 'bg-red-100 text-red-700 border-red-300 hover:bg-red-200'
    }
  };

  const config = statusConfig[sellerData.verificationStatus as keyof typeof statusConfig];

  return (
    <div className={`${config.bgColor} ${config.borderColor} border rounded-lg p-6 mb-6`}>
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <span className="text-3xl">{config.icon}</span>
        </div>
        <div className="flex-1">
          <h3 className={`text-lg font-semibold ${config.textColor} mb-2`}>
            {config.title}
          </h3>
          <p className={`text-sm ${config.textColor} mb-4`}>
            {config.message}
          </p>
          <button className={`px-4 py-2 text-sm font-medium border rounded-md transition-colors ${config.buttonColor}`}>
            {sellerData.verificationStatus === 'pending' ? 'Check Status' : 'Resubmit Documents'}
          </button>
        </div>
      </div>
    </div>
  );
};

// Quick Actions Section
const QuickActionsSection: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const primaryActions = [
    {
      id: 'add-product',
      title: 'Add Your First Product',
      description: 'List your first item and start earning today',
      icon: '🚀',
      priority: 'high',
      visible: sellerData.totalProducts === 0,
      disabled: sellerData.verificationStatus === 'rejected'
    },
    {
      id: 'manage-products',
      title: 'Manage Products',
      description: 'Update listings, inventory, and pricing',
      icon: '📦',
      priority: 'medium',
      visible: sellerData.totalProducts > 0,
      disabled: false
    }
  ];

  const secondaryActions = [
    {
      id: 'view-analytics',
      title: 'View Performance',
      description: 'Check sales analytics and insights',
      icon: '📊',
      disabled: sellerData.totalSales === 0
    },
    {
      id: 'complete-profile',
      title: 'Complete Profile',
      description: 'Finish your seller setup',
      icon: '⚙️',
      disabled: sellerData.profileCompletionPercentage >= 100
    },
    {
      id: 'contact-support',
      title: 'Get Support',
      description: 'Contact our seller support team',
      icon: '💬',
      disabled: false
    }
  ];

  const visiblePrimaryActions = primaryActions.filter(action => action.visible);

  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6">
      <h2 className="text-xl font-semibold text-neutral-900 mb-6">Quick Actions</h2>
      
      {/* Primary Actions */}
      {visiblePrimaryActions.length > 0 && (
        <div className="mb-6">
          {visiblePrimaryActions.map(action => (
            <button
              key={action.id}
              disabled={action.disabled}
              className={`w-full p-6 rounded-lg text-left transition-all hover:scale-105 mb-4 ${
                action.priority === 'high' 
                  ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-lg hover:from-accent-600 hover:to-accent-700' 
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              } ${
                action.disabled ? 'opacity-50 cursor-not-allowed hover:scale-100' : ''
              }`}
            >
              <div className="flex items-center space-x-4">
                <span className="text-3xl">{action.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold mb-1">{action.title}</h3>
                  <p className="text-sm opacity-90">{action.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
      
      {/* Secondary Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {secondaryActions.map(action => (
          <button
            key={action.id}
            disabled={action.disabled}
            className={`p-4 border border-neutral-200 rounded-lg text-left transition-all hover:scale-105 hover:shadow-md ${
              action.disabled 
                ? 'opacity-50 cursor-not-allowed hover:scale-100 bg-neutral-50' 
                : 'bg-white hover:border-primary-300'
            }`}
          >
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-xl">{action.icon}</span>
              <h4 className="font-semibold text-neutral-900">{action.title}</h4>
            </div>
            <p className="text-sm text-neutral-600">{action.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

// Main Dashboard Overview Component
export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ 
  sellerData, 
  loading = false 
}) => {
  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="bg-neutral-200 h-32 rounded-lg mb-6"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-neutral-200 h-32 rounded-lg"></div>
          ))}
        </div>
        <div className="bg-neutral-200 h-64 rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <WelcomeBanner sellerData={sellerData} />
      
      {/* Verification Alert */}
      <VerificationAlert sellerData={sellerData} />
      
      {/* Key Metrics */}
      <MetricsGrid sellerData={sellerData} />
      
      {/* Quick Actions */}
      <QuickActionsSection sellerData={sellerData} />
    </div>
  );
};

export default DashboardOverview;