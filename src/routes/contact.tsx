import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/author-site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Christina Lyles | Filly Is Very Silly" },
      {
        name: "description",
        content: "Contact author Christina Lyles with reader messages and questions about Filly Is Very Silly.",
      },
      { property: "og:title", content: "Contact Christina Lyles" },
      {
        property: "og:description",
        content: "Get in touch with Christina Lyles, author of Filly Is Very Silly.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});