import React from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';

const FAQ: React.FC = () => {
  return (
    <>
      <Helmet><title>FAQ - Addhish</title></Helmet>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>
        <div className="text-center">
          <div className="text-6xl mb-4">❓</div>
          <p className="text-sm text-gray-500">This page is under development.</p>
        </div>
      </div>
    </>
  );
};
export default FAQ;