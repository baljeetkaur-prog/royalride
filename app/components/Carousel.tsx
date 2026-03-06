"use client";

import React, { useEffect, useRef } from "react";
import "./Carousel.css";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import { useRouter } from "next/navigation"; // import router

const CarouselComponent: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const carouselInstance = useRef<any>(null);
  const router = useRouter(); // initialize router

useEffect(() => {
  let carousel: any;

  const loadBootstrap = async () => {
    const { default: Carousel } = await import(
      "bootstrap/js/dist/carousel"
    );

    if (carouselRef.current) {
      carousel = new Carousel(carouselRef.current, {
        interval: 5000, // slide every 5 seconds
        ride: "carousel", // auto-start
        wrap: true,      // loop continuously
      });

      carouselInstance.current = carousel;
    }
  };

  loadBootstrap();

  return () => {
    carouselInstance.current?.dispose();
  };
}, []);

  const handleNext = () => {
    carouselInstance.current?.next();
  };

  const handlePrev = () => {
    carouselInstance.current?.prev();
  };

  // **New handler for first button**
  const goToFindRide = () => {
    router.push("/find-ride");
  };

  return (
    <div id="mainCarousel" className="carousel slide" ref={carouselRef}>
      <div className="carousel-inner">
        {/* FIRST IMAGE */}
        <div className="carousel-item active">
          <div className="carousel-overlay"></div>

          <img
            src="/images/carousel-1.jpg"
            className="d-block w-100 carousel-img"
            alt="Luxury Car 1"
          />

          <div className="carousel-content">
            <div className="container">
              <p className="carousel-subtitle animate-subtitle">
                EXPERIENCE TRUE LUXURY WITH ROYAL RIDE
              </p>

              <div className="carousel-title-wrapper">
                <h1 className="carousel-title animate-title">ROYAL RIDE</h1>
                <img
                  src="/images/line-title.png"
                  alt="Line"
                  className="title-line animate-line"
                />
              </div>

              {/* Updated button */}
              <button
                className="carousel-btn animate-btn"
                onClick={goToFindRide} // navigate when clicked
              >
                GET A RIDE
              </button>
            </div>
          </div>
        </div>

        {/* SECOND IMAGE */}
   {/* SECOND IMAGE */}
<div className="carousel-item">
  <img
    src="/images/carousel-2.png"
    className="d-block w-100 carousel-img"
    alt="Luxury Car 2"
  />

  <div className="carousel-content">
    <div className="container left-align">
      <p className="second-slide-topline animate-subtitle">
        WELCOME TO ROYAL RIDE
      </p>

      <h1 className="second-slide-title animate-title">
        Book Your Royal Ride Today
      </h1>

      <img
        src="/images/line-title.png"
        alt="Line"
        className="second-slide-line animate-line"
      />

      {/* Updated button */}
      <button
        className="welcome-badge-btn animate-btn"
        onClick={() => window.open("https://wa.me/436645211316", "_blank")}
      >
        <FaPhoneAlt style={{ marginRight: "10px" }} />
        CALL NOW TO BOOK
      </button>
    </div>
  </div>
</div>

{/* THIRD IMAGE */}
<div className="carousel-item">
  <div className="carousel-overlay"></div>
  <img
    src="/images/carousel3.png"
    className="d-block w-100 carousel-img"
    alt="Luxury Car 3"
  />

  <div className="carousel-content">
    <div className="container left-align">
      <p className="third-slide-small-text animate-subtitle">
        PREMIUM CHAUFFEUR & TRANSFER SERVICES
      </p>

      <h1 className="third-slide-big-text animate-title">
        Your Comfort, Our Commitment
      </h1>

      {/* Updated button to navigate to /contact */}
      <button
        className="welcome-badge-btn animate-btn"
        onClick={() => router.push("/contact")}
      >
        CONTACT US <FaArrowRight style={{ marginLeft: "10px" }} />
      </button>
    </div>
  </div>

  <div className="shape-images">
    <img
      src="/images/shape1.png"
      alt="Shape 1"
      className="shape-top-left"
    />
    <img
      src="/images/shape2.png"
      alt="Shape 2"
      className="shape-bottom-left"
    />
  </div>
</div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        onClick={handlePrev}
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        onClick={handleNext}
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default CarouselComponent;