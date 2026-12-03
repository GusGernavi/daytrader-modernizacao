import type { RouteObject } from "react-router";

export type PageRoute = RouteObject & {
  /** 'app' = dentro do layout com menu (padrão); 'none' = tela cheia, ex.: login */
  layout?: "app" | "none";
};
