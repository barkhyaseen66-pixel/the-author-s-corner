import { createFileRoute } from "@tanstack/react-router";
import { AboutBookPage } from "@/components/author-site";

export const Route = createFileRoute("/about-the-book")({
  head: () => ({
    meta: [
      { title: "About the Book | Filly Is Very Silly by Christina Lyles" },
      {
        name: "description",
        content: "Explore Filly Is Very Silly, Christina Lyles’s picture book about a playful pup, friendship, and caring for a pet.",
      },
      { property: "og:title", content: "About Filly Is Very Silly" },
      {
        property: "og:description",
        content: "A lively pup, a caring friend, and a memorable day in Christina Lyles’s picture book.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutBookPage,
});