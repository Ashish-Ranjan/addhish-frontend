import React from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';

const ForgotPassword: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Reset Password - Addhish</title>
        <meta name="description" content="Reset your Addhish account password" />
      </Helmet>
      
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Reset Password
          </h1>
          
          <div className="text-center">
            <div className="text-6xl mb-4">🔑</div>
            <p className="text-sm text-gray-500">
              This component is under development. Password reset will be available here.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;