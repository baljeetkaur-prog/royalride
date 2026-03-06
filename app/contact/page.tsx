// app/contact/page.tsx
export const dynamic = "force-dynamic"; 
import ContactPage from "./ContactPage";
import { Metadata } from "next";
import connectToMongo from "@/lib/mongodb";
import Seo from "@/models/Seo";

export async function generateMetadata(): Promise<Metadata> {
  await connectToMongo();
  const seo = await Seo.findOne({ page: "contact" });

  // ✅ Improved Default SEO
  if (!seo) {
    return {
      title: "Contact Royal Ride – Vienna Airport Transfer & Chauffeur Service",
      description:
        "Contact Royal Ride for professional Vienna Airport transfers, private chauffeur services, and luxury transportation solutions. Our team is available 24/7 to assist with bookings and inquiries.",
      keywords: [
        "Contact Royal Ride",
        "Vienna Airport Transfer Contact",
        "Chauffeur Service Vienna Contact",
        "Luxury Taxi Vienna",
        "Airport Transfer Support Vienna",
      ],
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        title:
          "Contact Royal Ride – Vienna Airport Transfer & Chauffeur Service",
        description:
          "Get in touch with Royal Ride for reliable Vienna Airport transfers and premium chauffeur services.",
      },
      twitter: {
        card: "summary_large_image",
        title:
          "Contact Royal Ride – Vienna Airport Transfer & Chauffeur Service",
        description:
          "Need assistance with your booking? Contact Royal Ride for luxury transportation in Vienna.",
      },
    };
  }

  return {
    title:
      seo.title ||
      "Contact Royal Ride – Vienna Airport Transfer & Chauffeur Service",
    description:
      seo.description ||
      "Contact Royal Ride for professional Vienna Airport transfers and premium chauffeur services.",
    keywords: seo.keywords || [
      "Contact Royal Ride",
      "Vienna Airport Transfer",
      "Chauffeur Service Vienna",
    ],
    robots: {
      index: seo.index ?? true,
      follow: seo.follow ?? true,
    },
    openGraph: {
      title:
        seo.title ||
        "Contact Royal Ride – Vienna Airport Transfer & Chauffeur Service",
      description:
        seo.description ||
        "Get in touch with Royal Ride for reliable Vienna transportation services.",
    },
    twitter: {
      card: "summary_large_image",
      title:
        seo.title ||
        "Contact Royal Ride – Vienna Airport Transfer & Chauffeur Service",
      description:
        seo.description ||
        "Premium airport transfers and chauffeur services in Vienna.",
    },
  };
}

export default function Page() {
  return <ContactPage />;
}