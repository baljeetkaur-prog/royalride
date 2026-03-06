// app/find-ride/page.tsx
export const dynamic = "force-dynamic"; 
import FindRideForm from "./FindRideForm";
import { Metadata } from "next";
import connectToMongo from "@/lib/mongodb";
import Seo from "@/models/Seo";

export async function generateMetadata(): Promise<Metadata> {
  await connectToMongo();
  const seo = await Seo.findOne({ page: "find-ride" });

  // ✅ Strong Booking Page Default SEO
  if (!seo) {
    return {
      title:
        "Book Vienna Airport Transfer – Reserve Your Luxury Ride | Royal Ride",
      description:
        "Book your Vienna Airport transfer or private chauffeur service with Royal Ride. Fast confirmation, professional drivers, luxury vehicles, and 24/7 support for a seamless travel experience.",
      keywords: [
        "Book Vienna Airport Transfer",
        "Reserve Airport Taxi Vienna",
        "Luxury Chauffeur Booking Vienna",
        "Private Airport Transfer Vienna",
        "Royal Ride Booking",
      ],
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        title:
          "Book Vienna Airport Transfer – Reserve Your Luxury Ride | Royal Ride",
        description:
          "Reserve your premium Vienna Airport transfer online. Comfortable, reliable, and professional transportation service.",
      },
      twitter: {
        card: "summary_large_image",
        title:
          "Book Vienna Airport Transfer – Reserve Your Luxury Ride | Royal Ride",
        description:
          "Secure your luxury airport transfer or chauffeur service in Vienna today.",
      },
    };
  }

  return {
    title:
      seo.title ||
      "Book Vienna Airport Transfer – Reserve Your Luxury Ride | Royal Ride",
    description:
      seo.description ||
      "Book your Vienna Airport transfer or private chauffeur service with Royal Ride.",
    keywords: seo.keywords || [
      "Vienna Airport Transfer Booking",
      "Airport Taxi Vienna",
      "Chauffeur Service Vienna",
    ],
    robots: {
      index: seo.index ?? true,
      follow: seo.follow ?? true,
    },
    openGraph: {
      title:
        seo.title ||
        "Book Vienna Airport Transfer – Reserve Your Luxury Ride | Royal Ride",
      description:
        seo.description ||
        "Reserve your premium airport transfer in Vienna with ease.",
    },
    twitter: {
      card: "summary_large_image",
      title:
        seo.title ||
        "Book Vienna Airport Transfer – Reserve Your Luxury Ride | Royal Ride",
      description:
        seo.description ||
        "Luxury airport transfer and chauffeur booking in Vienna.",
    },
  };
}

export default function Page() {
  return <FindRideForm />;
}