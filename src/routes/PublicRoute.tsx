import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { IRouteProps } from '../types/types';

const PublicRoute: React.FC<IRouteProps> = ({ auth, children }) => {
  const location = useLocation();

  const { isAuthenticated } = auth;
  const token = localStorage.getItem('token');

  if (isAuthenticated && token) {
    return (
      <div>
        <Navigate to='/knowledge-source' replace state={{ from: location }} />
        {/* <Navigate to="/library" replace state={{ from: location }} /> */}
      </div>
    );
  }
  return <>{children || <Outlet />}</>;
};

export default PublicRoute;
