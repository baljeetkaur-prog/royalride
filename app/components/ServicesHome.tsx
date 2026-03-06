"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaPlaneDeparture, FaCity, FaUserTie, FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import "./ServicesHome.css";

const ServicesHome: React.FC = () => {
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-in-out",
  });
}, []);
  return (
    <section className="serviceshome-section">
      <div className="serviceshome-container">
        {/* Small heading */}
        <h5 className="serviceshome-small-heading">Our Premium Services</h5>

        {/* Big heading */}
        <h2 className="serviceshome-big-heading">Explore What We Offer</h2>

        {/* Cards Row */}
        <div className="serviceshome-cards">
          {/* Left Card - Vienna Airport Transfers */}
       <div className="serviceshome-card gradient-card">
<FaPlaneDeparture 
  className="serviceshome-icon"
  data-aos="fade-up"
/>

<h3 
  className="serviceshome-card-heading"
  data-aos="fade-up"
  data-aos-delay="150"
>
  Vienna Airport Transfers
</h3>

<p 
  className="serviceshome-card-text"
  data-aos="fade-up"
  data-aos-delay="300"
>
    Fast, comfortable, and reliable transfers to and from Vienna Airport. Experience the best service with our professional drivers.
  </p>
  <Link 
  href="/book-ride"
  className="serviceshome-btn text-btn"
  data-aos="fade-up"
  data-aos-delay="450"
>
    Book Ride <FaArrowRight className="arrow-icon" />
  </Link>
</div>

          {/* Middle Card - City Transfers */}
          <div className="serviceshome-card white-card">
           <FaCity 
  className="serviceshome-icon gradient-icon"
  data-aos="fade-up"
  data-aos-delay="200"
/>
           <h3 data-aos="fade-up" data-aos-delay="350" className="serviceshome-card-heading">City Transfers</h3>
           <p data-aos="fade-up" data-aos-delay="500" className="serviceshome-card-text">
              Seamless and comfortable transfers within the city. Perfect for business or leisure trips around Vienna.
            </p>
            <Link href="/services/city-transfers" className="serviceshome-btn learn-more-btn" data-aos="fade-up" data-aos-delay="650">
              Learn More <FaArrowRight className="arrow-icon" />
            </Link>
          </div>

          {/* Right Card - Chauffeur Services */}
          <div className="serviceshome-card white-card">
           <FaUserTie 
  className="serviceshome-icon gradient-icon"
  data-aos="fade-up"
  data-aos-delay="300"
/>

            <h3 data-aos="fade-up" data-aos-delay="450" className="serviceshome-card-heading">Chauffeur Services</h3>
            <p data-aos="fade-up" data-aos-delay="600" className="serviceshome-card-text">
              Enjoy a premium chauffeur experience with professional drivers for corporate or personal trips.
            </p>
            <Link href="/services/chauffeur-services" className="serviceshome-btn learn-more-btn" data-aos="fade-up" data-aos-delay="750">
              Learn More <FaArrowRight className="arrow-icon" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHome;