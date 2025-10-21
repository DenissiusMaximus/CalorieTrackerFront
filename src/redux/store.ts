import { configureStore } from '@reduxjs/toolkit'
import {mainReducer} from "./slice.ts";

export function configureAppStore() {
    const store = configureStore({
        reducer: mainReducer,
    });
    return store;
}

export type RootState = ReturnType<typeof store.getState>;

export const store = configureAppStore();