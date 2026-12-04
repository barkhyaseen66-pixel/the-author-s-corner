import { createFileRoute } from "@tanstack/react-router";
import { PlatformsPage } from "@/components/author-site";

export const Route = createFileRoute("/platforms")({
  head: () => ({
    meta: [
      { title: "Platforms | Find Filly Is Very Silly" },
      {
        name: "description",
        content: "Find official reading and book-platform links for Filly Is Very Silly by Christina Lyles.",
      },
      { property: "og:title", content: "Find Filly Is Very Silly" },
      {
        property: "og:description",
        content: "Official book and reader-platform details for Christina Lyles’s picture book.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlatformsPage,
});