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
    Calendar
}