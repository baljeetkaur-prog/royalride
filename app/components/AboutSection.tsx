"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import { FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import { useRouter } from "next/navigation"; // import router
import "./AboutSection.css";

const AboutSection: React.FC = () => {
  const router = useRouter();
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-in-out",
  });
}, []);

  const handleKnowMore = () => {
    router.push("/about");
  };

  return (
    <section className="aboutsec-section">
      <div className="aboutsec-container">
        <div className="aboutsec-wrapper">

      <div className="aboutsec-left" data-aos="fade-right">
            <Image
              src="/images/aboutsection_img1.png"
              alt="Luxury Ride"
              width={600}
              height={600}
              className="aboutsec-img"
            />
          </div>

          <div className="aboutsec-right">

        <p className="aboutsec-small-heading" data-aos="fade-up">
              GET TO KNOW US
            </p>

     <h3 className="aboutsec-main-heading" data-aos="fade-up" data-aos-delay="200">
              Royal Ride – Luxury Airport & City Transfers in Vienna
            </h3>

          <p className="aboutsec-text" data-aos="fade-up" data-aos-delay="400">
              Royal Ride provides premium airport transfers, city transfers, and professional chauffeur services across Austria. Our experienced drivers ensure every journey is smooth, punctual, and tailored to your needs. Whether arriving at Vienna International Airport or traveling across the city, our luxury fleet ensures comfort and style.  
            </p>

        <p className="aboutsec-text" data-aos="fade-up" data-aos-delay="600">
              Our fleet includes Tesla Model Y, Toyota Highlander, Toyota RAV4, Mercedes-Benz V-Class, Mercedes-Benz E-Class, and the prestigious Mercedes-Benz S-Class, perfect for business trips, executive transfers, or VIP travel. With Royal Ride, every ride is a refined and personalized experience.
            </p>

         <div className="aboutsec-buttons" data-aos="fade-up" data-aos-delay="800">
              {/* Know More → /about */}
              <button
                className="aboutsec-btn-primary"
                onClick={handleKnowMore}
              >
                <FaArrowRight className="aboutsec-btn-icon" />
                Know More
              </button>

              {/* Call Now → open phone dialer */}
              <a
                href="tel:+436645211316"
                className="aboutsec-btn-black"
              >
                <FaPhoneAlt className="aboutsec-btn-icon" />
                Call Now
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;