import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { IRouteProps } from '../types/types';

const SignUpRoute: React.FC<IRouteProps> = ({ auth, children }) => {
  const location = useLocation();

  const { isAuthenticated, userInfo } = auth;
  const token = localStorage.getItem('token');

  if (!isAuthenticated || !userInfo?.token || !token) {
    return <Navigate to='/signup' replace state={{ from: location }} />;
  }
  return <>{children || <Outlet />}</>;
};

export default SignUpRoute;
