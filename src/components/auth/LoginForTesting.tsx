import React, { useState, useCallback, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { simpleAuthService, type LoginInput } from '../../services/simpleAuthService';
import './LoginForm.css';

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

const LoginForTesting: React.FC<LoginProps> = ({ onSuccess }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get redirect path from location state or default to home
  const from = location.state?.from?.pathname || '/';
  
  // Form state
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  
  // Check if user is already authenticated
  useEffect(() => {
    if (simpleAuthService.getCurrentUser()) {
      navigate(from, { replace: true });
    }
  }, [navigate, from]);

  // Handle input changes
  const handleInputChange = useCallback((field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === 'rememberMe' ? e.target.checked : e.target.value;
    
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    
    // Clear field error on change
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  }, [errors]);

  // Form validation
  const validateForm = useCallback((): FormErrors => {
    const newErrors: FormErrors = {};
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  }, [formData]);

  // Handle form submission
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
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
        
        // Success callback
        onSuccess?.();
        
        // Navigate to intended destination
        navigate(from, { replace: true });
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
  }, [formData, validateForm, onSuccess, navigate, from]);

  // Handle social login (placeholder)
  const handleSocialLogin = useCallback((provider: 'google' | 'facebook' | 'apple') => {
    console.log(`Social login with ${provider} - Coming soon!`);
  }, []);

  // Toggle password visibility
  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  return (
    <>
      <Helmet>
        <title>Sign In - Addhish</title>
        <meta name="description" content="Sign in to your Addhish account to access your orders, wishlist, and personalized shopping experience." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      
      <div className="w-full max-w-md mx-auto login-form-container login-form-animate-in" style={{ animation: 'loginFormAppear 0.6s ease-out' }}>
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h1 style={{
              fontSize: 'var(--font-size-3xl)',
              fontFamily: 'var(--font-family-display)',
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--color-neutral-900)',
              marginBottom: 'var(--space-2)',
              letterSpacing: 'var(--letter-spacing-tight)',
              lineHeight: 'var(--line-height-tight)'
            }}>
              Welcome Back
            </h1>
            <p style={{
              color: 'var(--color-neutral-600)',
              fontSize: 'var(--font-size-md)',
              fontWeight: 'var(--font-weight-medium)',
              lineHeight: 'var(--line-height-relaxed)'
            }}>
              Sign in to continue your shopping journey
            </p>
          </motion.div>
        </div>

        {/* Social Login Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          style={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-3)', 
            marginBottom: 'var(--space-6)'
          }}
        >
          <button
            type="button"
            onClick={() => handleSocialLogin('google')}
            className="btn"
            style={{
              width: '100%',
              background: 'var(--surface-card)',
              border: '2px solid var(--color-neutral-300)',
              color: 'var(--color-neutral-700)',
              fontWeight: 'var(--font-weight-semibold)',
              borderRadius: 'var(--radius-button)',
              padding: 'var(--space-4) var(--space-6)',
              boxShadow: 'var(--shadow-button)',
              transition: 'all var(--transition-base)',
              backdropFilter: 'var(--backdrop-blur-light)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-primary-400)';
              e.currentTarget.style.background = 'var(--surface-primary)';
              e.currentTarget.style.boxShadow = 'var(--shadow-button-hover)';
              e.currentTarget.style.transform = 'var(--transform-scale-up)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-neutral-300)';
              e.currentTarget.style.background = 'var(--surface-card)';
              e.currentTarget.style.boxShadow = 'var(--shadow-button)';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#fbbc05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#ea4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="text-neutral-700 font-medium">Continue with Google</span>
          </button>
          
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <button
              type="button"
              onClick={() => handleSocialLogin('facebook')}
              className="btn"
              style={{
                flex: 1,
                background: 'var(--gradient-primary)',
                color: 'var(--color-neutral-0)',
                border: 'none',
                fontWeight: 'var(--font-weight-semibold)',
                borderRadius: 'var(--radius-button)',
                padding: 'var(--space-4) var(--space-6)',
                boxShadow: 'var(--shadow-primary)',
                transition: 'all var(--transition-base)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--gradient-primary-vibrant)';
                e.currentTarget.style.boxShadow = 'var(--shadow-primary-strong)';
                e.currentTarget.style.transform = 'var(--transform-lift)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--gradient-primary)';
                e.currentTarget.style.boxShadow = 'var(--shadow-primary)';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="font-medium">Facebook</span>
            </button>
            
            <button
              type="button"
              onClick={() => handleSocialLogin('apple')}
              className="btn"
              style={{
                flex: 1,
                background: 'var(--color-neutral-950)',
                color: 'var(--color-neutral-0)',
                border: 'none',
                fontWeight: 'var(--font-weight-semibold)',
                borderRadius: 'var(--radius-button)',
                padding: 'var(--space-4) var(--space-6)',
                boxShadow: 'var(--shadow-enterprise)',
                transition: 'all var(--transition-base)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-neutral-800)';
                e.currentTarget.style.boxShadow = 'var(--shadow-enterprise-hover)';
                e.currentTarget.style.transform = 'var(--transform-lift)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--color-neutral-950)';
                e.currentTarget.style.boxShadow = 'var(--shadow-enterprise)';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <span className="font-medium">Apple</span>
            </button>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          style={{
            position: 'relative',
            marginBottom: 'var(--space-6)'
          }}
        >
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center'
          }}>
            <div style={{
              width: '100%',
              borderTop: '1px solid var(--color-neutral-300)',
              opacity: 0.6
            }} />
          </div>
          <div style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <span style={{
              padding: '0 var(--space-4)',
              background: 'var(--surface-card)',
              color: 'var(--color-neutral-500)',
              fontSize: 'var(--font-size-sm)',
              fontWeight: 'var(--font-weight-medium)',
              backdropFilter: 'var(--backdrop-blur-light)'
            }}>Or continue with email</span>
          </div>
        </motion.div>

        {/* Login Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          onSubmit={handleSubmit}
          noValidate
        >
          {/* General Error */}
          <AnimatePresence>
            {errors.general && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg"
              >
                <div className="flex">
                  <svg className="w-5 h-5 text-red-400 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h3 className="text-sm font-medium text-red-800">
                      Sign in failed
                    </h3>
                    <p className="text-sm text-red-700 mt-1">
                      {errors.general}
                    </p>
                    {attemptCount >= 3 && (
                      <p className="text-xs text-red-600 mt-2">
                        <Link to="/forgot-password" className="underline hover:no-underline">
                          Forgot your password?
                        </Link>
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Email Field */}
          <div className="form-group">
            <label 
              htmlFor="email" 
              className="form-label"
              style={{
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-neutral-800)',
                marginBottom: 'var(--space-2)'
              }}
            >
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleInputChange('email')}
                className={`form-control ${
                  errors.email 
                    ? 'is-invalid' 
                    : ''
                }`}
                placeholder="Enter your email address"
                disabled={isLoading}
                style={{
                  fontSize: 'var(--font-size-base)',
                  fontWeight: 'var(--font-weight-normal)'
                }}
              />
              {errors.email && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="form-feedback form-feedback-invalid"
                >
                  {errors.email}
                </motion.div>
              )}
            </div>
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label 
              htmlFor="password" 
              className="form-label"
              style={{
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-neutral-800)',
                marginBottom: 'var(--space-2)'
              }}
            >
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleInputChange('password')}
                className={`form-control ${
                  errors.password 
                    ? 'is-invalid' 
                    : ''
                }`}
                placeholder="Enter your password"
                disabled={isLoading}
                style={{
                  fontSize: 'var(--font-size-base)',
                  fontWeight: 'var(--font-weight-normal)',
                  paddingRight: 'var(--space-12)'
                }}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                disabled={isLoading}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  bottom: 0,
                  display: 'flex',
                  alignItems: 'center',
                  paddingRight: 'var(--space-3)',
                  color: 'var(--color-neutral-500)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'color var(--transition-base)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-primary-600)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--color-neutral-500)';
                }}
              >
                {showPassword ? (
                  <EyeSlashIcon className="w-5 h-5" />
                ) : (
                  <EyeIcon className="w-5 h-5" />
                )}
              </button>
              {errors.password && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="form-feedback form-feedback-invalid"
                >
                  {errors.password}
                </motion.div>
              )}
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 'var(--space-6)'
          }}>
            <div className="form-check">
              <input
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleInputChange('rememberMe')}
                className="form-check-input"
                disabled={isLoading}
                id="rememberMe"
              />
              <label className="form-check-label" htmlFor="rememberMe">
                Remember me
              </label>
            </div>
            
            <Link 
              to="/forgot-password" 
              style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-primary-600)',
                fontWeight: 'var(--font-weight-semibold)',
                textDecoration: 'none',
                transition: 'color var(--transition-base)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-primary-700)';
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-primary-600)';
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn"
            style={{
              width: '100%',
              background: isLoading ? 'var(--color-primary-400)' : 'var(--gradient-cta)',
              color: 'var(--color-neutral-0)',
              border: 'none',
              fontWeight: 'var(--font-weight-bold)',
              fontSize: 'var(--font-size-base)',
              borderRadius: 'var(--radius-button)',
              padding: 'var(--space-4) var(--space-6)',
              boxShadow: isLoading ? 'var(--shadow-button)' : 'var(--shadow-accent)',
              transition: 'all var(--transition-base)',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1,
              minHeight: 'var(--touch-target-comfortable)'
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.background = 'var(--gradient-cta-hover)';
                e.currentTarget.style.boxShadow = 'var(--shadow-accent-strong)';
                e.currentTarget.style.transform = 'var(--transform-lift)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.currentTarget.style.background = 'var(--gradient-cta)';
                e.currentTarget.style.boxShadow = 'var(--shadow-accent)';
                e.currentTarget.style.transform = 'none';
              }
            }}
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
              'Sign In'
            )}
          </button>
        </motion.form>

        {/* Sign Up Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          style={{
            marginTop: 'var(--space-8)',
            textAlign: 'center'
          }}
        >
          <p style={{
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-neutral-600)',
            fontWeight: 'var(--font-weight-normal)'
          }}>
            Don't have an account?{' '}
            <Link 
              to="/register" 
              style={{
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-primary-600)',
                textDecoration: 'none',
                transition: 'color var(--transition-base)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-primary-700)';
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-primary-600)';
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              Sign up for free
            </Link>
          </p>
        </motion.div>

        {/* Security Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
          style={{
            marginTop: 'var(--space-6)',
            textAlign: 'center'
          }}
        >
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--surface-frosted)',
            border: '1px solid var(--color-neutral-200)',
            borderRadius: 'var(--radius-2xl)',
            backdropFilter: 'var(--backdrop-blur)',
            boxShadow: 'var(--shadow-trust-badge)'
          }}>
            <span style={{ fontSize: 'var(--font-size-sm)' }}>🔒</span>
            <p style={{
              fontSize: 'var(--font-size-xs)',
              color: 'var(--color-trust-green)',
              fontWeight: 'var(--font-weight-semibold)',
              margin: 0
            }}>
              Enterprise-grade security protection
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default LoginForTesting;