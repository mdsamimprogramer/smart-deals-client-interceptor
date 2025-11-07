import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../context/AuthContext";

const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading) {
        return <span className="loading loading-spinner text-success"></span>;
    }

    if (user) {
        return children;
    }

    return <Navigate to="/register" state={{ from: location }} replace />;
};

export default PrivateRoute;
