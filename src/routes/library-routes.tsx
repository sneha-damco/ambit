import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { IRouteProps } from '../types/types';

const libraryRoute: React.FC<IRouteProps> = ({ auth, children }) => {
  const location = useLocation();

  const { isAuthenticated } = auth;
  const token = localStorage.getItem('token');

  if (isAuthenticated && token) {
    return (
      <div>
        <Navigate to='/library' replace state={{ from: location }} />
      </div>
    );
  }
  return <>{children || <Outlet />}</>;
};

export default libraryRoute;
