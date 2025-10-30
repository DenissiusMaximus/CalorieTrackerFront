import { useEffect } from "react";
import {
  refreshToken,
  selectAuthLoading,
  selectIsAuthenticated,
  selectUser,
} from "../redux/slices/auth";
import { useAppDispatch, useAppSelector } from "./redux";

const useAuth = () => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectUser);
  const isLoading = useAppSelector(selectAuthLoading);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isAuthenticated) {
      dispatch(refreshToken());
    }
  }, [dispatch]);

  return { isAuthenticated, user, isLoading };
};

export default useAuth;
