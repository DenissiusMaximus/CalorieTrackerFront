import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  ActionStatus,
  StatisticsType,
  type Statistics,
  type StatusState,
} from "../../utils/types";
import type { RootState } from "../store";

interface StatisticsState extends StatusState {
  statistics: Statistics[];
}

const initialState: StatisticsState = {
  statistics: [],
  fetchStatus: ActionStatus.Idle,
  mutateStatus: ActionStatus.Idle,
  error: null,
};

const statisticsSlice = createSlice({
  name: "statistics",
  initialState,
  reducers: {
    fetchStatistics(state, _action: PayloadAction<StatisticsType>) {
      state.fetchStatus = ActionStatus.Loading;
      state.error = null;
    },
    fetchStatisticsFulfilled(state, action: PayloadAction<Statistics[]>) {
      state.fetchStatus = ActionStatus.Success;
      state.statistics = action.payload;
      state.error = null;
    },
    fetchStatisticsRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    resetFetchStatus(state) {
      state.fetchStatus = ActionStatus.Idle;
      state.error = null;
    },
    resetMutateStatus(state) {
      state.mutateStatus = ActionStatus.Idle;
      state.error = null;
    },
  },
});

export const {
  fetchStatistics,
  fetchStatisticsFulfilled,
  fetchStatisticsRejected,
  resetFetchStatus,
  resetMutateStatus,
} = statisticsSlice.actions;

export type StatisticsAction = ReturnType<
  (typeof statisticsSlice.actions)[keyof typeof statisticsSlice.actions]
>;

export const selectStatistics = (state: RootState) =>
  state.statistics.statistics;
export const selectStatisticsFetchStatus = (state: RootState) =>
  state.statistics.fetchStatus;
export const selectStatisticsMutateStatus = (state: RootState) =>
  state.statistics.mutateStatus;

export default statisticsSlice.reducer;
