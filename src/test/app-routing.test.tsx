import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("includes every requested author-site page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const requestedPages = [
      "/",
      "/about-the-author",
      "/about-the-book",
      "/blog",
      "/platforms",
      "/contact",
    ];

    for (const path of requestedPages) {
      expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });

  it("does not provide shopping or checkout pages", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const shoppingPages = ["/shop", "/cart", "/checkout"];

    for (const path of shoppingPages) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(rootRouteId);
    }
  });
});
