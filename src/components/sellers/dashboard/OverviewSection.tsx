import React from 'react';

interface SellerDashboardData {
  id: string;
  displayName: string;
  sellerType: 'business' | 'individual';
  verificationStatus: 'pending' | 'verified' | 'rejected';
  profileCompletionPercentage: number;
  totalProducts: number;
  totalSales: number;
  totalOrders: number;
  rating: number | null;
  createdAt: string;
  profilePhoto?: string;
  businessName?: string;
  email: string;
}

interface OverviewSectionProps {
  sellerData: SellerDashboardData;
}

// Verification Status Component
const VerificationStatusCard: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const statusConfig = {
    pending: {
      color: 'accent',
      icon: '⏳',
      title: 'Verification Pending',
      message: 'We\'re reviewing your documents. This usually takes 1-2 business days.',
      action: 'Check Status'
    },
    verified: {
      color: 'secondary',
      icon: '✅',
      title: 'Account Verified',
      message: 'Your seller account is fully verified and ready to sell!',
      action: 'View Certificate'
    },
    rejected: {
      color: 'red',
      icon: '❌',
      title: 'Verification Required',
      message: 'Please update your documents and resubmit for verification.',
      action: 'Resubmit Documents'
    }
  };

  const status = statusConfig[sellerData.verificationStatus];
  const colorClass = status.color === 'red' ? 'red' : status.color;

  return (
    <div className={`bg-${colorClass}-50 border border-${colorClass}-200 rounded-lg p-4`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <span className="text-2xl">{status.icon}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-semibold text-${colorClass}-900`}>{status.title}</h3>
          <p className={`text-sm text-${colorClass}-700 mt-1`}>{status.message}</p>
          <button className={`mt-3 px-4 py-2 text-sm font-medium text-${colorClass}-700 bg-${colorClass}-100 border border-${colorClass}-300 rounded-md hover:bg-${colorClass}-200 transition-colors`}>
            {status.action}
          </button>
        </div>
      </div>
    </div>
  );
};

// Onboarding Progress Component
const OnboardingProgress: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const checklistItems = [
    { 
      id: 'profile', 
      label: 'Complete Profile', 
      completed: sellerData.profileCompletionPercentage >= 100,
      description: 'Add business details and contact information'
    },
    { 
      id: 'verification', 
      label: 'Account Verification', 
      completed: sellerData.verificationStatus === 'verified',
      description: 'Upload and verify required documents'
    },
    { 
      id: 'first-product', 
      label: 'Add First Product', 
      completed: sellerData.totalProducts > 0,
      description: 'List your first product to start selling'
    },
    { 
      id: 'payment-setup', 
      label: 'Payment Setup', 
      completed: false, // This would come from actual data
      description: 'Configure payment methods and tax information'
    }
  ];

  const completedItems = checklistItems.filter(item => item.completed).length;
  const progressPercentage = (completedItems / checklistItems.length) * 100;

  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">Getting Started</h3>
        <span className="text-sm font-medium text-neutral-600">
          {completedItems} of {checklistItems.length} completed
        </span>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-neutral-200 rounded-full h-2 mb-6">
        <div 
          className="bg-primary-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      {/* Checklist */}
      <div className="space-y-4">
        {checklistItems.map((item) => (
          <div key={item.id} className="flex items-start space-x-3">
            <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
              item.completed 
                ? 'bg-secondary-600 text-white' 
                : 'bg-neutral-200 text-neutral-400'
            }`}>
              {item.completed ? (
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                <div className="w-2 h-2 bg-neutral-400 rounded-full"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${
                item.completed ? 'text-secondary-700' : 'text-neutral-900'
              }`}>
                {item.label}
              </p>
              <p className="text-xs text-neutral-500 mt-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {progressPercentage < 100 && (
        <div className="mt-6 p-4 bg-primary-50 rounded-lg">
          <p className="text-sm text-primary-700">
            Complete your setup to start receiving orders and build customer trust!
          </p>
        </div>
      )}
    </div>
  );
};

// Metrics Cards Component
const MetricsCards: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const metrics = [
    {
      title: 'Products Listed',
      value: sellerData.totalProducts.toString(),
      subtext: sellerData.totalProducts === 0 ? 'Add your first product' : 'Active listings',
      icon: '📦',
      color: 'primary',
      cta: sellerData.totalProducts === 0 ? 'Add Product' : 'Manage Products',
      trend: null
    },
    {
      title: 'Total Sales',
      value: `$${sellerData.totalSales.toLocaleString()}`,
      subtext: sellerData.totalSales === 0 ? 'Start selling today' : 'Lifetime earnings',
      icon: '💰',
      color: 'secondary',
      cta: 'View Analytics',
      trend: sellerData.totalSales > 0 ? '+12% this month' : null
    },
    {
      title: 'Orders',
      value: sellerData.totalOrders.toString(),
      subtext: sellerData.totalOrders === 0 ? 'Awaiting first order' : 'Total orders',
      icon: '📋',
      color: 'accent',
      cta: 'View Orders',
      trend: sellerData.totalOrders > 0 ? '3 pending' : null
    },
    {
      title: 'Seller Rating',
      value: sellerData.rating ? sellerData.rating.toFixed(1) : 'New',
      subtext: sellerData.rating ? 'Average rating' : 'Build your reputation',
      icon: '⭐',
      color: 'neutral',
      cta: 'Get Reviews',
      trend: sellerData.rating ? 'Based on 24 reviews' : null
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <div key={index} className={`bg-${metric.color}-50 border border-${metric.color}-200 rounded-lg p-6 transition-transform hover:scale-105`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">{metric.icon}</span>
            {metric.trend && (
              <span className="text-xs text-neutral-500">{metric.trend}</span>
            )}
          </div>
          
          <div className="mb-4">
            <h3 className={`text-lg font-semibold text-${metric.color}-700`}>{metric.title}</h3>
            <p className={`text-3xl font-bold text-${metric.color}-900`}>{metric.value}</p>
            <p className="text-sm text-neutral-600 mt-1">{metric.subtext}</p>
          </div>
          
          <button className={`w-full px-4 py-2 text-sm font-medium text-${metric.color}-700 bg-${metric.color}-100 border border-${metric.color}-300 rounded-md hover:bg-${metric.color}-200 transition-colors`}>
            {metric.cta}
          </button>
        </div>
      ))}
    </div>
  );
};

// Quick Actions Component
const QuickActions: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const actions = [
    {
      title: '🚀 Add Your First Product',
      description: 'Start earning by listing your first item',
      color: 'primary',
      prominent: sellerData.totalProducts === 0,
      disabled: false
    },
    {
      title: '📊 View Performance',
      description: 'Check your sales and analytics',
      color: 'secondary',
      prominent: false,
      disabled: sellerData.totalSales === 0
    },
    {
      title: '⚙️ Complete Profile',
      description: 'Finish setting up your seller profile',
      color: 'accent',
      prominent: sellerData.profileCompletionPercentage < 100,
      disabled: false
    },
    {
      title: '💬 Contact Support',
      description: 'Get help from our seller support team',
      color: 'neutral',
      prominent: false,
      disabled: false
    }
  ];

  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            disabled={action.disabled}
            className={`p-4 rounded-lg text-left transition-all hover:scale-105 ${
              action.prominent 
                ? `bg-${action.color}-600 text-white hover:bg-${action.color}-700` 
                : `bg-${action.color}-50 text-${action.color}-700 border border-${action.color}-200 hover:bg-${action.color}-100`
            } ${
              action.disabled ? 'opacity-50 cursor-not-allowed hover:scale-100' : ''
            }`}
          >
            <h4 className="font-semibold mb-2">{action.title}</h4>
            <p className={`text-sm ${
              action.prominent ? 'text-white opacity-90' : 'text-neutral-600'
            }`}>
              {action.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

// Persona-Specific Tips Component
const PersonaTips: React.FC<{ sellerData: SellerDashboardData }> = ({ sellerData }) => {
  const tips = sellerData.sellerType === 'business' 
    ? {
        title: 'Business Growth Tips',
        icon: '📈',
        tips: [
          'Set up bulk product uploads to list inventory faster',
          'Enable B2B features for wholesale customers',
          'Configure automated tax calculations',
          'Use analytics to optimize your product categories'
        ]
      }
    : {
        title: 'Individual Seller Tips',
        icon: '🌟',
        tips: [
          'Share your store on social media to increase visibility',
          'Create compelling product descriptions with stories',
          'Use high-quality photos to attract buyers',
          'Engage with customers to build lasting relationships'
        ]
      };

  return (
    <div className="bg-gradient-to-br from-primary-50 to-secondary-50 border border-primary-200 rounded-lg p-6">
      <div className="flex items-center mb-4">
        <span className="text-2xl mr-3">{tips.icon}</span>
        <h3 className="text-lg font-semibold text-neutral-900">{tips.title}</h3>
      </div>
      <ul className="space-y-3">
        {tips.tips.map((tip, index) => (
          <li key={index} className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span className="text-sm text-neutral-700">{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Main Overview Component
export const OverviewSection: React.FC<OverviewSectionProps> = ({ sellerData }) => {
  const daysSinceJoined = Math.floor(
    (new Date().getTime() - new Date(sellerData.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-2">
          Welcome to your seller dashboard, {sellerData.displayName}! 
        </h2>
        <p className="text-primary-100">
          You joined {daysSinceJoined} {daysSinceJoined === 1 ? 'day' : 'days'} ago as a{' '}
          {sellerData.sellerType === 'business' ? 'business' : 'individual'} seller.
          {sellerData.totalProducts === 0 && ' Ready to list your first product?'}
        </p>
      </div>

      {/* Verification Status (if not verified) */}
      {sellerData.verificationStatus !== 'verified' && (
        <VerificationStatusCard sellerData={sellerData} />
      )}

      {/* Metrics Cards */}
      <MetricsCards sellerData={sellerData} />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Onboarding Progress */}
        <OnboardingProgress sellerData={sellerData} />
        
        {/* Quick Actions */}
        <QuickActions sellerData={sellerData} />
      </div>

      {/* Persona-Specific Tips */}
      <PersonaTips sellerData={sellerData} />

      {/* Success Message for New Sellers */}
      {sellerData.totalProducts === 0 && (
        <div className="bg-white border-l-4 border-accent-500 p-6 rounded-lg">
          <div className="flex items-center">
            <span className="text-2xl mr-4">🎯</span>
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Ready to start your selling journey?
              </h3>
              <p className="text-neutral-600 mb-4">
                Thousands of sellers like you earn an average of $2,400 per month. 
                Your success story starts with listing your first product!
              </p>
              <button className="px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-colors">
                🚀 List Your First Product Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OverviewSection;