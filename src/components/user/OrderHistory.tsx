import React from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';

export interface OrderHistoryProps {
  // Add props as needed
}

const OrderHistory: React.FC<OrderHistoryProps> = () => {
  return (
    <>
      <Helmet>
        <title>Order History - Addhish</title>
        <meta name="description" content="View your past orders and order status" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Order History
          </h1>
          
          <div className="text-center">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Your Orders</h2>
            <p className="text-sm text-gray-500">
              This component is under development. Order history will be displayed here.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderHistory;