import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { RootState } from '../store/store';

interface ProtectedRouteProps {
  allowedRoles: number[];
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const user = useSelector((state: RootState) => state.login.user);
  const userRoles: number[] = Array.isArray(user?.role) ? user.role.map(Number) : [];

  const isAllowed = userRoles.some((role) => allowedRoles.includes(role));

  return isAllowed ? <Outlet /> : <Navigate to='/' replace />;
};

export default ProtectedRoute;
