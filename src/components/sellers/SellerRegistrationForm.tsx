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
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

import { useSellerRegistrationAPI, SellerRegistrationInput } from '../../hooks/useSellerRegistrationAPI';
import './SellerRegistrationForm.css';

// Interface aligned with backend GraphQL schema
interface SellerRegistrationFormData {
  // Basic required fields
  email: string;
  phone: string;
  displayName: string;
  sellerType: 'BUSINESS' | 'INDIVIDUAL';

  // Conditional fields based on seller type
  firstName?: string;
  lastName?: string;
  businessName?: string;
  businessType?: string;

  // Agreement checkboxes
  agreesToTerms: boolean;
  agreesToPrivacy: boolean;
}

// Simple validation schema
const validationSchema = yup.object({
  email: yup.string().email('Please enter a valid email').required('Email is required'),
  phone: yup.string()
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number')
    .required('Phone number is required'),
  displayName: yup.string()
    .min(3, 'Display name must be at least 3 characters')
    .max(50, 'Display name must be less than 50 characters')
    .required('Display name is required'),
  sellerType: yup.string().oneOf(['BUSINESS', 'INDIVIDUAL']).required('Please select seller type'),
  firstName: yup.string().when('sellerType', {
    is: 'INDIVIDUAL',
    then: (schema) => schema.min(2, 'First name must be at least 2 characters').required('First name is required'),
    otherwise: (schema) => schema.notRequired()
  }),
  lastName: yup.string().when('sellerType', {
    is: 'INDIVIDUAL',
    then: (schema) => schema.min(2, 'Last name must be at least 2 characters').required('Last name is required'),
    otherwise: (schema) => schema.notRequired()
  }),
  businessName: yup.string().when('sellerType', {
    is: 'BUSINESS',
    then: (schema) => schema.min(3, 'Business name must be at least 3 characters').required('Business name is required'),
    otherwise: (schema) => schema.notRequired()
  }),
  businessType: yup.string().when('sellerType', {
    is: 'BUSINESS',
    then: (schema) => schema.required('Business type is required'),
    otherwise: (schema) => schema.notRequired()
  }),
  agreesToTerms: yup.boolean().oneOf([true], 'You must agree to the terms'),
  agreesToPrivacy: yup.boolean().oneOf([true], 'You must agree to the privacy policy')
});

