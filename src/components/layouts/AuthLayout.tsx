import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'framer-motion';
import Logo from '../common/logo';
import AddhishIcon from '../../assets/logo/addhishPictorialLogo-w.svg';

export const AuthLayout: React.FC = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f8fafc',
        position: 'relative'
      }}
    >
      <Helmet>
        <title>Authentication - Addhish</title>
        <meta name="description" content="Sign in to your Addhish account or create a new account" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Enhanced Background Pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        {/* Primary floating element */}
        <motion.div
          style={{
            position: 'absolute',
            top: '-10rem',
            right: '-10rem',
            width: '20rem',
            height: '20rem',
            borderRadius: '50%',
            background: 'var(--gradient-aurora)',
            opacity: 0.15,
            filter: 'blur(40px)'
          }}
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear'
          }}
        />

        {/* Secondary floating element */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: '-8rem',
            left: '-8rem',
            width: '18rem',
            height: '18rem',
            borderRadius: '50%',
            background: 'var(--gradient-premium)',
            opacity: 0.12,
            filter: 'blur(30px)'
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            x: [0, -15, 0],
            y: [0, 15, 0]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear'
          }}
        />

        {/* Accent floating element */}
        <motion.div
          style={{
            position: 'absolute',
            top: '30%',
            left: '10%',
            width: '12rem',
            height: '12rem',
            borderRadius: '50%',
            background: 'var(--gradient-accent)',
            opacity: 0.08,
            filter: 'blur(20px)'
          }}
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 30, 0],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>

      <div className="relative flex min-h-screen items-center justify-center p-4">
        {/* Left Side - Branding */}
        <div style={{
          display: 'none',
          position: 'relative',
          overflow: 'hidden',
          background: 'var(--gradient-hero-dark)',
          backdropFilter: 'var(--backdrop-blur)',
          borderRight: '1px solid rgba(255, 255, 255, 0.1)'
        }} className="lg:flex lg:w-1/2">
          {/* Enhanced Brand Pattern */}
          <div style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.08
          }}>
            <motion.div
              style={{
                position: 'absolute',
                top: '2.5rem',
                left: '2.5rem',
                width: '8rem',
                height: '8rem',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '50%',
                backdropFilter: 'var(--backdrop-blur-light)'
              }}
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: 'linear'
              }}
            />
            <motion.div
              style={{
                position: 'absolute',
                top: '10rem',
                left: '10rem',
                width: '6rem',
                height: '6rem',
                border: '2px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '50%',
                backdropFilter: 'var(--backdrop-blur-light)'
              }}
              animate={{
                rotate: [360, 0],
                scale: [1.1, 1, 1.1]
              }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: 'linear'
              }}
            />
            <motion.div
              style={{
                position: 'absolute',
                bottom: '10rem',
                left: '5rem',
                width: '5rem',
                height: '5rem',
                border: '2px solid rgba(255, 255, 255, 0.5)',
                borderRadius: '50%',
                backdropFilter: 'var(--backdrop-blur-light)'
              }}
              animate={{
                rotate: [0, 360],
                x: [0, 20, 0],
                y: [0, -20, 0]
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: 'linear'
              }}
            />
            <motion.div
              style={{
                position: 'absolute',
                bottom: '5rem',
                left: '15rem',
                width: '4rem',
                height: '4rem',
                border: '2px solid rgba(255, 255, 255, 0.6)',
                borderRadius: '50%',
                backdropFilter: 'var(--backdrop-blur-light)'
              }}
              animate={{
                rotate: [360, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'linear'
              }}
            />
          </div>

          {/* Enhanced Content */}
          <div style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 var(--space-12)',
            color: 'var(--color-neutral-0)',
            zIndex: 1
          }}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 style={{
                fontSize: 'var(--font-size-4xl)',
                fontFamily: 'var(--font-family-display)',
                fontWeight: 'var(--font-weight-black)',
                marginBottom: 'var(--space-6)',
                lineHeight: 'var(--line-height-tight)',
                letterSpacing: 'var(--letter-spacing-tight)',
                background: 'linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.8) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
              }}>
                Welcome to Addhish
              </h1>
              <p style={{
                fontSize: 'var(--font-size-xl)',
                color: 'rgba(255, 255, 255, 0.9)',
                marginBottom: 'var(--space-8)',
                lineHeight: 'var(--line-height-relaxed)',
                fontWeight: 'var(--font-weight-medium)',
                textShadow: '0 1px 4px rgba(0, 0, 0, 0.2)'
              }}>
                Your ultimate shopping destination. Discover amazing products,
                connect with trusted sellers, and enjoy a seamless shopping experience.
              </p>

              {/* Enhanced Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <motion.div
                  style={{ display: 'flex', alignItems: 'center' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div style={{
                    width: '2rem',
                    height: '2rem',
                    borderRadius: '50%',
                    background: 'var(--gradient-trust)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 'var(--space-4)',
                    boxShadow: 'var(--shadow-trust-badge)',
                    backdropFilter: 'var(--backdrop-blur)'
                  }}>
                    <svg style={{ width: '1rem', height: '1rem', color: 'white' }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: 'var(--font-size-base)',
                    fontWeight: 'var(--font-weight-semibold)'
                  }}>Millions of products</span>
                </motion.div>
                <motion.div
                  style={{ display: 'flex', alignItems: 'center' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div style={{
                    width: '2rem',
                    height: '2rem',
                    borderRadius: '50%',
                    background: 'var(--gradient-trust)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 'var(--space-4)',
                    boxShadow: 'var(--shadow-trust-badge)',
                    backdropFilter: 'var(--backdrop-blur)'
                  }}>
                    <svg style={{ width: '1rem', height: '1rem', color: 'white' }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: 'var(--font-size-base)',
                    fontWeight: 'var(--font-weight-semibold)'
                  }}>Fast & secure delivery</span>
                </motion.div>
                <motion.div
                  style={{ display: 'flex', alignItems: 'center' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <div style={{
                    width: '2rem',
                    height: '2rem',
                    borderRadius: '50%',
                    background: 'var(--gradient-trust)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 'var(--space-4)',
                    boxShadow: 'var(--shadow-trust-badge)',
                    backdropFilter: 'var(--backdrop-blur)'
                  }}>
                    <svg style={{ width: '1rem', height: '1rem', color: 'white' }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: 'var(--font-size-base)',
                    fontWeight: 'var(--font-weight-semibold)'
                  }}>24/7 customer support</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div style={{
          width: '100%',
          maxWidth: '900px',
          position: 'relative',
          margin: '0 auto',
          padding: 'var(--space-6) var(--space-4)',
          zIndex: 1
        }} className="mx-auto">
          <div style={{ width: '100%' }}>
            {/* Logo for mobile */}
            <div className="lg:hidden" style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
              <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
                <div style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  background: 'var(--gradient-primary)',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 'var(--space-3)',
                  boxShadow: 'var(--shadow-primary)',
                  backdropFilter: 'var(--backdrop-blur)'
                }}>
                  <img
                    src={AddhishIcon}
                    alt="Addhish"
                    className="footer-logo-icon"
                    width="32"
                    height="32"
                    loading="lazy"
                  />
                </div>
                <Logo text="Addhish" size="large" color="primary" className="hero-accent" />
              </Link>
            </div>

            {/* Enhanced Auth Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{
                background: 'var(--surface-glass-strong)',
                backdropFilter: 'var(--backdrop-blur-strong)',
                WebkitBackdropFilter: 'var(--backdrop-blur-strong)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 'var(--radius-3xl)',
                boxShadow: 'var(--shadow-glass-strong)',
                padding: 'var(--space-8)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Glass overlay effect */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)',
                pointerEvents: 'none'
              }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <Outlet />
              </div>
            </motion.div>

            {/* Enhanced Footer Links */}
            <div style={{
              marginTop: 'var(--space-8)',
              textAlign: 'center'
            }}>
              <p style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-neutral-600)',
                fontWeight: 'var(--font-weight-normal)',
                lineHeight: 'var(--line-height-relaxed)'
              }}>
                By continuing, you agree to our{' '}
                <Link
                  to="/terms"
                  style={{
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
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link
                  to="/privacy"
                  style={{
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
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;