export const dynamic = "force-dynamic";
import ServicesPage from "./ServicesPage";
import { Metadata } from "next";
import connectToMongo from "@/lib/mongodb";
import Seo from "@/models/Seo";

export async function generateMetadata(): Promise<Metadata> {
  await connectToMongo();
  const seo = await Seo.findOne({ page: "services" });

  if (!seo) {
    return {
      title: "Our Services – Vienna Airport Transfers & Chauffeur Services | Royal Ride",
      description:
        "Explore Royal Ride’s premium Vienna Airport transfers, private chauffeur services, and city transportation solutions. Travel in comfort, safety, and luxury.",
      keywords: [
        "Vienna Airport Transfers",
        "Chauffeur Service Vienna",
        "City Transfers Vienna",
        "Luxury Taxi Vienna",
        "Royal Ride Services",
      ],
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        title:
          "Our Services – Vienna Airport Transfers & Chauffeur Services | Royal Ride",
        description:
          "Premium transportation services in Vienna including airport transfers and private chauffeur services.",
      },
      twitter: {
        card: "summary_large_image",
        title:
          "Our Services – Vienna Airport Transfers & Chauffeur Services | Royal Ride",
        description:
          "Luxury and reliable transportation services in Vienna.",
      },
    };
  }

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    robots: {
      index: seo.index,
      follow: seo.follow,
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

export default function Page() {
  return <ServicesPage />;
}