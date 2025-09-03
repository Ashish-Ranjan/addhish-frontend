import React from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';

const About: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About Us - Addhish</title>
        <meta name="description" content="Learn more about Addhish and our mission" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">About Us</h1>
          <div className="text-center">
            <div className="text-6xl mb-4">🏢</div>
            <p className="text-sm text-gray-500">
              This page is under development. About us content will be displayed here.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;