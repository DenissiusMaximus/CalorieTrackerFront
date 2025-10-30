import type { RouteObject } from "react-router";

export type AppRouteObject = RouteObject & {
  handle?: {
    enableAnimation?: boolean;
  };
  children?: AppRouteObject[];
};

export enum ModalId {
  AddMealEntry,
  AddMealType,
  EditMealType,
  AddFood,
  Calendar,
  DeleteAccount,
}

export enum DateRanges {
  Day = "Day",
  Week = "Week",
  Month = "Month",
  Year = "Year",
  All = "All",
}

export interface GraphQLResponse<T> {
  data: T;
  errors?: any[];
}

export interface User {
  id: string;
  login: string;
  dailyCalorie: number;
}

export interface AuthResponse {
  user: User;
  login: string;
  accessToken: string;
  refreshToken: string;
}

export interface LoginGraphQLResponse {
  user: {
    login: AuthResponse;
  };
}

export interface RefreshTokenGraphQLResponse {
  user: {
    refreshToken: string;
  };
}

export interface RegisterGraphQLResponse {
  user: {
    registration: AuthResponse;
  };
}

export interface LoginExistsGraphQLResponse {
  user: {
    loginExists: boolean;
  };
}

export interface LoginInput {
  login: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  dailyCalorie: number;
}
