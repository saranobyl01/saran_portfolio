import { createFileRoute } from "@tanstack/react-router";

import { PortfolioPage } from "@/components/portfolio/PortfolioPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saran Krishna - Full-Stack AI Engineer & Solutions Architect" },
      {
        name: "description",
        content: "Saran Krishna engineers full-stack products, applied AI systems, enterprise applications, and the infrastructure that supports them.",
      },
      { property: "og:title", content: "Saran Krishna - Full-Stack AI Engineer & Solutions Architect" },
      {
        property: "og:description",
        content: "Full-stack engineering, applied AI, enterprise systems, and cloud infrastructure—connected into complete solutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});