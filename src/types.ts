import type { RouteObject } from "react-router";

export type AppRouteObject = RouteObject & {
  handle?: {
    enableAnimation?: boolean;
  };
  children?: AppRouteObject[];
};
