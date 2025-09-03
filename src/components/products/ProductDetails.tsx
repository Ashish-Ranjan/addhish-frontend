import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import LoadingSpinner from '../common/LoadingSpinner';

export interface ProductDetailsProps {
  // Add props as needed
}

const ProductDetails: React.FC<ProductDetailsProps> = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <>
      <Helmet>
        <title>Product Details - Addhish</title>
        <meta name="description" content="View detailed information about this product" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Product Details
          </h1>
          
          <div className="text-center">
            <LoadingSpinner size="large" text="Loading product details..." />
            <p className="text-gray-600 mt-4">
              Product ID: {id}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              This component is under development. Full product details will be displayed here.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;