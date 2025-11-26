import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Notification } from "../../utils/types";
import { v4 as uuid } from "uuid";
import type { RootState } from "../store";

type NotificationState = Notification[];
const initialState: NotificationState = [];

const notificationsSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    showNotification: {
      reducer(state, action: PayloadAction<Notification>) {
        state.push(action.payload);
      },
      prepare(notification: Omit<Notification, "id">) {
        return {
          payload: {
            ...notification,
            id: uuid(),
            duration:
              notification.duration ??
              Number(import.meta.env.VITE_NOTIFICATION_DISPLAY_TIME || 3000),
          },
        };
      },
    },
    hideNotification(state, action: PayloadAction<string>) {
      return state.filter((notification) => notification.id !== action.payload);
    },
    clearNotifications() {
      return [];
    },
  },
});

export const { showNotification, hideNotification, clearNotifications } =
  notificationsSlice.actions;

export const selectNotifications = (state: RootState) => state.notifications;

export type NotificationsAction = ReturnType<
  (typeof notificationsSlice.actions)[keyof typeof notificationsSlice.actions]
>;

export default notificationsSlice.reducer;
