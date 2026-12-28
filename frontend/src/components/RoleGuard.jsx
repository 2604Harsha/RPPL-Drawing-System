import { Navigate } from "react-router-dom";

export default function RoleGuard({ allowedRoles, children }) {
  const token = sessionStorage.getItem("dms_access_token");
  const user = JSON.parse(sessionStorage.getItem("dms_user") || "null");

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  return children;
}