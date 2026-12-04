import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/author-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Christina Lyles | Filly Is Very Silly" },
      {
        name: "description",
        content: "Meet Christina Lyles and discover Filly Is Very Silly, a playful picture book for little readers.",
      },
      { property: "og:title", content: "Christina Lyles | Filly Is Very Silly" },
      {
        property: "og:description",
        content: "Meet Filly, a lovable pup at the heart of Christina Lyles’s picture book.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
