import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';

export interface OrderDetailsProps {
  // Add props as needed
}

const OrderDetails: React.FC<OrderDetailsProps> = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <>
      <Helmet>
        <title>Order Details - Addhish</title>
        <meta name="description" content="View detailed information about your order" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Order Details
          </h1>
          
          <div className="text-center">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Order #{id}</h2>
            <p className="text-sm text-gray-500">
              This component is under development. Order details will be displayed here.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderDetails;