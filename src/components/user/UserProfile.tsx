import React from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';

export interface UserProfileProps {
  // Add props as needed
}

const UserProfile: React.FC<UserProfileProps> = () => {
  return (
    <>
      <Helmet>
        <title>My Profile - Addhish</title>
        <meta name="description" content="Manage your profile and account settings" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            My Profile
          </h1>
          
          <div className="text-center">
            <div className="text-6xl mb-4">👤</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">User Profile</h2>
            <p className="text-sm text-gray-500">
              This component is under development. Profile management will be available here.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfile;