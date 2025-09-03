import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { motion } from 'framer-motion';
import { 
  BuildingOffice2Icon,
  MapPinIcon,
  DocumentTextIcon,
  CreditCardIcon,
  GlobeAltIcon,
  PhoneIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { SellerRegistrationData } from './SellerRegistrationForm';

interface BusinessDetailsFormProps {
  data: Partial<SellerRegistrationData>;
  onChange: (updates: Partial<SellerRegistrationData>) => void;
  errors: FieldErrors<SellerRegistrationData>;
  register: UseFormRegister<SellerRegistrationData>;
}

const BusinessDetailsForm: React.FC<BusinessDetailsFormProps> = ({
  data,
  onChange,
  errors,
  register
}) => {
  const businessTypes = [
    'LLC',
    'Corporation',
    'Partnership',
    'Sole Proprietorship',
    'Non-Profit',
    'Other'
  ];

  const handleAddressChange = (field: string, value: string) => {
    onChange({
      businessAddress: {
        ...data.businessAddress,
        [field]: value
      }
    });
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
          <div className="p-3 bg-blue-100 rounded-full">
            <BuildingOffice2Icon className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">Business Information</h3>
        <p className="text-slate-600">
          Help us understand your business to provide the best selling experience
        </p>
      </div>

      {/* Business Details Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-50 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <BuildingOffice2Icon className="w-5 h-5 text-blue-500" />
          <h4 className="font-semibold text-slate-900">Business Details</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Business Name *
            </label>
            <input
              {...register('businessName')}
              type="text"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Your Business Name LLC"
            />
            <p className="mt-1 text-xs text-slate-500">
              This will appear on your seller profile
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Business Type *
            </label>
            <select
              {...register('businessType')}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              <option value="">Select business type</option>
              {businessTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Tax ID / EIN *
            </label>
            <input
              {...register('taxId')}
              type="text"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="XX-XXXXXXX"
            />
            <div className="mt-1 flex items-start gap-2">
              <InformationCircleIcon className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-slate-500">
                Required for tax reporting. We'll keep this secure and encrypted.
              </p>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Business License Number (Optional)
            </label>
            <input
              {...register('businessLicense')}
              type="text"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="License number if applicable"
            />
          </div>
        </div>
      </motion.div>

      {/* Business Address Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-50 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <MapPinIcon className="w-5 h-5 text-green-500" />
          <h4 className="font-semibold text-slate-900">Business Address</h4>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Street Address *
            </label>
            <input
              type="text"
              value={data.businessAddress?.street || ''}
              onChange={(e) => handleAddressChange('street', e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="123 Business Ave"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                City *
              </label>
              <input
                type="text"
                value={data.businessAddress?.city || ''}
                onChange={(e) => handleAddressChange('city', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="City"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                State *
              </label>
              <input
                type="text"
                value={data.businessAddress?.state || ''}
                onChange={(e) => handleAddressChange('state', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="State"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                ZIP Code *
              </label>
              <input
                type="text"
                value={data.businessAddress?.postalCode || ''}
                onChange={(e) => handleAddressChange('postalCode', e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="12345"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Country *
            </label>
            <select
              value={data.businessAddress?.country || 'US'}
              onChange={(e) => handleAddressChange('country', e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="AU">Australia</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Banking Information Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-50 rounded-xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <CreditCardIcon className="w-5 h-5 text-purple-500" />
          <h4 className="font-semibold text-slate-900">Banking Information</h4>
          <div className="ml-auto">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Bank-level encryption
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <InformationCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <h5 className="font-medium text-blue-900 mb-1">Secure Banking Setup</h5>
              <p className="text-blue-700 text-sm">
                Your banking information is encrypted and secure. We use this to process your seller payments.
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
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Business Name or Owner Name"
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
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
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
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors font-mono"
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
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors font-mono"
              placeholder="123456789"
              maxLength={9}
            />
          </div>
        </div>
      </motion.div>

      {/* Business Goals & Expectations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <GlobeAltIcon className="w-5 h-5 text-indigo-500" />
          <h4 className="font-semibold text-slate-900">Business Goals</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-slate-800 mb-3">What's your monthly revenue goal?</h5>
            <div className="space-y-2">
              {[
                '$5,000 - $15,000',
                '$15,000 - $50,000',
                '$50,000 - $100,000',
                '$100,000+'
              ].map((goal) => (
                <label key={goal} className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="revenueGoal"
                    value={goal}
                    className="text-blue-600"
                  />
                  <span className="text-sm text-slate-700">{goal}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-medium text-slate-800 mb-3">Primary product categories</h5>
            <div className="space-y-2">
              {[
                'Electronics & Tech',
                'Home & Garden',
                'Fashion & Apparel',
                'Health & Beauty',
                'Sports & Outdoors',
                'Books & Media'
              ].map((category) => (
                <label key={category} className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    name="categories"
                    value={category}
                    className="text-blue-600 rounded"
                  />
                  <span className="text-sm text-slate-700">{category}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Success Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-green-50 border border-green-200 rounded-xl p-6"
      >
        <h4 className="font-semibold text-green-900 mb-3">💡 Success Tips for Business Sellers</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-800">
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Use professional product photography</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Respond to customer inquiries within 2 hours</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Keep inventory levels updated daily</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Offer competitive shipping options</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Maintain 4.5+ star rating</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <span>Use bulk listing tools for efficiency</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BusinessDetailsForm;