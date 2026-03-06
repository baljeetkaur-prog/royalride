export const dynamic = "force-dynamic";
import AboutPage from './AboutPage';
import connectToMongo from '@/lib/mongodb';
import Seo from '@/models/Seo';
import { Metadata } from 'next';

// Server-side function to fetch SEO metadata dynamically
export async function generateMetadata(): Promise<Metadata> {
  await connectToMongo();
  const seo = await Seo.findOne({ page: 'about' });

  // ✅ Default SEO if not found in DB
  if (!seo) {
    return {
      title: "About Royal Ride – Premium Vienna Airport Transfer Service",
      description:
        "Learn more about Royal Ride, your trusted Vienna Airport transfer partner. We provide safe, luxury, and reliable transportation services with professional drivers and premium comfort.",
      keywords: [
        "About Royal Ride",
        "Vienna Airport Transfer Company",
        "Luxury Taxi Vienna",
        "Private Airport Transfer Vienna",
        "Professional Drivers Vienna",
      ],
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        title:
          "About Royal Ride – Premium Vienna Airport Transfer Service",
        description:
          "Discover Royal Ride’s mission, vision, and commitment to providing premium Vienna Airport transportation services.",
      },
      twitter: {
        card: "summary_large_image",
        title:
          "About Royal Ride – Premium Vienna Airport Transfer Service",
        description:
          "Trusted Vienna Airport transfer service offering comfort, punctuality, and professionalism.",
      },
    };
  }

  // ✅ If SEO exists in DB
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

// Render your client AboutPage component
export default function Page() {
  return <AboutPage />;
}