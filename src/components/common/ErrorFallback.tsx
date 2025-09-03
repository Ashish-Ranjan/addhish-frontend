import React from 'react';
import { motion } from 'framer-motion';

interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

export const ErrorFallback: React.FC<ErrorFallbackProps> = ({ 
  error, 
  resetErrorBoundary 
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center"
      >
        {/* Error Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-16 h-16 bg-error-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <svg 
            className="w-8 h-8 text-error-600" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.734-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" 
            />
          </svg>
        </motion.div>

        <h1 className="text-2xl font-bold text-neutral-900 mb-4">
          Oops! Something went wrong
        </h1>
        
        <p className="text-neutral-600 mb-6">
          We're sorry, but something unexpected happened. Don't worry, 
          our team has been notified and is working on a fix.
        </p>

        {/* Error Details (only show in development) */}
        {process.env.NODE_ENV === 'development' && (
          <details className="mb-6 text-left">
            <summary className="cursor-pointer text-sm text-error-600 font-medium mb-2">
              Error Details (Development Only)
            </summary>
            <pre className="text-xs bg-neutral-100 p-3 rounded-lg overflow-auto text-neutral-800">
              {error.message}
              {error.stack && `\n\n${error.stack}`}
            </pre>
          </details>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={resetErrorBoundary}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Try Again
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.location.href = '/'}
            className="flex-1 bg-neutral-200 hover:bg-neutral-300 text-neutral-800 px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Go Home
          </motion.button>
        </div>

        {/* Support Contact */}
        <p className="text-sm text-neutral-500 mt-6">
          Need help?{' '}
          <a 
            href="/contact" 
            className="text-primary-600 hover:text-primary-700 underline"
          >
            Contact Support
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default ErrorFallback;