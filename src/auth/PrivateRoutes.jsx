import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function PrivateRoute() {
  const { user, loading } = useSelector((state) => state.auth); 
  
  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }
  return <Outlet />;
}
