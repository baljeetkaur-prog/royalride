"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useRouter } from "next/navigation"; // <-- import router
import { FaCalendarCheck, FaRoute, FaPlaneDeparture, FaCarSide } from "react-icons/fa";
import "./ServiceSection.css";

const services = [
  {
    icon: <FaCalendarCheck />,
    title: "Easy Online Booking",
    desc: "Book your rides in seconds, anytime, anywhere.",
  },
  {
    icon: <FaRoute />,
    title: "Fast City Transfers",
    desc: "Get to your destination quickly and comfortably.",
  },
  {
    icon: <FaPlaneDeparture />,
    title: "Airport Punctuality",
    desc: "Never miss a flight with our timely airport pickups.",
  },
  {
    icon: <FaCarSide />,
    title: "Professional Chauffeurs",
    desc: "Experienced drivers ensuring safe and smooth journeys.",
  },
];

const ServicesSection: React.FC = () => {
  const router = useRouter(); // <-- initialize router

  const handleContactClick = () => {
    router.push("/contact"); // navigate to /contact
  };
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-in-out",
  });
}, []);

  return (
    <section className="servicesec-section">
      <div className="servicesec-container">
        <div className="servicesec-header">
          <div className="servicesec-left">
          <p 
  className="servicesec-small-title"
  data-aos="fade-up"
>Why Choose Royal Ride</p>
            <h2 
  className="servicesec-heading"
  data-aos="fade-up"
  data-aos-delay="200"
>
              Reliable, Affordable, <br /> and Comfortable Rides
            </h2>
          </div>

          <div className="servicesec-header-btn">
           <button
  className="servicesec-contact-btn"
  onClick={handleContactClick}
  data-aos="fade-left"
  data-aos-delay="300"
>
              Contact Us
            </button>
          </div>
        </div>

        <div className="servicesec-cards">
         {services.map((service, idx) => (
  <div
    key={idx}
    className="servicesec-card"
    data-aos="fade-up"
    data-aos-delay={idx * 200}
  >
    <div className="servicesec-icon">{service.icon}</div>
    <h3 className="servicesec-card-title">{service.title}</h3>
    <p className="servicesec-card-desc">{service.desc}</p>
  </div>
))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;