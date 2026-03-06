"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaTaxi, FaMapMarkerAlt, FaUserCheck, FaCarSide } from "react-icons/fa";
import { useRouter } from "next/navigation"; // Import useRouter
import "./ProcessSection.css";

const ProcessSection: React.FC = () => {
  const router = useRouter(); // Initialize router

  const handleEnquireClick = () => {
    router.push("/find-ride"); // Navigate to /find-ride
  };
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-in-out",
  });
}, []);

  return (
    <section className="process-section">
      <div className="process-container">

        {/* Top Row */}
        <div className="process-top">
          <div className="process-left">
           <p 
  className="process-small-title"
  data-aos="fade-up"
>Royal Ride Process</p>
            <h2 
  className="process-heading"
  data-aos="fade-up"
  data-aos-delay="200"
>
              Book Your Luxury Ride <br /> In Just 4 Easy Steps
            </h2>
          </div>

          <div className="process-right">
          <button 
  className="process-btn"
  onClick={handleEnquireClick}
  data-aos="fade-left"
  data-aos-delay="300"
>
              Enquire Now
            </button>
          </div>
        </div>

        {/* Steps Row */}
        <div className="process-steps">

          {/* Step 1 */}
         <div 
  className="process-step"
  data-aos="fade-up"
  data-aos-delay="200"
>
            <div className="step-circle">
              <div className="step-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="step-bar">Step 1</div>
            </div>
            <h4>Enter Your Location</h4>
            <p>
              Add your pickup and drop-off location along with travel date 
              and time to plan your perfect journey.
            </p>
          </div>

         <div 
  className="step-line"
  data-aos="fade-in"
  data-aos-delay="300"
></div>

          {/* Step 2 */}
          <div 
  className="process-step"
  data-aos="fade-up"
  data-aos-delay="400"
>
            <div className="step-circle">
              <div className="step-icon">
                <FaTaxi />
              </div>
              <div className="step-bar">Step 2</div>
            </div>
            <h4>Select Your Luxury Vehicle</h4>
            <p>
              Choose from premium vehicles like Tesla Model Y, Toyota Highlander, 
              Toyota RAV4, Mercedes V-Class, Mercedes S-Class, or Mercedes E-Class.
            </p>
          </div>

       <div 
  className="step-line"
  data-aos="fade-in"
  data-aos-delay="500"
></div>
          {/* Step 3 */}
          <div 
  className="process-step"
  data-aos="fade-up"
  data-aos-delay="600"
>
            <div className="step-circle">
              <div className="step-icon">
                <FaUserCheck />
              </div>
              <div className="step-bar">Step 3</div>
            </div>
            <h4>Submit Your Request</h4>
            <p>
              Confirm your ride details and send your booking request. 
              Our team will quickly review and confirm availability.
            </p>
          </div>

        <div 
  className="step-line"
  data-aos="fade-in"
  data-aos-delay="700"
></div>

          {/* Step 4 */}
         <div 
  className="process-step"
  data-aos="fade-up"
  data-aos-delay="800"
>
            <div className="step-circle">
              <div className="step-icon">
                <FaCarSide />
              </div>
              <div className="step-bar">Step 4</div>
            </div>
            <h4>Get Confirmation or Contact Us</h4>
            <p>
              Receive booking confirmation or directly call / WhatsApp us 
              for instant assistance and quick reservations.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProcessSection;