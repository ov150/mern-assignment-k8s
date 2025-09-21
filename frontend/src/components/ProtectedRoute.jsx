import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children , adminOnly = false}) {
  const token = useSelector((state) => state.token);
  const user = useSelector((state) => state.user);
  
  if (!token) return <Navigate to="/login" replace />;

  if (adminOnly && user?.role !== "ADMIN") {
    return <p> Access Denied. Admins only.</p>;
  }
  return children;
}
