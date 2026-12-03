import type { PageRoute } from "../../config/page-route";

export const route: PageRoute = {
  index: true,
  lazy: async () => ({ Component: (await import("./page")).default }),
};
