import React from 'react';
import { SellerDashboardData } from '../../../graphql/seller';

interface OnboardingProgressProps {
  sellerData: SellerDashboardData;
}

interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  completed: boolean;
  required: boolean;
  action?: string;
  priority: 'high' | 'medium' | 'low';
}

// Progress Bar Component
const ProgressBar: React.FC<{ percentage: number; label: string }> = ({ percentage, label }) => (
  <div className="mb-6">
    <div className="flex justify-between items-center mb-2">
      <span className="text-sm font-semibold text-neutral-700">{label}</span>
      <span className="text-sm font-bold text-primary-600">{Math.round(percentage)}%</span>
    </div>
    <div className="w-full bg-neutral-200 rounded-full h-3">
      <div 
        className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-700 ease-out"
        style={{ width: `${percentage}%` }}
      >
        <div className="h-full w-full bg-white bg-opacity-20 rounded-full"></div>
      </div>
    </div>
  </div>
);

// Checklist Item Component
const ChecklistItemComponent: React.FC<{ 
  item: ChecklistItem; 
  onAction?: (actionId: string) => void 
}> = ({ item, onAction }) => {
  const priorityColors = {
    high: 'border-red-200 bg-red-50',
    medium: 'border-accent-200 bg-accent-50',
    low: 'border-neutral-200 bg-neutral-50'
  };

  const priorityIcons = {
    high: '🔥',
    medium: '⚡',
    low: '📝'
  };

  return (
    <div className={`p-4 rounded-lg border transition-all hover:shadow-md ${
      item.completed 
        ? 'bg-secondary-50 border-secondary-200' 
        : item.required 
          ? priorityColors[item.priority]
          : 'bg-neutral-50 border-neutral-200'
    }`}>
      <div className="flex items-start space-x-4">
        {/* Status Icon */}
        <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5 ${
          item.completed 
            ? 'bg-secondary-500 text-white' 
            : 'bg-neutral-200 text-neutral-400'
        }`}>
          {item.completed ? (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          ) : (
            <div className="w-3 h-3 bg-neutral-400 rounded-full"></div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h4 className={`font-semibold text-sm ${
              item.completed ? 'text-secondary-800' : 'text-neutral-800'
            }`}>
              {item.label}
            </h4>
            {!item.completed && item.required && (
              <span className="text-xs">{priorityIcons[item.priority]}</span>
            )}
            {item.required && !item.completed && (
              <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">
                Required
              </span>
            )}
          </div>
          
          <p className="text-xs text-neutral-600 mb-3">
            {item.description}
          </p>

          {/* Action Button */}
          {!item.completed && item.action && (
            <button
              onClick={() => onAction?.(item.id)}
              className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
                item.priority === 'high' 
                  ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                  : item.priority === 'medium'
                    ? 'bg-accent-100 text-accent-700 hover:bg-accent-200'
                    : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
              }`}
            >
              {item.action}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Success Message Component
const SuccessMessage: React.FC = () => (
  <div className="bg-gradient-to-r from-secondary-50 to-primary-50 border border-secondary-200 rounded-lg p-6">
    <div className="flex items-center space-x-3">
      <span className="text-3xl">🎉</span>
      <div>
        <h3 className="text-lg font-semibold text-secondary-800 mb-2">
          Congratulations! Setup Complete
        </h3>
        <p className="text-sm text-secondary-700 mb-4">
          Your seller account is fully set up and ready to start earning. You can now focus on growing your business!
        </p>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-secondary-600 text-white text-sm font-medium rounded-md hover:bg-secondary-700 transition-colors">
            🚀 Start Selling Now
          </button>
          <button className="px-4 py-2 bg-primary-100 text-primary-700 text-sm font-medium rounded-md hover:bg-primary-200 transition-colors">
            📊 View Analytics
          </button>
        </div>
      </div>
    </div>
  </div>
);

// Main Onboarding Progress Component
export const OnboardingProgress: React.FC<OnboardingProgressProps> = ({ sellerData }) => {
  const generateChecklistItems = (data: SellerDashboardData): ChecklistItem[] => [
    {
      id: 'profile',
      label: 'Complete Profile Information',
      description: 'Add business details, contact information, and profile photo',
      completed: data.profileCompletionPercentage >= 100,
      required: true,
      priority: 'high',
      action: data.profileCompletionPercentage < 100 ? 'Complete Profile' : undefined
    },
    {
      id: 'verification',
      label: 'Account Verification',
      description: 'Upload required documents and complete identity verification',
      completed: data.verificationStatus === 'verified',
      required: true,
      priority: 'high',
      action: data.verificationStatus !== 'verified' ? 
        (data.verificationStatus === 'pending' ? 'Check Status' : 'Start Verification') : undefined
    },
    {
      id: 'first-product',
      label: 'List Your First Product',
      description: 'Add your first product with photos, description, and pricing',
      completed: data.totalProducts > 0,
      required: true,
      priority: 'medium',
      action: data.totalProducts === 0 ? 'Add Product' : undefined
    },
    {
      id: 'payment-setup',
      label: 'Payment & Tax Setup',
      description: 'Configure payment methods and tax information for payouts',
      completed: false, // This would come from actual payment setup data
      required: true,
      priority: 'medium',
      action: 'Setup Payments'
    },
    {
      id: 'shipping-setup',
      label: 'Shipping Configuration',
      description: 'Set up shipping options and delivery preferences',
      completed: false, // This would come from actual shipping data
      required: false,
      priority: 'low',
      action: 'Configure Shipping'
    },
    {
      id: 'store-customization',
      label: 'Customize Your Store',
      description: 'Add store banner, description, and branding elements',
      completed: false, // This would come from actual store customization data
      required: false,
      priority: 'low',
      action: 'Customize Store'
    }
  ];

  const checklistItems = generateChecklistItems(sellerData);
  const completedItems = checklistItems.filter(item => item.completed);
  const requiredItems = checklistItems.filter(item => item.required);
  const completedRequiredItems = requiredItems.filter(item => item.completed);
  
  const overallProgress = (completedItems.length / checklistItems.length) * 100;
  const requiredProgress = (completedRequiredItems.length / requiredItems.length) * 100;
  
  const isSetupComplete = requiredProgress === 100;

  const handleAction = (actionId: string) => {
    console.log('Handling action:', actionId);
    // This would route to the appropriate section or trigger the action
    switch (actionId) {
      case 'profile':
        // Navigate to profile section
        break;
      case 'verification':
        // Navigate to verification section
        break;
      case 'first-product':
        // Navigate to add product
        break;
      default:
        console.log('Unknown action:', actionId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-neutral-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-neutral-900">
            Getting Started
          </h2>
          <div className="text-right">
            <span className="text-sm font-medium text-neutral-600">
              {completedItems.length} of {checklistItems.length} completed
            </span>
          </div>
        </div>

        {/* Progress Bars */}
        <ProgressBar 
          percentage={requiredProgress} 
          label="Required Setup Progress" 
        />
        
        {requiredProgress === 100 && (
          <ProgressBar 
            percentage={overallProgress} 
            label="Complete Setup Progress" 
          />
        )}

        {/* Success Message */}
        {isSetupComplete && <SuccessMessage />}
      </div>

      {/* Checklist Items */}
      <div className="space-y-3">
        {/* Required Items First */}
        <div>
          <h3 className="text-sm font-semibold text-neutral-700 mb-3 flex items-center">
            <span className="text-red-500 mr-2">*</span>
            Required Steps
          </h3>
          <div className="space-y-3">
            {requiredItems.map(item => (
              <ChecklistItemComponent
                key={item.id}
                item={item}
                onAction={handleAction}
              />
            ))}
          </div>
        </div>

        {/* Optional Items */}
        <div>
          <h3 className="text-sm font-semibold text-neutral-700 mb-3 mt-6">
            Optional Enhancements
          </h3>
          <div className="space-y-3">
            {checklistItems.filter(item => !item.required).map(item => (
              <ChecklistItemComponent
                key={item.id}
                item={item}
                onAction={handleAction}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Motivation Section for New Sellers */}
      {requiredProgress < 100 && (
        <div className="bg-gradient-to-r from-primary-50 to-accent-50 border border-primary-200 rounded-lg p-6">
          <div className="flex items-center space-x-4">
            <span className="text-3xl">🎯</span>
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                You're {Math.round(requiredProgress)}% ready to start selling!
              </h3>
              <p className="text-sm text-neutral-600 mb-3">
                Complete the remaining {requiredItems.length - completedRequiredItems.length} required steps 
                to unlock your full selling potential.
              </p>
              <div className="text-xs text-neutral-500">
                💡 Tip: Sellers who complete their setup earn 3x more in their first month
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OnboardingProgress;