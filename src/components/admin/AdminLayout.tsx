import React from 'react';
import { Outlet } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  return (
    <div className="admin-layout">
      <div className="bg-gray-800 text-white p-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      </div>
      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
};
export default AdminLayout;