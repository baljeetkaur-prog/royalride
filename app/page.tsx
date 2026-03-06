export const dynamic = "force-dynamic";
import Image from "next/image";
import CarouselComponent from "./components/Carousel";
import AboutSection from "./components/AboutSection";
import Taxisection from "./components/Taxisection";
import ProcessSection from "./components/ProcessSection";
import BookingFormHome from "./components/BookingFormHome";
import ServicesSection from "./components/ServicesSection";
import TestimonialSection from "./components/TestimonialSection";
import BlogSection from "./components/BlogSection";
import FAQSection from "./components/FAQsection";
import CtaSection from "./components/CtaSection";
import connectToMongo from "@/lib/mongodb";
import Seo from "@/models/Seo";
import ServicesHome from "./components/ServicesHome";
export async function generateMetadata() {
  await connectToMongo();

  const seo = await Seo.findOne({ page: "home" });

if (!seo) {
  return {
    title: "Royal Ride – Vienna Airport Transfer & Premium Transportation Service",
    description:
      "Royal Ride offers reliable and luxury Vienna Airport transfers with professional drivers, comfortable vehicles, and on-time service. Book your premium airport transfer in Vienna today.",
    keywords: [
      "Vienna Airport Transfer",
      "Vienna Airport Transportation",
      "Airport Transfer Vienna",
      "Private Airport Transfer Vienna",
      "Luxury Airport Transfer Vienna",
      "Vienna Airport Ride",
    ],
    robots: {
      index: true,
      follow: true,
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
  };
}
export default function Home() {
  return (
    <main>
      {/* Hero Section Placeholder */}
       <>
      <CarouselComponent />
      <AboutSection/>
      <Taxisection/>
      <ServicesHome/>
      <ProcessSection/>
      <BookingFormHome/>
      <ServicesSection/>
      <TestimonialSection/>
      <BlogSection/>
      <FAQSection/>
      <CtaSection/>
    </>

    </main>
  );
}