const SellerRegistrationForm: React.FC = () => {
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
    reset
  } = useForm<SellerRegistrationFormData>({
    resolver: yupResolver(validationSchema),
    mode: 'onChange',
    defaultValues: {
      agreesToTerms: false,
      agreesToPrivacy: false
    }
  });

  const sellerType = watch('sellerType');

  const onSubmit = async (data: SellerRegistrationFormData) => {
    setIsSubmitting(true);
    clearErrors();
    
    try {
      console.log('🚀 Submitting seller registration:', data);
      
      // Transform form data to match GraphQL input schema
      const registrationInput: SellerRegistrationInput = {
        email: data.email,
        phone: data.phone,
        displayName: data.displayName,
        sellerType: data.sellerType,
        agreesToTerms: data.agreesToTerms,
        agreesToPrivacy: data.agreesToPrivacy
      };
      
      // Add conditional fields based on seller type
      if (data.sellerType === 'INDIVIDUAL') {
        registrationInput.firstName = data.firstName;
        registrationInput.lastName = data.lastName;
        // Set default categories for "Side-Hustle Sarah" persona
        registrationInput.sellingCategories = ['Fashion', 'Crafts', 'Electronics'];
        registrationInput.personalInterests = ['Photography', 'Art', 'Technology'];
      } else if (data.sellerType === 'BUSINESS') {
        registrationInput.businessName = data.businessName;
        registrationInput.businessType = data.businessType;
        // Set default address structure for "Growth-Focused Gary" persona
        registrationInput.businessAddress = {
          street: '',
          city: '',
          state: '',
          postalCode: '',
          country: 'US'
        };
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
        }, 2000);
      } else {
        // Handle business logic errors (validation, conflicts)
        console.warn('Registration failed:', response.message, response.validationErrors, response.conflicts);
      }
    } catch (error: any) {
      console.error('❌ Registration error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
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
                Redirecting you to your seller dashboard...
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
          <h1 className="header__title">Start Selling</h1>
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
            {[1, 2, 3].map((step) => (
              <div key={step} className="progress__group">
                <div
                  className={`progress__dot ${currentStep >= step ? 'progress__dot--active' : ''}`}
                >
                  {step}
                </div>
                {step < 3 && (
                  <div
                    className={`progress__bar ${currentStep > step ? 'progress__bar--filled' : ''}`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="progress__hint">Step {currentStep} of 3</div>
        </div>

        {/* Form Card */}
        <div className="card">
          <form onSubmit={handleSubmit(onSubmit)} className="form">
            {/* Step 1: Seller Type */}
            {currentStep === 1 && (
              <div className="section">
                <h2 className="section__title">Choose Your Seller Type</h2>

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

                {/* Conditional fields based on seller type */}
                {sellerType === 'INDIVIDUAL' && (
                  <div className="grid-2">
                    <div className="field">
                      <label className="label">First Name *</label>
                      <input
                        type="text"
                        {...register('firstName')}
                        className="input"
                        placeholder="John"
                      />
                      {errors.firstName && <p className="error">{errors.firstName.message}</p>}
                    </div>

                    <div className="field">
                      <label className="label">Last Name *</label>
                      <input
                        type="text"
                        {...register('lastName')}
                        className="input"
                        placeholder="Doe"
                      />
                      {errors.lastName && <p className="error">{errors.lastName.message}</p>}
                    </div>
                  </div>
                )}

                {sellerType === 'BUSINESS' && (
                  <>
                    <div className="field">
                      <label className="label">Business Name *</label>
                      <input
                        type="text"
                        {...register('businessName')}
                        className="input"
                        placeholder="Your Business Name"
                      />
                      {errors.businessName && <p className="error">{errors.businessName.message}</p>}
                    </div>
                    
                    <div className="field">
                      <label className="label">Business Type *</label>
                      <select
                        {...register('businessType')}
                        className="input"
                      >
                        <option value="">Select business type</option>
                        <option value="LLC">Limited Liability Company (LLC)</option>
                        <option value="CORPORATION">Corporation</option>
                        <option value="PARTNERSHIP">Partnership</option>
                        <option value="SOLE_PROPRIETORSHIP">Sole Proprietorship</option>
                        <option value="OTHER">Other</option>
                      </select>
                      {errors.businessType && <p className="error">{errors.businessType.message}</p>}
                    </div>
                  </>
                )}

                <div className="field">
                  <label className="label">Display Name *</label>
                  <input
                    type="text"
                    {...register('displayName')}
                    className="input"
                    placeholder="How customers will see your store"
                  />
                  {errors.displayName && <p className="error">{errors.displayName.message}</p>}
                </div>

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

            {/* Step 3: Terms and Submit */}
            {currentStep === 3 && (
              <div className="section">
                <h2 className="section__title">Terms &amp; Conditions</h2>

                <div style={{ display: 'grid', gap: 12 }}>
                  <label className="check">
                    <input type="checkbox" {...register('agreesToTerms')} />
                    <div className="text-sm">
                      <span>
                        I agree to the{' '}
                        <a href="#" target="_blank" rel="noreferrer">
                          Terms of Service
                        </a>
                      </span>
                    </div>
                  </label>
                  {errors.agreesToTerms && (
                    <p className="error error--indent">{errors.agreesToTerms.message}</p>
                  )}

                  <label className="check">
                    <input type="checkbox" {...register('agreesToPrivacy')} />
                    <div className="text-sm">
                      <span>
                        I agree to the{' '}
                        <a href="#" target="_blank" rel="noreferrer">
                          Privacy Policy
                        </a>
                      </span>
                    </div>
                  </label>
                  {errors.agreesToPrivacy && (
                    <p className="error error--indent">{errors.agreesToPrivacy.message}</p>
                  )}
                </div>

                <div className="note">
                  <CheckCircleIcon style={{ width: 20, height: 20 }} />
                  <div>
                    <p className="note__title">You're almost done!</p>
                    <p>Review your information and submit to start selling.</p>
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
                      {(isSubmitting || registrationLoading) ? 'Creating Account...' : 'Create Account'}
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

export default SellerRegistrationForm;
