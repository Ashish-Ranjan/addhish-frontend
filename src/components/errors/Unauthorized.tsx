import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';

const Unauthorized: React.FC = () => {
  return (
    <>
      <Helmet><title>Unauthorized - Addhish</title></Helmet>
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-9xl mb-4">🚫</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">401 - Unauthorized</h1>
          <p className="text-gray-600 mb-8">You don't have permission to access this page.</p>
          <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Go Home
          </Link>
        </div>
      </div>
    </>
  );
};
export default Unauthorized;