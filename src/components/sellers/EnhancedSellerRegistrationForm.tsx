import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  UserIcon,
  BuildingOffice2Icon,
  CheckCircleIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  CreditCardIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

import { useSellerRegistrationAPI, SellerRegistrationInput } from '../../hooks/useSellerRegistrationAPI';
import './SellerRegistrationForm.css';

// Comprehensive form data interface
interface EnhancedRegistrationFormData {
  // Basic Information
  email: string;
  phone: string;
  displayName: string;
  sellerType: 'BUSINESS' | 'INDIVIDUAL';

  // Business Details (for Growth-Focused Gary)
  businessName?: string;
  taxId?: string;
  businessLicense?: string;
  businessAddress?: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  businessDescription?: string;

  // Individual Details (for Side-Hustle Sarah)
  personalName?: string;
  socialMediaHandles?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    tiktok?: string;
    youtube?: string;
  };

  // Payment Information (required)
  paymentDetails: {
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    routingNumber: string;
  };

  // Store Configuration
  storeName?: string;
  storeDescription?: string;

  // Agreements
  termsAccepted: boolean;
}

// Enhanced validation schema
const validationSchema = yup.object({
  // Basic fields
  email: yup.string().email('Please enter a valid email').required('Email is required'),
  phone: yup.string()
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number')
    .required('Phone number is required'),
  displayName: yup.string()
    .min(3, 'Display name must be at least 3 characters')
    .max(50, 'Display name must be less than 50 characters')
    .required('Display name is required'),
  sellerType: yup.string().oneOf(['BUSINESS', 'INDIVIDUAL']).required('Please select seller type'),

  // Business fields
  businessName: yup.string().when('sellerType', {
    is: 'BUSINESS',
    then: (schema) => schema.min(3, 'Business name must be at least 3 characters').required('Business name is required'),
    otherwise: (schema) => schema.notRequired()
  }),
  taxId: yup.string().when('sellerType', {
    is: 'BUSINESS',
    then: (schema) => schema.required('Tax ID is required for business registration'),
    otherwise: (schema) => schema.notRequired()
  }),

  // Individual fields
  personalName: yup.string().when('sellerType', {
    is: 'INDIVIDUAL',
    then: (schema) => schema.min(2, 'Personal name must be at least 2 characters').required('Personal name is required'),
    otherwise: (schema) => schema.notRequired()
  }),

  // Business address (conditional)
  businessAddress: yup.object().when('sellerType', {
    is: 'BUSINESS',
    then: () => yup.object({
      street: yup.string().required('Street address is required'),
      city: yup.string().required('City is required'),
      state: yup.string().required('State is required'),
      postalCode: yup.string().required('Postal code is required'),
      country: yup.string().required('Country is required')
    }).required(),
    otherwise: () => yup.object().notRequired()
  }),

  // Payment details (always required)
  paymentDetails: yup.object({
    accountHolderName: yup.string().required('Account holder name is required'),
    bankName: yup.string().required('Bank name is required'),
    accountNumber: yup.string()
      .matches(/^\d{8,17}$/, 'Account number must be 8-17 digits')
      .required('Account number is required'),
    routingNumber: yup.string()
      .matches(/^\d{9}$/, 'Routing number must be 9 digits')
      .required('Routing number is required')
  }).required('Payment details are required'),

  // Terms
  termsAccepted: yup.boolean().oneOf([true], 'You must agree to the terms and conditions')
});

