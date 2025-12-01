import { useEffect } from "react";
import {
  refreshToken,
  selectAuthInitialized,
  selectAuthMutateStatus,
  selectIsAuthenticated,
} from "../redux/slices/auth";
import { useAppDispatch, useAppSelector } from "./redux";
import { ActionStatus } from "../utils/types";
import { selectUser } from "../redux/slices/user";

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
