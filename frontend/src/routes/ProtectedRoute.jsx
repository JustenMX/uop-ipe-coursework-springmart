/* eslint-disable react/prop-types */
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();

  if (!token) {
    // Not authenticated — redirect to login
    return <Navigate to="/authenticate" replace />;
  }

  // Authenticated — allow access
  return children;
};

export default ProtectedRoute;
