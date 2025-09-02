import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isTokenExpired } from '../utils/functions';

interface ProtectedAdminRouteProps {
  auth?: {
    isAuthenticated: boolean;
    userInfo: { token: string };
  };
  allowedRoles: number[]; // Roles allowed to access this route
  children?: React.ReactNode;
}

const ProtectedAdminRoute: React.FC<ProtectedAdminRouteProps> = ({ allowedRoles, children }) => {
  const location = useLocation();
  const token = localStorage.getItem('token');

  let fetchRoles;

  if (token) {
    fetchRoles = JSON.parse(atob(token.split('.')[1]));
  }
  const userRoles: number[] = Array.isArray(fetchRoles?.roles) ? fetchRoles?.roles.map(Number) : [];

  const isAllowed = userRoles.some((role) => allowedRoles.includes(role));

  if (!token || isTokenExpired(token) || !isAllowed) {
    return <Navigate to='/login' replace state={{ from: location }} />;
  }

  return <>{children || <Outlet />}</>;
};

export default ProtectedAdminRoute;
