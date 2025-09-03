/**
 * Performance-Optimized Login Component
 * Implements best practices for React performance and minimal bundle impact
 */

import React, { useState, useCallback, useEffect, useMemo, memo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { simpleAuthService, type LoginInput } from '../../services/simpleAuthService';

// Lazy-loaded icons to reduce initial bundle size
const EyeIcon = React.lazy(() => import('@heroicons/react/24/outline').then(module => ({ default: module.EyeIcon })));
const EyeSlashIcon = React.lazy(() => import('@heroicons/react/24/outline').then(module => ({ default: module.EyeSlashIcon })));

export interface LoginProps {
  onSuccess?: () => void;
}

interface FormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

// Memoized error message component
const ErrorMessage = memo<{ error: string; testId?: string }>(({ error, testId }) => (
  <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg" data-testid={testId}>
    <div className="flex">
      <svg className="w-5 h-5 text-red-400 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
      </svg>
      <div>
        <h3 className="text-sm font-medium text-red-800">Sign in failed</h3>
        <p className="text-sm text-red-700 mt-1">{error}</p>
      </div>
    </div>
  </div>
));

// Memoized input field component
const InputField = memo<{
  id: string;
  name: string;
  type: string;
  label: string;
  value: string;
  error?: string;
  placeholder: string;
  autoComplete: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
  onBlur?: () => void;
  children?: React.ReactNode;
}>(({
  id,
  name,
  type,
  label,
  value,
  error,
  placeholder,
  autoComplete,
  required = false,
  disabled = false,
  onChange,
  onBlur,
  children
}) => {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  }, [onChange]);

  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-neutral-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          value={value}
          onChange={handleChange}
          onBlur={onBlur}
          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${
            error 
              ? 'border-red-300 bg-red-50' 
              : 'border-neutral-300 hover:border-neutral-400'
          }`}
          placeholder={placeholder}
          disabled={disabled}
          data-testid={id}
        />
        {children}
        {error && (
          <p className="mt-1 text-sm text-red-600" data-testid={`${id}-error`}>
            {error}
          </p>
        )}
      </div>
    </div>
  );
});

// Memoized loading button component
const LoadingButton = memo<{
  isLoading: boolean;
  children: React.ReactNode;
  disabled?: boolean;
  type?: 'submit' | 'button';
  onClick?: () => void;
}>(({ isLoading, children, disabled = false, type = 'button', onClick }) => (
  <button
    type={type}
    disabled={disabled || isLoading}
    onClick={onClick}
    className="w-full flex items-center justify-center px-4 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    data-testid="login-submit"
  >
    {isLoading ? (
      <>
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        Signing In...
      </>
    ) : (
      children
    )}
  </button>
));

// Main optimized login component
const OptimizedLoginForm: React.FC<LoginProps> = memo(({ onSuccess }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Memoize redirect path to prevent unnecessary re-renders
  const redirectPath = useMemo(() => 
    location.state?.from?.pathname || '/', 
    [location.state?.from?.pathname]
  );
  
  // Form state with optimized structure
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);

  // Check authentication status only once on mount
  useEffect(() => {
    if (simpleAuthService.getCurrentUser()) {
      navigate(redirectPath, { replace: true });
    }
  }, [navigate, redirectPath]);

  // Memoized validation function to prevent recreation on every render
  const validateForm = useMemo(() => (): FormErrors => {
    const newErrors: FormErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  }, [formData.email, formData.password]);

  // Optimized input handlers with useCallback to prevent re-renders
  const handleEmailChange = useCallback((email: string) => {
    setFormData(prev => ({ ...prev, email }));
    // Clear email error when user starts typing
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: undefined }));
    }
  }, [errors.email]);

  const handlePasswordChange = useCallback((password: string) => {
    setFormData(prev => ({ ...prev, password }));
    // Clear password error when user starts typing
    if (errors.password) {
      setErrors(prev => ({ ...prev, password: undefined }));
    }
  }, [errors.password]);

  const handleRememberMeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, rememberMe: e.target.checked }));
  }, []);

  // Optimized form submission handler
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsLoading(true);
    setErrors({});
    
    try {
      const loginData: LoginInput = {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      };
      
      const result = await simpleAuthService.login(loginData);
      
      if (result.success && result.data) {
        console.log('Login successful:', result.data.user.name, 'Session:', result.data.sessionId);
        onSuccess?.();
        navigate(redirectPath, { replace: true });
      } else {
        setErrors({ general: result.error || 'Login failed. Please try again.' });
        setAttemptCount(prev => prev + 1);
      }
    } catch (error) {
      setErrors({ 
        general: error instanceof Error 
          ? error.message 
          : 'An unexpected error occurred. Please try again.' 
      });
      setAttemptCount(prev => prev + 1);
    } finally {
      setIsLoading(false);
    }
  }, [formData, validateForm, onSuccess, navigate, redirectPath]);

  // Optimized password visibility toggle
  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  // Memoize social login handlers
  const handleSocialLogin = useCallback((provider: 'google' | 'facebook' | 'apple') => {
    console.log(`Social login with ${provider} - Coming soon!`);
  }, []);

  return (
    <>
      <Helmet>
        <title>Sign In - Addhish</title>
        <meta name="description" content="Sign in to your Addhish account to access your orders, wishlist, and personalized shopping experience." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      
      <div className="w-full max-w-md mx-auto" data-testid="login-form-container">
        {/* Header - Static content, no need for animation */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-neutral-600">
            Sign in to continue your shopping journey
          </p>
        </div>

        {/* Social Login Buttons - Optimized without heavy animations */}
        <div className="space-y-3 mb-6">
          <button
            type="button"
            onClick={() => handleSocialLogin('google')}
            className="w-full flex items-center justify-center px-4 py-3 border border-neutral-300 rounded-lg hover:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
            data-testid="google-login"
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="text-neutral-700 font-medium">Continue with Google</span>
          </button>
          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => handleSocialLogin('facebook')}
              className="flex-1 flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              data-testid="facebook-login"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="font-medium">Facebook</span>
            </button>
            
            <button
              type="button"
              onClick={() => handleSocialLogin('apple')}
              className="flex-1 flex items-center justify-center px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
              data-testid="apple-login"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <span className="font-medium">Apple</span>
            </button>
          </div>
        </div>

        {/* Divider - Simple, no animation */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-neutral-500">Or continue with email</span>
          </div>
        </div>

        {/* Login Form - Optimized structure */}
        <form onSubmit={handleSubmit} noValidate data-testid="login-form">
          {/* General Error - Conditionally rendered */}
          {errors.general && (
            <ErrorMessage error={errors.general} testId="general-error" />
          )}
          
          {/* Email Field */}
          <InputField
            id="email"
            name="email"
            type="email"
            label="Email Address"
            value={formData.email}
            error={errors.email}
            placeholder="Enter your email address"
            autoComplete="email"
            required
            disabled={isLoading}
            onChange={handleEmailChange}
          />

          {/* Password Field */}
          <InputField
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            label="Password"
            value={formData.password}
            error={errors.password}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            disabled={isLoading}
            onChange={handlePasswordChange}
          >
            <React.Suspense fallback={<div className="w-5 h-5" />}>
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-neutral-400 hover:text-neutral-600"
                disabled={isLoading}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                data-testid="toggle-password"
              >
                {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
              </button>
            </React.Suspense>
          </InputField>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleRememberMeChange}
                className="w-4 h-4 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
                disabled={isLoading}
                data-testid="remember-me"
              />
              <span className="ml-2 text-sm text-neutral-700">Remember me</span>
            </label>
            
            <Link 
              to="/forgot-password" 
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              data-testid="forgot-password-link"
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <LoadingButton
            type="submit"
            isLoading={isLoading}
            disabled={isLoading}
          >
            Sign In
          </LoadingButton>
        </form>

        {/* Sign Up Link */}
        <div className="mt-8 text-center">
          <p className="text-sm text-neutral-600">
            Don't have an account?{' '}
            <Link 
              to="/register" 
              className="font-medium text-primary-600 hover:text-primary-700"
              data-testid="signup-link"
            >
              Sign up for free
            </Link>
          </p>
        </div>

        {/* Security Notice */}
        <div className="mt-6 text-center">
          <p className="text-xs text-neutral-500">
            🔒 Your information is protected with enterprise-grade security
          </p>
        </div>
      </div>
    </>
  );
});

OptimizedLoginForm.displayName = 'OptimizedLoginForm';

export default OptimizedLoginForm;