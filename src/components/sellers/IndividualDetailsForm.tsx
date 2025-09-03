import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { motion } from 'framer-motion';
import { 
  UserIcon,
  HashtagIcon,
  HeartIcon,
  CameraIcon,
  SparklesIcon,
  CreditCardIcon,
  InformationCircleIcon,
  DevicePhoneMobileIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { SellerRegistrationData } from './SellerRegistrationForm';

interface IndividualDetailsFormProps {
  data: Partial<SellerRegistrationData>;
  onChange: (updates: Partial<SellerRegistrationData>) => void;
  errors: FieldErrors<SellerRegistrationData>;
  register: UseFormRegister<SellerRegistrationData>;
}

const IndividualDetailsForm: React.FC<IndividualDetailsFormProps> = ({
  data,
  onChange,
  errors,
  register
}) => {
  const socialPlatforms = [
    { key: 'instagram', label: 'Instagram', placeholder: '@yourusername', icon: '📷' },
    { key: 'tiktok', label: 'TikTok', placeholder: '@yourusername', icon: '🎵' },
    { key: 'youtube', label: 'YouTube', placeholder: 'Channel name', icon: '📺' },
    { key: 'facebook', label: 'Facebook', placeholder: 'Page name', icon: '👥' },
  ];

  const popularCategories = [
    { id: 'fashion', label: 'Fashion & Style', emoji: '👗', color: 'pink' },
    { id: 'beauty', label: 'Beauty & Cosmetics', emoji: '💄', color: 'purple' },
    { id: 'home', label: 'Home & Lifestyle', emoji: '🏠', color: 'blue' },
    { id: 'fitness', label: 'Fitness & Wellness', emoji: '🏋️', color: 'green' },
    { id: 'tech', label: 'Tech & Gadgets', emoji: '📱', color: 'indigo' },
    { id: 'art', label: 'Art & Crafts', emoji: '🎨', color: 'yellow' },
    { id: 'books', label: 'Books & Media', emoji: '📚', color: 'slate' },
    { id: 'food', label: 'Food & Cooking', emoji: '🍳', color: 'orange' },
  ];

  const interests = [
    'Photography', 'Travel', 'Cooking', 'Gaming', 'Music', 'Movies',
    'Fitness', 'Reading', 'Art', 'Technology', 'Fashion', 'Beauty',
    'Sports', 'Nature', 'DIY Projects', 'Social Media', 'Content Creation'
  ];

  const handleSocialMediaChange = (platform: string, value: string) => {
    onChange({
      socialMediaHandles: {
        ...data.socialMediaHandles,
        [platform]: value
      }
    });
  };

  const handleCategoryToggle = (categoryId: string) => {
    const currentCategories = data.sellingCategories || [];
    const updatedCategories = currentCategories.includes(categoryId)
      ? currentCategories.filter(id => id !== categoryId)
      : [...currentCategories, categoryId];
    
    onChange({ sellingCategories: updatedCategories });
  };

  const handleInterestToggle = (interest: string) => {
    const currentInterests = data.personalInterests || [];
    const updatedInterests = currentInterests.includes(interest)
      ? currentInterests.filter(i => i !== interest)
      : [...currentInterests, interest];
    
    onChange({ personalInterests: updatedInterests });
  };

  const handleBankAccountChange = (field: string, value: string) => {
    onChange({
      bankAccount: {
        ...data.bankAccount,
        [field]: value
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-3">
          <div className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full">
            <UserIcon className="w-8 h-8 text-purple-600" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">Personal Details</h3>
        <p className="text-slate-600">
          Tell us about yourself to create your personal brand
        </p>
      </div>

      {/* Personal Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <UserIcon className="w-5 h-5 text-purple-500" />
          <h4 className="font-semibold text-slate-900">About You</h4>
          <div className="ml-auto">
            <div className="flex items-center gap-2 text-xs text-purple-600">
              <DevicePhoneMobileIcon className="w-4 h-4" />
              Mobile Optimized
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              First Name *
            </label>
            <input
              {...register('firstName')}
              type="text"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Sarah"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Last Name *
            </label>
            <input
              {...register('lastName')}
              type="text"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Johnson"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Date of Birth *
            </label>
            <input
              {...register('dateOfBirth')}
              type="date"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
            />
            <p className="mt-1 text-xs text-slate-500">
              Must be 18+ to sell on our platform
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Shop Name (Display Name) *
            </label>
            <input
              value={data.displayName || ''}
              onChange={(e) => onChange({ displayName: e.target.value })}
              type="text"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Sarah's Style Boutique"
            />
            <p className="mt-1 text-xs text-slate-500">
              This is how customers will see your shop
            </p>
          </div>
        </div>
      </motion.div>

      {/* Social Media Integration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl p-6 border-2 border-dashed border-slate-200 hover:border-purple-300 transition-colors"
      >
        <div className="flex items-center gap-3 mb-4">
          <HashtagIcon className="w-5 h-5 text-pink-500" />
          <h4 className="font-semibold text-slate-900">Social Media (Optional)</h4>
          <div className="ml-auto">
            <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full font-medium">
              Boost Your Reach
            </span>
          </div>
        </div>

        <p className="text-slate-600 text-sm mb-6">
          Connect your social accounts to showcase your brand and drive more sales
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialPlatforms.map((platform) => (
            <div key={platform.key}>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                <span className="inline-flex items-center gap-2">
                  <span>{platform.icon}</span>
                  {platform.label}
                </span>
              </label>
              <input
                type="text"
                value={data.socialMediaHandles?.[platform.key as keyof typeof data.socialMediaHandles] || ''}
                onChange={(e) => handleSocialMediaChange(platform.key, e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
                placeholder={platform.placeholder}
              />
            </div>
          ))}
        </div>

        <div className="mt-4 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg">
          <div className="flex items-start gap-3">
            <SparklesIcon className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
            <div>
              <h5 className="font-medium text-pink-900 mb-1">Social Media Benefits</h5>
              <p className="text-pink-700 text-sm">
                Sellers with social media profiles get 3x more views and 40% higher sales
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Selling Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-50 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <CameraIcon className="w-5 h-5 text-indigo-500" />
          <h4 className="font-semibold text-slate-900">What will you sell?</h4>
        </div>

        <p className="text-slate-600 text-sm mb-6">
          Select the categories that best match your products (choose up to 4)
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {popularCategories.map((category) => {
            const isSelected = data.sellingCategories?.includes(category.id) || false;
            const colorClasses = {
              pink: 'bg-pink-500 border-pink-600 text-pink-50',
              purple: 'bg-purple-500 border-purple-600 text-purple-50',
              blue: 'bg-blue-500 border-blue-600 text-blue-50',
              green: 'bg-green-500 border-green-600 text-green-50',
              indigo: 'bg-indigo-500 border-indigo-600 text-indigo-50',
              yellow: 'bg-yellow-500 border-yellow-600 text-yellow-50',
              slate: 'bg-slate-500 border-slate-600 text-slate-50',
              orange: 'bg-orange-500 border-orange-600 text-orange-50',
            };

            return (
              <motion.button
                key={category.id}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCategoryToggle(category.id)}
                className={`
                  p-4 rounded-xl border-2 text-center transition-all duration-200
                  ${isSelected
                    ? `${colorClasses[category.color as keyof typeof colorClasses]} shadow-lg`
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:shadow-md'
                  }
                `}
                disabled={!isSelected && (data.sellingCategories?.length || 0) >= 4}
              >
                <div className="text-2xl mb-2">{category.emoji}</div>
                <div className="text-sm font-medium">{category.label}</div>
              </motion.button>
            );
          })}
        </div>

        {(data.sellingCategories?.length || 0) >= 4 && (
          <p className="mt-3 text-center text-sm text-amber-600 font-medium">
            Maximum of 4 categories selected
          </p>
        )}
      </motion.div>

      {/* Personal Interests */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl p-6 border border-slate-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <HeartIcon className="w-5 h-5 text-red-500" />
          <h4 className="font-semibold text-slate-900">Your Interests</h4>
        </div>

        <p className="text-slate-600 text-sm mb-6">
          Help us personalize your selling experience by sharing your interests
        </p>

        <div className="flex flex-wrap gap-2">
          {interests.map((interest) => {
            const isSelected = data.personalInterests?.includes(interest) || false;
            
            return (
              <button
                key={interest}
                type="button"
                onClick={() => handleInterestToggle(interest)}
                className={`
                  px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${isSelected
                    ? 'bg-red-500 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }
                `}
              >
                {interest}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Banking Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-slate-50 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <CreditCardIcon className="w-5 h-5 text-green-500" />
          <h4 className="font-semibold text-slate-900">Payment Setup</h4>
          <div className="ml-auto">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Secure & Encrypted
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <InformationCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <h5 className="font-medium text-blue-900 mb-1">Get Paid Fast</h5>
              <p className="text-blue-700 text-sm">
                Set up your bank account to receive payments within 1-2 business days
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Account Holder Name *
            </label>
            <input
              type="text"
              value={data.bankAccount?.accountHolderName || ''}
              onChange={(e) => handleBankAccountChange('accountHolderName', e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
              placeholder="Your Full Name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Bank Name *
            </label>
            <input
              type="text"
              value={data.bankAccount?.bankName || ''}
              onChange={(e) => handleBankAccountChange('bankName', e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
              placeholder="Your Bank Name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Account Number *
            </label>
            <input
              type="password"
              value={data.bankAccount?.accountNumber || ''}
              onChange={(e) => handleBankAccountChange('accountNumber', e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors font-mono"
              placeholder="••••••••••••"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Routing Number *
            </label>
            <input
              type="text"
              value={data.bankAccount?.routingNumber || ''}
              onChange={(e) => handleBankAccountChange('routingNumber', e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors font-mono"
              placeholder="123456789"
              maxLength={9}
            />
          </div>
        </div>
      </motion.div>

      {/* Success Tips for Individual Sellers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6"
      >
        <h4 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
          <SparklesIcon className="w-5 h-5" />
          Tips for Individual Sellers Like You
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-800">
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Use natural lighting for product photos</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Share your story - customers love personal brands</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Post regularly on social media</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Respond to messages quickly</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Offer bundle deals to increase sales</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Use mobile app for quick listing updates</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default IndividualDetailsForm;