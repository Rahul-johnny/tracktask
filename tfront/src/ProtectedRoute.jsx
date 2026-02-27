import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, Roles }) {

  const token = localStorage.getItem("userDetails");

  if (!token) {
    return <Navigate to="/login" />;
  }

  const payload = JSON.parse(atob(token.split(".")[1]));

  if (Roles && !Roles.includes(payload.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}

export default ProtectedRoute;