const EnhancedSellerRegistrationForm: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  
  // Real GraphQL API integration
  const {
    registerSeller,
    registrationLoading,
    registrationError,
    clearErrors
  } = useSellerRegistrationAPI();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
    trigger
  } = useForm<EnhancedRegistrationFormData>({
    resolver: yupResolver(validationSchema),
    mode: 'onChange',
    defaultValues: {
      termsAccepted: false,
      businessAddress: {
        country: 'US' // Default to US
      }
    }
  });

  const sellerType = watch('sellerType');
  const totalSteps = 5;

  const onSubmit = async (data: EnhancedRegistrationFormData) => {
    setIsSubmitting(true);
    clearErrors();
    
    try {
      console.log('🚀 Submitting enhanced seller registration:', data);
      
      // Transform form data to match exact GraphQL schema
      const registrationInput: SellerRegistrationInput = {
        sellerType: data.sellerType,
        displayName: data.displayName,
        email: data.email,
        phone: data.phone,
        paymentDetails: data.paymentDetails,
        termsAccepted: data.termsAccepted
      };
      
      // Add conditional fields based on seller type
      if (data.sellerType === 'BUSINESS') {
        registrationInput.businessName = data.businessName;
        registrationInput.taxId = data.taxId;
        registrationInput.businessLicense = data.businessLicense;
        registrationInput.businessAddress = data.businessAddress;
        registrationInput.businessDescription = data.businessDescription;
      } else if (data.sellerType === 'INDIVIDUAL') {
        registrationInput.personalName = data.personalName;
        registrationInput.socialMediaHandles = data.socialMediaHandles;
      }
      
      // Add store configuration
      if (data.storeName) {
        registrationInput.storeName = data.storeName;
      }
      if (data.storeDescription) {
        registrationInput.storeDescription = data.storeDescription;
      }
      
      // Call the real GraphQL API
      const response = await registerSeller(registrationInput);
      
      console.log('✅ Registration response:', response);
      
      if (response.success && response.seller) {
        setRegistrationSuccess(true);
        
        // Show success message and redirect after delay
        setTimeout(() => {
          navigate('/seller/dashboard', {
            state: {
              newRegistration: true,
              seller: response.seller
            }
          });
        }, 3000);
      }
    } catch (error: any) {
      console.error('❌ Registration error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = async () => {
    // Validate current step fields before advancing
    const fieldsToValidate = getStepFields(currentStep);
    const isStepValid = await trigger(fieldsToValidate);
    
    if (isStepValid && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const getStepFields = (step: number): (keyof EnhancedRegistrationFormData)[] => {
    switch (step) {
      case 1: return ['sellerType'];
      case 2: return ['email', 'phone', 'displayName'];
      case 3: 
        if (sellerType === 'BUSINESS') {
          return ['businessName', 'taxId', 'businessAddress'];
        } else {
          return ['personalName'];
        }
      case 4: return ['paymentDetails'];
      case 5: return ['termsAccepted'];
      default: return [];
    }
  };

  // Handle registration success state
  if (registrationSuccess) {
    return (
      <div className="page">
        <div className="page__wrap">
          <div className="header">
            <h1 className="header__title">Welcome to Addhish!</h1>
            <p className="header__subtitle">Your seller account has been created successfully</p>
          </div>
          
          <div className="card">
            <div className="section" style={{ textAlign: 'center', padding: '2rem' }}>
              <CheckCircleIcon style={{ width: 64, height: 64, color: '#10B981', margin: '0 auto 1rem' }} />
              <h2 className="section__title">Registration Complete!</h2>
              <p style={{ marginBottom: '1.5rem', color: '#6B7280' }}>
                Your seller account has been created. Redirecting you to your dashboard...
              </p>
              <div className="spinner" style={{ margin: '0 auto' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page__wrap">
        {/* Header */}
        <div className="header">
          <h1 className="header__title">Become a Seller</h1>
          <p className="header__subtitle">Join thousands of successful sellers on Addhish</p>
        </div>
        
        {/* Display GraphQL Errors */}
        {registrationError && (
          <div className="error-banner" style={{
            background: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: '8px',
            padding: '12px 16px',
            margin: '0 0 24px 0',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <ExclamationTriangleIcon style={{ width: 20, height: 20, color: '#EF4444' }} />
            <span style={{ color: '#B91C1C', fontSize: '14px' }}>{registrationError}</span>
          </div>
        )}

        {/* Progress Indicator */}
        <div className="progress">
          <div className="progress__track">
            {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
              <div key={step} className="progress__group">
                <div
                  className={`progress__dot ${currentStep >= step ? 'progress__dot--active' : ''}`}
                >
                  {step}
                </div>
                {step < totalSteps && (
                  <div
                    className={`progress__bar ${currentStep > step ? 'progress__bar--filled' : ''}`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="progress__hint">Step {currentStep} of {totalSteps}</div>
        </div>

        {/* Form Card */}
        <div className="card">
          <form onSubmit={handleSubmit(onSubmit)} className="form">
            
            {/* Step 1: Seller Type */}
            {currentStep === 1 && (
              <div className="section">
                <h2 className="section__title">Choose Your Seller Type</h2>
                <p style={{ color: '#6B7280', marginBottom: '1.5rem' }}>
                  This determines your commission rate and available features
                </p>

                <div className="option-list">
                  {/* Individual Seller Option */}
                  <label className="option">
                    <input
                      type="radio"
                      value="INDIVIDUAL"
                      {...register('sellerType')}
                      className="sr-only"
                    />
                    <div className="option__card">
                      <div className="option__row">
                        <UserIcon style={{ width: 24, height: 24 }} />
                        <div>
                          <div className="option__title">Individual Seller</div>
                          <div className="option__desc">
                            Perfect for personal items, crafts, or side businesses
                          </div>
                          <div style={{ fontSize: '12px', color: '#10B981', marginTop: '4px' }}>
                            3% commission • Social media integration
                          </div>
                        </div>
                      </div>
                    </div>
                  </label>

                  {/* Business Seller Option */}
                  <label className="option">
                    <input
                      type="radio"
                      value="BUSINESS"
                      {...register('sellerType')}
                      className="sr-only"
                    />
                    <div className="option__card">
                      <div className="option__row">
                        <BuildingOffice2Icon style={{ width: 24, height: 24 }} />
                        <div>
                          <div className="option__title">Business Seller</div>
                          <div className="option__desc">
                            For registered businesses with bulk inventory
                          </div>
                          <div style={{ fontSize: '12px', color: '#10B981', marginTop: '4px' }}>
                            5% commission • Advanced analytics • Bulk tools
                          </div>
                        </div>
                      </div>
                    </div>
                  </label>
                </div>

                {errors.sellerType && <p className="error">{errors.sellerType.message}</p>}

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!sellerType}
                    className="btn btn--primary"
                  >
                    <span>Continue</span>
                    <ArrowRightIcon style={{ width: 16, height: 16 }} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Basic Information */}
            {currentStep === 2 && (
              <div className="section">
                <h2 className="section__title">Basic Information</h2>

                <div className="field">
                  <label className="label">Email Address *</label>
                  <input
                    type="email"
                    {...register('email')}
                    className="input"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="error">{errors.email.message}</p>}
                </div>

                <div className="field">
                  <label className="label">Phone Number *</label>
                  <input
                    type="tel"
                    {...register('phone')}
                    className="input"
                    placeholder="+1 (555) 123-4567"
                  />
                  {errors.phone && <p className="error">{errors.phone.message}</p>}
                </div>

                <div className="field">
                  <label className="label">Display Name *</label>
                  <input
                    type="text"
                    {...register('displayName')}
                    className="input"
                    placeholder="How customers will see your store"
                  />
                  <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>
                    This will be your public store name
                  </div>
                  {errors.displayName && <p className="error">{errors.displayName.message}</p>}
                </div>

                <div className="actions">
                  <button type="button" onClick={prevStep} className="btn btn--outline">
                    <ArrowLeftIcon style={{ width: 16, height: 16 }} />
                    <span>Back</span>
                  </button>
                  <button type="button" onClick={nextStep} className="btn btn--primary">
                    <span>Continue</span>
                    <ArrowRightIcon style={{ width: 16, height: 16 }} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Seller-Specific Details */}
            {currentStep === 3 && (
              <div className="section">
                <h2 className="section__title">
                  {sellerType === 'BUSINESS' ? 'Business Details' : 'Personal Details'}
                </h2>

                {sellerType === 'BUSINESS' ? (
                  <>
                    <div className="field">
                      <label className="label">Business Name *</label>
                      <input
                        type="text"
                        {...register('businessName')}
                        className="input"
                        placeholder="Your Business Name Inc."
                      />
                      {errors.businessName && <p className="error">{errors.businessName.message}</p>}
                    </div>

                    <div className="field">
                      <label className="label">Tax ID (EIN) *</label>
                      <input
                        type="text"
                        {...register('taxId')}
                        className="input"
                        placeholder="12-3456789"
                      />
                      {errors.taxId && <p className="error">{errors.taxId.message}</p>}
                    </div>

                    <div className="field">
                      <label className="label">Business License (Optional)</label>
                      <input
                        type="text"
                        {...register('businessLicense')}
                        className="input"
                        placeholder="Business license number"
                      />
                    </div>

                    <h3 style={{ margin: '1.5rem 0 1rem', fontSize: '16px' }}>Business Address *</h3>
                    
                    <div className="field">
                      <label className="label">Street Address *</label>
                      <input
                        type="text"
                        {...register('businessAddress.street')}
                        className="input"
                        placeholder="123 Main Street"
                      />
                      {errors.businessAddress?.street && <p className="error">{errors.businessAddress.street.message}</p>}
                    </div>

                    <div className="grid-2">
                      <div className="field">
                        <label className="label">City *</label>
                        <input
                          type="text"
                          {...register('businessAddress.city')}
                          className="input"
                          placeholder="New York"
                        />
                        {errors.businessAddress?.city && <p className="error">{errors.businessAddress.city.message}</p>}
                      </div>
                      <div className="field">
                        <label className="label">State *</label>
                        <input
                          type="text"
                          {...register('businessAddress.state')}
                          className="input"
                          placeholder="NY"
                        />
                        {errors.businessAddress?.state && <p className="error">{errors.businessAddress.state.message}</p>}
                      </div>
                    </div>

                    <div className="grid-2">
                      <div className="field">
                        <label className="label">Postal Code *</label>
                        <input
                          type="text"
                          {...register('businessAddress.postalCode')}
                          className="input"
                          placeholder="10001"
                        />
                        {errors.businessAddress?.postalCode && <p className="error">{errors.businessAddress.postalCode.message}</p>}
                      </div>
                      <div className="field">
                        <label className="label">Country *</label>
                        <select
                          {...register('businessAddress.country')}
                          className="input"
                        >
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="GB">United Kingdom</option>
                          <option value="AU">Australia</option>
                        </select>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="field">
                      <label className="label">Full Name *</label>
                      <input
                        type="text"
                        {...register('personalName')}
                        className="input"
                        placeholder="John Doe"
                      />
                      {errors.personalName && <p className="error">{errors.personalName.message}</p>}
                    </div>

                    <h3 style={{ margin: '1.5rem 0 1rem', fontSize: '16px' }}>Social Media (Optional)</h3>
                    <p style={{ color: '#6B7280', fontSize: '14px', marginBottom: '1rem' }}>
                      Connect your social media to promote your products
                    </p>

                    <div className="grid-2">
                      <div className="field">
                        <label className="label">Instagram</label>
                        <input
                          type="text"
                          {...register('socialMediaHandles.instagram')}
                          className="input"
                          placeholder="@yourusername"
                        />
                      </div>
                      <div className="field">
                        <label className="label">TikTok</label>
                        <input
                          type="text"
                          {...register('socialMediaHandles.tiktok')}
                          className="input"
                          placeholder="@yourusername"
                        />
                      </div>
                    </div>

                    <div className="grid-2">
                      <div className="field">
                        <label className="label">Facebook</label>
                        <input
                          type="text"
                          {...register('socialMediaHandles.facebook')}
                          className="input"
                          placeholder="Facebook page URL"
                        />
                      </div>
                      <div className="field">
                        <label className="label">YouTube</label>
                        <input
                          type="text"
                          {...register('socialMediaHandles.youtube')}
                          className="input"
                          placeholder="YouTube channel URL"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="actions">
                  <button type="button" onClick={prevStep} className="btn btn--outline">
                    <ArrowLeftIcon style={{ width: 16, height: 16 }} />
                    <span>Back</span>
                  </button>
                  <button type="button" onClick={nextStep} className="btn btn--primary">
                    <span>Continue</span>
                    <ArrowRightIcon style={{ width: 16, height: 16 }} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Payment Information */}
            {currentStep === 4 && (
              <div className="section">
                <h2 className="section__title">
                  <CreditCardIcon style={{ width: 24, height: 24, display: 'inline', marginRight: '8px' }} />
                  Payment Information
                </h2>
                
                <div className="note" style={{ backgroundColor: '#FEF3C7', border: '1px solid #F59E0B' }}>
                  <InformationCircleIcon style={{ width: 20, height: 20, color: '#F59E0B' }} />
                  <div>
                    <p className="note__title">Secure Payment Setup</p>
                    <p>We'll use this bank account to pay your seller earnings. All information is encrypted and secure.</p>
                  </div>
                </div>

                <div className="field">
                  <label className="label">Account Holder Name *</label>
                  <input
                    type="text"
                    {...register('paymentDetails.accountHolderName')}
                    className="input"
                    placeholder="Full name on bank account"
                  />
                  {errors.paymentDetails?.accountHolderName && <p className="error">{errors.paymentDetails.accountHolderName.message}</p>}
                </div>

                <div className="field">
                  <label className="label">Bank Name *</label>
                  <input
                    type="text"
                    {...register('paymentDetails.bankName')}
                    className="input"
                    placeholder="Bank of America, Chase, Wells Fargo, etc."
                  />
                  {errors.paymentDetails?.bankName && <p className="error">{errors.paymentDetails.bankName.message}</p>}
                </div>

                <div className="field">
                  <label className="label">Account Number *</label>
                  <input
                    type="text"
                    {...register('paymentDetails.accountNumber')}
                    className="input"
                    placeholder="1234567890"
                  />
                  {errors.paymentDetails?.accountNumber && <p className="error">{errors.paymentDetails.accountNumber.message}</p>}
                </div>

                <div className="field">
                  <label className="label">Routing Number *</label>
                  <input
                    type="text"
                    {...register('paymentDetails.routingNumber')}
                    className="input"
                    placeholder="123456789"
                  />
                  <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>
                    9-digit number found on your checks or bank statement
                  </div>
                  {errors.paymentDetails?.routingNumber && <p className="error">{errors.paymentDetails.routingNumber.message}</p>}
                </div>

                <div className="actions">
                  <button type="button" onClick={prevStep} className="btn btn--outline">
                    <ArrowLeftIcon style={{ width: 16, height: 16 }} />
                    <span>Back</span>
                  </button>
                  <button type="button" onClick={nextStep} className="btn btn--primary">
                    <span>Continue</span>
                    <ArrowRightIcon style={{ width: 16, height: 16 }} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Terms and Submit */}
            {currentStep === 5 && (
              <div className="section">
                <h2 className="section__title">Terms &amp; Conditions</h2>

                <div style={{ display: 'grid', gap: 12 }}>
                  <label className="check">
                    <input type="checkbox" {...register('termsAccepted')} />
                    <div className="text-sm">
                      <span>
                        I agree to the{' '}
                        <a href="/terms" target="_blank" rel="noreferrer">
                          Seller Terms of Service
                        </a>{' '}
                        and{' '}
                        <a href="/privacy" target="_blank" rel="noreferrer">
                          Privacy Policy
                        </a>
                      </span>
                    </div>
                  </label>
                  {errors.termsAccepted && (
                    <p className="error error--indent">{errors.termsAccepted.message}</p>
                  )}
                </div>

                <div className="note">
                  <CheckCircleIcon style={{ width: 20, height: 20 }} />
                  <div>
                    <p className="note__title">Ready to Start Selling!</p>
                    <p>Your account will be reviewed within 24-48 hours. You'll receive an email once approved.</p>
                  </div>
                </div>

                <div className="actions">
                  <button type="button" onClick={prevStep} className="btn btn--outline">
                    <ArrowLeftIcon style={{ width: 16, height: 16 }} />
                    <span>Back</span>
                  </button>
                  <button 
                    type="submit" 
                    disabled={!isValid || isSubmitting || registrationLoading} 
                    className="btn btn--primary"
                  >
                    {(isSubmitting || registrationLoading) ? (
                      <div className="spinner" />
                    ) : (
                      <CheckCircleIcon style={{ width: 16, height: 16 }} />
                    )}
                    <span>
                      {(isSubmitting || registrationLoading) ? 'Creating Account...' : 'Create Seller Account'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="footer">
          Already have an account? <a href="/login">Sign in</a>
        </div>
      </div>
    </div>
  );
};

export default EnhancedSellerRegistrationForm;