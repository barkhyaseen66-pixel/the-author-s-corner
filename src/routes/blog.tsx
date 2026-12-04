import { createFileRoute } from "@tanstack/react-router";
import { BlogPage } from "@/components/author-site";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog | Notes from Filly’s World" },
      {
        name: "description",
        content: "Story-time moments, book notes, and kind reminders from Christina Lyles’s Filly Is Very Silly.",
      },
      { property: "og:title", content: "Notes from Filly’s World" },
      {
        property: "og:description",
        content: "Read story notes and little-reader ideas inspired by Filly Is Very Silly.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogPage,
});