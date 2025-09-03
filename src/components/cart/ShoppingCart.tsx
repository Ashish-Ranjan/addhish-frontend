import React from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import LoadingSpinner from '../common/LoadingSpinner';

export interface ShoppingCartProps {
  // Add props as needed
}

const ShoppingCart: React.FC<ShoppingCartProps> = () => {
  return (
    <>
      <Helmet>
        <title>Shopping Cart - Addhish</title>
        <meta name="description" content="Review and manage items in your shopping cart" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Shopping Cart
          </h1>
          
          <div className="text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Your Cart</h2>
            <p className="text-sm text-gray-500">
              This component is under development. Cart items will be displayed here.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShoppingCart;