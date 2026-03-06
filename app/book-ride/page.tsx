// app/book-ride/page.tsx
export const dynamic = "force-dynamic";
import BookRideClient from "./BookRideClient";
import { Metadata } from "next";
import connectToMongo from "@/lib/mongodb";
import Seo from "@/models/Seo";

// Server-side function to fetch SEO metadata dynamically
export async function generateMetadata(): Promise<Metadata> {
  await connectToMongo();
  const seo = await Seo.findOne({ page: "book-ride" });

  // ✅ Default metadata for Our Fleet page
  if (!seo) {
    return {
      title: "Our Fleet – Luxury & Premium Vehicles | Royal Ride",
      description:
        "Explore Royal Ride’s premium fleet of luxury vehicles for Vienna Airport transfers and private transportation. Travel in comfort, safety, and style with our professional drivers.",
      keywords: [
        "Royal Ride Fleet",
        "Luxury Cars Vienna",
        "Premium Taxi Vienna",
        "Vienna Airport Transfer Cars",
        "Private Transfer Vehicles Vienna",
      ],
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        title: "Our Fleet – Luxury & Premium Vehicles | Royal Ride",
        description:
          "Discover our fleet of luxury and premium vehicles designed for comfortable and reliable Vienna Airport transfers.",
      },
      twitter: {
        card: "summary_large_image",
        title: "Our Fleet – Luxury & Premium Vehicles | Royal Ride",
        description:
          "Travel with Royal Ride’s premium fleet offering comfort, safety, and elegance in Vienna.",
      },
    };
  }

  // ✅ If SEO exists in DB
  return {
    title: seo.title || "Our Fleet – Luxury & Premium Vehicles | Royal Ride",
    description:
      seo.description ||
      "Explore Royal Ride’s premium fleet of luxury vehicles for Vienna Airport transfers and private transportation.",
    keywords: seo.keywords || [
      "Royal Ride Fleet",
      "Luxury Cars Vienna",
      "Premium Taxi Vienna",
    ],
    robots: {
      index: seo.index ?? true,
      follow: seo.follow ?? true,
    },
    openGraph: {
      title:
        seo.title || "Our Fleet – Luxury & Premium Vehicles | Royal Ride",
      description:
        seo.description ||
        "Discover Royal Ride’s luxury fleet for Vienna Airport transportation.",
    },
    twitter: {
      card: "summary_large_image",
      title:
        seo.title || "Our Fleet – Luxury & Premium Vehicles | Royal Ride",
      description:
        seo.description ||
        "Premium vehicles for comfortable and reliable airport transfers in Vienna.",
    },
  };
}

// Render the client component
export default function Page() {
  return <BookRideClient />;
}