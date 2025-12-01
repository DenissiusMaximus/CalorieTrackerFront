import type { ActionCreatorWithoutPayload } from "@reduxjs/toolkit";
import type { RootState } from "../redux/store";
import { ActionStatus } from "../utils/types";
import { useAppDispatch, useAppSelector } from "./redux";
import { useEffect } from "react";

interface UseStatusEffectProps {
  selectStatus: (state: RootState) => ActionStatus;
  selectError?: (state: RootState) => string | null;
  resetAction: ActionCreatorWithoutPayload;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const useStatusEffect = ({
  selectStatus,
  selectError,
  resetAction,
  onSuccess,
  onError,
}: UseStatusEffectProps) => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectStatus);
  const error = useAppSelector(selectError ?? (() => null));

  useEffect(() => {
    if (status === ActionStatus.Success) {
      onSuccess?.();
      dispatch(resetAction());
    } else if (status === ActionStatus.Error) {
      onError?.(error as string);
      dispatch(resetAction());
    }
  }, [status, error, dispatch, resetAction, onSuccess, onError]);
};

export default useStatusEffect;
