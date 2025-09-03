import React from 'react';
import { Outlet } from 'react-router-dom';

interface ProtectedAdminRouteProps {
  auth?: {
    isAuthenticated: boolean;
    userInfo: { token: string };
  };
  allowedRoles: number[]; // Not used anymore
  children?: React.ReactNode;
}

const ProtectedAdminRoute: React.FC<ProtectedAdminRouteProps> = ({ allowedRoles, children }) => {
  // ✅ No authentication checks - always allow access
  return <>{children || <Outlet />}</>;
};

export default ProtectedAdminRoute;
