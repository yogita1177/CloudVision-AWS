import { Navigate } from "react-router-dom";

/**
 * ProtectedRoute ensures that only authenticated users
 * can access certain routes.
 */
export default function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem("access_token");

  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If token exists, allow access
  return children;
}
