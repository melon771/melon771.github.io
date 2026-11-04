import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import type { ParsedLocation } from "@tanstack/router-core";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // The landing page scrolls to its own sections, so the router must not
    // also restore a saved position for a hashed landing URL.
    scrollRestoration: ({ location }: { location: ParsedLocation }) =>
      !(location.pathname === "/" && location.hash),
    defaultPreloadStaleTime: 0,
  });

  return router;
};
