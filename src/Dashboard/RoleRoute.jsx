import { useState } from 'react';
import { Navigate } from 'react-router-dom';

function RoleRoute ({isLoggedIn, allowedRoles, children}) {
    const role = localStorage.getItem("role");

    if(!isLoggedIn) {
        return <Navigate to="/login" />;
    }

    if(!allowedRoles.includes(role)) {
        return <Navigate to="/unauthorized" />
    }
    return children;        

}

export default RoleRoute;