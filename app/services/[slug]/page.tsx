import { notFound } from "next/navigation";
import Link from "next/link";
import React from "react";
import { FaHeadset } from "react-icons/fa";
import "../Services.css";
import ServiceContactForm from "./ServiceContactForm";


const servicesData: Record<string, any> = {
  "vienna-airport-transfers": {
    title: "Vienna Airport Transfers",
    description:
      "Book professional Vienna Airport transfers with Royal Ride. Enjoy punctual pick-ups, luxury vehicles, flight tracking, and 24/7 customer support for a stress-free travel experience.",

    details:
      "Our Vienna Airport Transfer service provides reliable, punctual, and comfortable transportation to and from Vienna International Airport. Whether you are traveling for business or leisure, we ensure a smooth and stress-free journey with professional chauffeurs and premium vehicles. We monitor flight arrivals in real-time to adjust pick-up times accordingly, guaranteeing timely service even in case of delays. With spacious interiors, modern amenities, and personalized assistance, Royal Ride delivers a first-class airport transportation experience designed around your comfort, safety, and convenience.",

    keywords:
      "Vienna Airport Transfer, Airport Transfer Vienna, Vienna Airport Transportation, Luxury Airport Taxi Vienna, Private Airport Transfer Vienna, Royal Ride Vienna",
  },

  "chauffeur-services": {
    title: "Private Chauffeur Services in Vienna",
    description:
      "Experience premium chauffeur services in Vienna with Royal Ride. Ideal for corporate travel, VIP clients, weddings, and executive transportation with professional drivers and luxury cars.",

    details:
      "Our Private Chauffeur Services in Vienna offer a refined and elegant travel experience tailored to your needs. Whether you require executive transportation for business meetings, VIP guest transfers, special events, or wedding transportation, our professional chauffeurs deliver discretion, punctuality, and exceptional service. Travel in high-end vehicles equipped with premium features that ensure maximum comfort and safety. Royal Ride combines professionalism, luxury, and reliability to provide an exclusive transportation solution for individuals and corporate clients alike.",

    keywords:
      "Chauffeur Service Vienna, Private Chauffeur Vienna, Executive Car Service Vienna, VIP Transportation Vienna, Luxury Car with Driver Vienna, Royal Ride Chauffeur",
  },

  "city-transfers": {
    title: "City Transfers in Vienna",
    description:
      "Safe and efficient city transfers in Vienna with Royal Ride. Perfect for business meetings, sightseeing tours, and daily commutes with modern vehicles and professional drivers.",

    details:
      "Royal Ride’s City Transfer service ensures efficient and comfortable transportation throughout Vienna and surrounding areas. Whether you need a ride for business appointments, hotel transfers, sightseeing tours, or daily commuting, our experienced drivers guarantee a safe and punctual journey. Our modern fleet of well-maintained vehicles offers a smooth ride, while flexible pick-up and drop-off options provide maximum convenience. With a focus on reliability, professionalism, and customer satisfaction, our city transfer service makes urban travel simple and stress-free.",

    keywords:
      "City Transfers Vienna, Vienna Taxi Service, Private City Ride Vienna, Urban Transportation Vienna, Business Travel Vienna, Royal Ride City Transfer",
  },
};

// ---------------- Dynamic Metadata ----------------
export async function generateMetadata({ params }: any) {
  const resolvedParams = await params; // unwrap promise
  const slug = resolvedParams.slug;

  const service = servicesData[slug];
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | Royal Ride`,
    description: service.description,
    keywords: service.keywords,
    openGraph: {
      title: service.title,
      description: service.description,
      url: `https://yourdomain.com/services/${slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
    },
  };
}

// ---------------- Page Component ----------------
export default async function ServiceDetailPage({ params }: any) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const currentService = servicesData[slug];
  if (!currentService) return notFound();

  const otherServices = Object.entries(servicesData)
    .filter(([s]) => s !== slug)
    .map(([s, service]) => ({ slug: s, ...service }));

  return (
    <>
      {/* Banner */}
      <section className="servicemainsec-banner">
        <div className="servicemainsec-overlay">
          <div className="servicemainsec-banner-content">
            <h1>{currentService.title}</h1>
            <p className="servicemainsec-breadcrumb">
              <Link href="/">Home</Link> &gt;&gt;
              <Link href="/services">Services</Link> &gt;&gt;
              <span>{currentService.title}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Service Details + Contact Form */}
      <section className="servicemainsec-content-section">
        <div className="servicemainsec-content-container">
          <div className="servicemainsec-text-left">
            <p className="servicemainsec-small-title">Our Services</p>
            <h2 className="servicemainsec-big-title">{currentService.title}</h2>
            <p className="servicemainsec-paragraph">{currentService.details}</p>
            <div className="servicemainsec-support-box">
              <div className="servicemainsec-support-icon"><FaHeadset /></div>
              <div className="servicemainsec-support-text">
               <p className="servicemainsec-support-title">24/7 Customer Assistance</p>
      <p className="servicemainsec-support-number">+43-6645211316</p>
              </div>
            </div>
          </div>

          {/* Client-side Contact Form */}
          <ServiceContactForm />
        </div>
      </section>

      {/* Other Services */}
      <section className="servicemainsec-cards-section">
        <div className="servicemainsec-cards-header">
    <p className="servicemainsec-small-title">Explore More Services</p>
<h2 className="servicemainsec-big-title">
  Discover Our Other Premium Travel Solutions
</h2>
        </div>
        <div className="servicemainsec-cards-container">
          {otherServices.map((service) => (
            <div key={service.slug} className="servicemainsec-card">
              <img
                src={`/images/${
                  service.slug === "vienna-airport-transfers"
                    ? "service1.png"
                    : service.slug === "chauffeur-services"
                    ? "service2.png"
                    : "service3.png"
                }`}
                alt={service.title}
                className="servicemainsec-card-img"
              />
              <div className="servicemainsec-card-content">
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                <button className="servicemainsec-card-button">
                  <Link href={`/services/${service.slug}`}>Read More</Link>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="servicemainsec-cta-section">
        <div className="servicemainsec-cta-container">
          <img
            src="/images/service_cta_section.png"
            alt="Book Your Ride"
            className="servicemainsec-cta-img"
          />
    <div className="servicemainsec-cta-overlay">
  <h2>Ready for a Premium Travel Experience?</h2>
  <p>
    Reserve your Vienna Airport transfer or private chauffeur service today 
    and travel in comfort, elegance, and complete peace of mind.
  </p>

  <Link href="/find-ride">
    <button className="servicemainsec-cta-button">
      Book Your Ride Now
    </button>
  </Link>
</div>
        </div>
      </section>
    </>
  );
}