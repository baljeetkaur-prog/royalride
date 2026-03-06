"use client";
import { useState } from "react";
import Link from "next/link";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./FindRideForm.css";
import CarDetailForm from "../book-ride/RideDetailForm";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function FindRideForm() {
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
      <section className="findride-banner">
        
        <div className="findride-overlay">
          <div className="findride-banner-content" data-aos="fade-up">
            <h1>Book a Ride</h1>
            <p className="findride-breadcrumb">
              <Link href="/">Home</Link>
              <span>&gt;&gt;</span>
              <span>Book Ride</span>
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="findride-main">
        <div className="findride-container">
          {/* LEFT SIDE */}
{/* LEFT SIDE */}
<div className="findride-left" data-aos="fade-right">
  <p className="findride-small-title">Premium Booking</p>

<h2 className="findride-heading">
  Reserve Your Ride <br />
  With Comfort & Confidence
</h2>

<p className="findride-paragraph">
  Plan your journey effortlessly with our simple booking form. Select your
  locations, schedule, and preferred vehicle, and experience reliable,
  professional rental service designed for your comfort.
</p>

  <div className="findride-contact-info">
    <div className="findride-contact-item">
      <FiPhone className="findride-contact-icon" />
      <span>+43-6645211316</span>
    </div>
    <div className="findride-contact-item">
      <FiMail className="findride-contact-icon" />
      <span>royalridevienna@gmail.com</span>
    </div>
  </div>

  {/* Car Image + Rotating Logo Wrapper */}
  <div className="findride-car-wrapper">
    <div className="findride-image">
      <img src="/images/car_form.png" alt="Car" />
    </div>
  </div>
</div>

          {/* RIGHT SIDE */}
        <div className="findride-right" data-aos="fade-left">
            <CarDetailForm />
          </div>
        </div>
      </section>
    </>
  );
}