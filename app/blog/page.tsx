// app/blog/page.tsx
export const dynamic = "force-dynamic";
import BlogPage from "./BlogPage"; // your client component
import { Metadata } from "next";
import connectToMongo from "@/lib/mongodb";
import Seo from "@/models/Seo";

// Server-side SEO metadata
export async function generateMetadata(): Promise<Metadata> {
  await connectToMongo();
  const seo = await Seo.findOne({ page: "blog" });

  if (!seo) {
    return {
      title: "Our Blog",
      description: "Read the latest articles, news, and updates from Royal Ride.",
      robots: { index: true, follow: true },
      openGraph: {
        title: "Our Blog",
        description: "Read the latest articles, news, and updates from Royal Ride.",
      },
      twitter: {
        card: "summary_large_image",
        title: "Our Blog",
        description: "Read the latest articles, news, and updates from Royal Ride.",
      },
    };
  }

  return {
    title: seo.title || "Our Blog",
    description: seo.description || "Read the latest articles, news, and updates from Royal Ride.",
    keywords: seo.keywords || "",
    robots: {
      index: seo.index ?? true,
      follow: seo.follow ?? true,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

// Server renders this wrapper, which then renders the client component
export default function Page() {
  return <BlogPage />;
}