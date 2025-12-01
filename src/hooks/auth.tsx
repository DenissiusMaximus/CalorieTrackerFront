import { useEffect } from "react";
import {
  refreshToken,
  selectAuthInitialized,
  selectAuthMutateStatus,
  selectIsAuthenticated,
  selectUser,
} from "../redux/slices/auth";
import { useAppDispatch, useAppSelector } from "./redux";
import { ActionStatus } from "../utils/types";

const useAuth = () => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isInitialized = useAppSelector(selectAuthInitialized);
  const user = useAppSelector(selectUser);
  const mutateStatus = useAppSelector(selectAuthMutateStatus);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isInitialized) {
      dispatch(refreshToken());
    }
  }, [dispatch, isInitialized]);

  const isLoading = !isInitialized || mutateStatus === ActionStatus.Loading;

  return {
    isAuthenticated,
    isLoading,
    user,
  };
};

export default useAuth;
