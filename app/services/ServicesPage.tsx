"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { FaPhoneAlt, FaEnvelope, FaHeadset } from "react-icons/fa";
import ReCAPTCHA from "react-google-recaptcha";
import toast from "react-hot-toast";
import "./Services.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ServicesPage() {
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const handleCaptchaChange = (token: string | null) => {
    setCaptchaToken(token);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaToken) {
      toast.error("Please verify the captcha");
      return;
    }

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      await fetch("https://formspree.io/f/xpqjblno", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });

      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch((err) => console.error("Backend save failed:", err));

      toast.success("Message sent successfully!");
      form.reset();
      setCaptchaToken(null);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-out-cubic",
  });
}, []);

  return (
    <>
      {/* Banner Section */}
      <section className="servicemainsec-banner">
        
        <div className="servicemainsec-overlay">
        <div className="servicemainsec-banner-content" data-aos="fade-up">
            <h1>Our Services</h1>
            <p className="servicemainsec-breadcrumb">
              <Link href="/">Home</Link>
              <span>&gt;&gt;</span>
              <span>Services</span>
            </p>
          </div>
        </div>
      </section>

      {/* Services Section with Left Text + Right Form */}
      <section className="servicemainsec-content-section">
        <div className="servicemainsec-content-container">

          {/* LEFT SIDE - Text */}
<div className="servicemainsec-text-left" data-aos="fade-up">
  <p className="servicemainsec-small-title">Luxury Transportation</p>

  <h2 className="servicemainsec-big-title">
    Premium Vienna Airport Transfers & Private Chauffeur Services
  </h2>

  <p className="servicemainsec-paragraph">
    Royal Ride delivers first-class Vienna Airport transfers and private
    transportation services designed for comfort, punctuality, and elegance.
    Whether you're arriving at the airport, attending a corporate meeting,
    or planning a special event, our professional chauffeurs ensure a smooth
    and stress-free journey. With a modern fleet of luxury vehicles, on-time
    pickups, and personalized service, we provide a travel experience that
    exceeds expectations every time.
  </p>

<div className="servicemainsec-support-box" data-aos="fade-up" data-aos-delay="150">
    <div className="servicemainsec-support-icon">
      <FaHeadset />
    </div>
    <div className="servicemainsec-support-text">
      <p className="servicemainsec-support-title">24/7 Customer Assistance</p>
      <p className="servicemainsec-support-number">+43 664 521 1316</p>
    </div>
  </div>
</div>

          {/* RIGHT SIDE - Form */}
         <div className="servicemainsec-form-right" data-aos="fade-up">
       <form className="servicemainsec-form" onSubmit={handleSubmit}>
<h3>Get In Touch With Royal Ride</h3>
<p className="servicemainsec-form-subtext">
  Our team is available 24/7 to assist you with bookings, inquiries, or custom travel requests.
</p>

  <div className="servicemainsec-form-fields">
    <input type="text" name="name" placeholder="Your Name" required />
    <input type="email" name="email" placeholder="Your Email" required />
    <input type="tel" name="phone" placeholder="Your Phone" />
    <input type="text" name="subject" placeholder="Subject" required />
    <textarea name="message" placeholder="Your Message" rows={4} required></textarea>

    <div style={{ marginBottom: "15px" }}>
      <ReCAPTCHA
        sitekey="6LfYOXQsAAAAAK7P3PDqF-FIN3g7isORPszrZa6f"
        onChange={handleCaptchaChange}
      />
    </div>

    <button type="submit" className="servicemainsec-form-submit">
      Send Message
    </button>
  </div>
</form>
          </div>

        </div>
      </section>
      {/* Services Cards Section */}
<section className="servicemainsec-cards-section">
<div className="servicemainsec-cards-header" data-aos="fade-up">
    <p className="servicemainsec-small-title">Premium Transportation</p>
    <h2 className="servicemainsec-big-title">
      Discover Our Luxury Travel Services
    </h2>
  </div>

  <div className="servicemainsec-cards-container">

    {/* Card 1 - Vienna Airport Transfers */}
    <div className="servicemainsec-card" data-aos="fade-up" data-aos-delay="0">
      <img
        src="/images/service1.png"
        alt="Vienna Airport Transfer Service"
        className="servicemainsec-card-img"
      />
    <div className="servicemainsec-card-content" data-aos="fade-up">
        <h4>Vienna Airport Transfers</h4>
        <p>
          Reliable and punctual airport pick-up and drop-off services in Vienna.
          Enjoy stress-free travel with professional drivers, luxury vehicles,
          and real-time flight tracking for smooth arrivals and departures.
        </p>
        <button className="servicemainsec-card-button">
          <Link href="/services/vienna-airport-transfers">
            Explore Service
          </Link>
        </button>
      </div>
    </div>

    {/* Card 2 - Chauffeur Services */}
<div className="servicemainsec-card" data-aos="fade-up" data-aos-delay="150">
      <img
        src="/images/service2.png"
        alt="Private Chauffeur Service Vienna"
        className="servicemainsec-card-img"
      />
   <div className="servicemainsec-card-content" data-aos="fade-up">
        <h4>Private Chauffeur Services</h4>
        <p>
          Experience first-class travel with our professional chauffeur service.
          Ideal for corporate travel, VIP guests, business meetings, and
          special occasions requiring elegance and discretion.
        </p>
        <button className="servicemainsec-card-button">
          <Link href="/services/chauffeur-services">
            Explore Service
          </Link>
        </button>
      </div>
    </div>

    {/* Card 3 - City Transfers */}
  <div className="servicemainsec-card" data-aos="fade-up" data-aos-delay="300">
      <img
        src="/images/service3.png"
        alt="City Transfer Service Vienna"
        className="servicemainsec-card-img"
      />
    <div className="servicemainsec-card-content" data-aos="fade-up">
        <h4>City & Long-Distance Transfers</h4>
        <p>
          Comfortable and safe city rides or long-distance transfers tailored
          to your schedule. Perfect for sightseeing tours, business trips,
          and intercity travel with premium comfort.
        </p>
        <button className="servicemainsec-card-button">
          <Link href="/services/city-transfers">
            Explore Service
          </Link>
        </button>
      </div>
    </div>

  </div>
</section>
{/* Call-to-Action Image Section */}
{/* Call-to-Action Section with overlay text */}
<section className="servicemainsec-cta-section">
  <div className="servicemainsec-cta-container">
    <img
      src="/images/service_cta_section.png"
      alt="Our Services CTA"
      className="servicemainsec-cta-img"
    />

    {/* Overlay text on the right */}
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