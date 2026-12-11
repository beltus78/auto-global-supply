import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultPreload: "intent",
  });

  // Sends the query data fetched during server rendering to the browser, so pages hydrate
  // without refetching. Without it, useSuspenseQuery suspended on hydration and the page
  // content briefly disappeared (footer jumped up: CLS ~1.6 in Cloudflare Web Analytics).
  // wrapQueryClient: false because RootComponent already renders its own QueryClientProvider.
  setupRouterSsrQueryIntegration({ router, queryClient, wrapQueryClient: false });

  return router;
};
