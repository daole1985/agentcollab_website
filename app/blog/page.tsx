import type { Metadata } from "next";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Blog | Agentcollab",
  description:
    "Explore insights, guides, and updates on AI automation, workflows, and intelligent business operations.",
  keywords: ["blog", "AI automation", "workflows", "agentcollab"],
  openGraph: {
    title: "Blog | Agentcollab",
    description:
      "Explore insights, guides, and updates on AI automation, workflows, and intelligent business operations.",
    url: "https://agentcollab.ai/blog",
    type: "website",
  },
};

export default function BlogPage() {
  return <BlogClient />;
}
