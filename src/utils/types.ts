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

export interface LoginInput {
  login: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  dailyCalorie: number;
}
