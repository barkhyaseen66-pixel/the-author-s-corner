import { createFileRoute } from "@tanstack/react-router";
import { AboutAuthorPage } from "@/components/author-site";

export const Route = createFileRoute("/about-the-author")({
  head: () => ({
    meta: [
      { title: "About Christina Lyles | Author of Filly Is Very Silly" },
      {
        name: "description",
        content: "Get to know Christina Lyles, author of the playful picture book Filly Is Very Silly.",
      },
      { property: "og:title", content: "About Christina Lyles" },
      {
        property: "og:description",
        content: "Meet the author behind Filly Is Very Silly, a warm-hearted picture book for young readers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutAuthorPage,
});