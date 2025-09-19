import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Cookies from 'universal-cookie';
import { jwtDecode } from 'jwt-decode';

const ProtectedRoute = ({ allowedRole }) => {
    const cookies = new Cookies();
    const token = cookies.get('token'); // or your cookie key

    if (!token) return <Navigate to="/" />;

    try {
        const decoded = jwtDecode(token);
        if (decoded.userType === allowedRole) {
            return <Outlet />;
        } else {
            return <Navigate to="/" />;
        }
    } catch (error) {
        return <Navigate to="/" />;
    }
};

export default ProtectedRoute;
