import React from 'react';
import { motion } from 'framer-motion';
import { 
  BuildingOffice2Icon, 
  UserIcon,
  ChartBarIcon,
  SparklesIcon,
  CheckIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon
} from '@heroicons/react/24/outline';

interface SellerTypeSelectionProps {
  value?: 'BUSINESS' | 'INDIVIDUAL';
  onChange: (type: 'BUSINESS' | 'INDIVIDUAL') => void;
  error?: string;
}

const SellerTypeSelection: React.FC<SellerTypeSelectionProps> = ({
  value,
  onChange,
  error
}) => {
  const sellerTypes = [
    {
      type: 'BUSINESS' as const,
      title: 'Business Seller',
      subtitle: 'For established businesses',
      persona: 'Perfect for Growth-Focused Gary',
      icon: BuildingOffice2Icon,
      gradient: 'from-blue-500 to-indigo-600',
      features: [
        'Bulk inventory management',
        'Advanced analytics dashboard',
        'Tax reporting tools',
        'Business account features',
        'Volume pricing support',
        'Priority seller support'
      ],
      benefits: [
        'Professional seller badge',
        'Higher selling limits',
        'B2B marketplace access',
        'Custom branding options'
      ],
      stats: {
        averageRevenue: '$15,000/month',
        timeToProfit: '2-3 weeks',
        successRate: '89%'
      },
      description: 'Ideal for businesses with established products, inventory management needs, and growth-focused selling strategies.'
    },
    {
      type: 'INDIVIDUAL' as const,
      title: 'Individual Seller',
      subtitle: 'For personal selling',
      persona: 'Perfect for Side-Hustle Sarah',
      icon: UserIcon,
      gradient: 'from-purple-500 to-pink-600',
      features: [
        'Easy mobile listing',
        'Social media integration',
        'Simple inventory tracking',
        'Personal brand building',
        'Quick photo uploads',
        'Community support'
      ],
      benefits: [
        'Fast onboarding process',
        'Mobile-first experience',
        'Social selling tools',
        'Personal success coaching'
      ],
      stats: {
        averageRevenue: '$2,500/month',
        timeToProfit: '1-2 weeks',
        successRate: '76%'
      },
      description: 'Perfect for individuals starting a side hustle, selling personal items, or building a personal brand.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">
          Choose Your Selling Journey
        </h3>
        <p className="text-slate-600">
          Select the option that best describes how you plan to sell
        </p>
      </div>

      {/* Seller Type Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sellerTypes.map((sellerType) => {
          const Icon = sellerType.icon;
          const isSelected = value === sellerType.type;
          
          return (
            <motion.div
              key={sellerType.type}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                relative cursor-pointer rounded-2xl border-2 transition-all duration-300 overflow-hidden
                ${isSelected 
                  ? 'border-blue-500 shadow-2xl shadow-blue-500/20' 
                  : 'border-slate-200 hover:border-slate-300 hover:shadow-lg'
                }
              `}
              onClick={() => onChange(sellerType.type)}
            >
              {/* Selected Indicator */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center z-10"
                >
                  <CheckIcon className="w-5 h-5 text-white" />
                </motion.div>
              )}

              {/* Gradient Header */}
              <div className={`bg-gradient-to-r ${sellerType.gradient} p-6 text-white`}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{sellerType.title}</h3>
                    <p className="text-white/90 text-sm">{sellerType.subtitle}</p>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <SparklesIcon className="w-4 h-4" />
                    <span className="font-medium">{sellerType.persona}</span>
                  </div>
                  <p className="text-white/80 text-xs">{sellerType.description}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 bg-white">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-slate-50 rounded-lg">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <CurrencyDollarIcon className="w-4 h-4 text-green-500 mr-1" />
                      <div className="text-sm font-bold text-slate-900">
                        {sellerType.stats.averageRevenue}
                      </div>
                    </div>
                    <div className="text-xs text-slate-500">Avg. Revenue</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <ChartBarIcon className="w-4 h-4 text-blue-500 mr-1" />
                      <div className="text-sm font-bold text-slate-900">
                        {sellerType.stats.timeToProfit}
                      </div>
                    </div>
                    <div className="text-xs text-slate-500">Time to Profit</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <GlobeAltIcon className="w-4 h-4 text-purple-500 mr-1" />
                      <div className="text-sm font-bold text-slate-900">
                        {sellerType.stats.successRate}
                      </div>
                    </div>
                    <div className="text-xs text-slate-500">Success Rate</div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <CheckIcon className="w-4 h-4 text-green-500" />
                    Key Features
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {sellerType.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckIcon className="w-3 h-3 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <SparklesIcon className="w-4 h-4 text-purple-500" />
                    Benefits
                  </h4>
                  <div className="space-y-2">
                    {sellerType.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                        <span className="text-slate-600">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobile Optimization Badge */}
                {sellerType.type === 'INDIVIDUAL' && (
                  <div className="mt-4 flex items-center gap-2 p-2 bg-pink-50 rounded-lg">
                    <DevicePhoneMobileIcon className="w-4 h-4 text-pink-500" />
                    <span className="text-sm text-pink-700 font-medium">Mobile Optimized</span>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  type="button"
                  className={`
                    w-full py-3 px-4 rounded-lg font-semibold text-center transition-all duration-200
                    ${isSelected
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }
                  `}
                >
                  {isSelected ? 'Selected' : 'Choose This Option'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Error Display */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center p-3 bg-red-50 border border-red-200 rounded-lg"
        >
          <p className="text-red-600 text-sm font-medium">{error}</p>
        </motion.div>
      )}

      {/* Comparison Table */}
      <div className="mt-8 bg-slate-50 rounded-xl p-6">
        <h4 className="font-semibold text-slate-900 mb-4 text-center">Quick Comparison</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 text-slate-600 font-medium">Feature</th>
                <th className="text-center py-2 text-blue-600 font-semibold">Business</th>
                <th className="text-center py-2 text-purple-600 font-semibold">Individual</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200">
                <td className="py-2">Setup time</td>
                <td className="text-center py-2">5-10 minutes</td>
                <td className="text-center py-2">2-5 minutes</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2">Listing limits</td>
                <td className="text-center py-2">Unlimited</td>
                <td className="text-center py-2">500/month</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="py-2">Transaction fees</td>
                <td className="text-center py-2">2.5%</td>
                <td className="text-center py-2">3.5%</td>
              </tr>
              <tr>
                <td className="py-2">Mobile app priority</td>
                <td className="text-center py-2">High</td>
                <td className="text-center py-2">Ultra High</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Help Section */}
      <div className="text-center">
        <p className="text-sm text-slate-500 mb-2">Not sure which option is right for you?</p>
        <div className="flex items-center justify-center gap-4">
          <button className="text-blue-600 hover:underline text-sm font-medium">
            Take Our Quiz
          </button>
          <span className="text-slate-300">|</span>
          <button className="text-blue-600 hover:underline text-sm font-medium">
            Chat with Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellerTypeSelection;