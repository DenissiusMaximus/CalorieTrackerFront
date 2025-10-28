import useAuth from "../hooks/auth";
import { Navigate, Outlet } from "react-router";
import Loader from "./Loader";

interface ProtectedLayoutProps {
  needAuth?: boolean;
}

const ProtectedLayout = ({ needAuth = true }: ProtectedLayoutProps) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading && needAuth) {
    return <Loader />;
  }

  if (!isAuthenticated && needAuth) {
    return <Navigate to="/login" replace />;
  }

  if (isAuthenticated && !needAuth) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedLayout;
