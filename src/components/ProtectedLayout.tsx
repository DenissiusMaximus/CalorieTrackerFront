import useAuth from "../hooks/auth";
import { Navigate, Outlet, useLocation } from "react-router";
import Loader from "./Loader";

interface ProtectedLayoutProps {
  needAuth?: boolean;
}

const ProtectedLayout = ({ needAuth = true }: ProtectedLayoutProps) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading && needAuth) {
    return <Loader />;
  }

  if (!isLoading && !isAuthenticated && needAuth) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!needAuth && isAuthenticated) {
    const state = location.state as { from?: Location } | undefined;
    const from = state?.from?.pathname || "/";

    return <Navigate to={from} replace />;
  }

  return <Outlet />;
};

export default ProtectedLayout;
