import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PermissionRoute({ children, require }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="p-4 text-center">Checking session...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const hasPermission = user.permissions.includes(require);

  if (!hasPermission) {
    return <div className="text-red-600 p-4">No access to this page</div>;
  }

  return children;
}
