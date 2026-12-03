import { createBrowserRouter, type RouteObject } from "react-router";
import type { PageRoute } from "./page-route";
import { AppLayout } from "../AppLayout";

const modules = import.meta.glob<{ route?: PageRoute }>(
  "../pages/*/route.{tsx,ts}",
  { eager: true },
);

const pageRoutes = Object.entries(modules).map(([file, mod]) => {
  if (!mod.route) {
    throw new Error(`${file} precisa exportar "route"`);
  }
  return mod.route;
});

const toRoute = ({ layout: _layout, ...route }: PageRoute) =>
  route as RouteObject;

export const router = createBrowserRouter([
  ...pageRoutes.filter((r) => r.layout === "none").map(toRoute),
  {
    Component: AppLayout,
    children: pageRoutes.filter((r) => r.layout !== "none").map(toRoute),
  },
]);
