import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    const isAuthenticated = true; // Mocked for now
    return isAuthenticated ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
