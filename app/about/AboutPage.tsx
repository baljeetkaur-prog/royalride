"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "./About.css";
import { FaArrowRight, FaBriefcase, FaBullseye, FaCalendarCheck, FaCar, FaCarSide, FaCity, FaClock, FaEye, FaGem, FaPlane, FaRegBuilding, FaRegCaretSquareDown, FaRegClock, FaRegCompass, FaRegMap, FaRegPaperPlane, FaRoute, FaUsers } from "react-icons/fa";
import { FiBriefcase, FiClock, FiHome, FiMap, FiSend, FiTruck } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AboutPage() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [startCount, setStartCount] = useState(false);

  const [cars, setCars] = useState(0);
  const [clients, setClients] = useState(0);
  const [bookings, setBookings] = useState(0);

  /* ================= SCROLL TRIGGER ================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStartCount(true);
          observer.disconnect(); // run only once
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, []);

  /* ================= COUNTER LOGIC ================= */
  useEffect(() => {
    if (!startCount) return;

    const animate = (
      setter: React.Dispatch<React.SetStateAction<number>>,
      target: number,
      duration = 2000
    ) => {
      let start = 0;
      const increment = target / (duration / 20);

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.ceil(start));
        }
      }, 20);
    };

 animate(setCars, 6);
animate(setClients, 450);
animate(setBookings, 120);
  }, [startCount]);
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-out-cubic",
  });
}, []);
  return (
    <>
      {/* ================= BANNER ================= */}
      <section className="about-banner">
        <div className="about-overlay">
         <div className="about-banner-content" data-aos="fade-up">
            <h1>About Us</h1>

            <p className="breadcrumb">
              <Link href="/">Home</Link>
              <span>&gt;&gt;</span>
              <span>About</span>
            </p>
          </div>
        </div>
      </section>

      {/* ================= ABOUT CONTENT ================= */}
      <section className="about-content-section">
        <div className="about-container">

          {/* LEFT IMAGES */}
    <div className="about-images">
  <img
    src="/images/available.png"  
    alt="Available Overlay"
    className="about-img-left-overlay"
  />

  <img
    src="/images/about1.png"  
    alt="About Main"
    className="about-img-main"
  />
  <img
    src="/images/about2.jpeg" 
    alt="Overlay"
    className="about-img-overlay"
  />
</div>

          {/* RIGHT CONTENT */}
         <div className="about-text" data-aos="fade-up">
           <p className="about-small-heading">About Royal Ride Vienna</p>

              <h2 className="about-big-heading">
    Premium Vienna Airport Transfers & Private Transportation
  </h2>

 <p className="about-description">
    Royal Ride delivers first-class transportation services in Vienna,
    specializing in reliable Vienna Airport transfers and private travel
    solutions. With professional drivers, modern luxury vehicles, and a
    strong commitment to punctuality, we ensure every journey is smooth,
    comfortable, and stress-free.
    
    Whether you are arriving at Vienna International Airport,
    attending a corporate meeting, or exploring the city,
    our service guarantees safety, discretion, and exceptional comfort.
    We proudly serve individuals, families, business travelers,
    and tourists who expect nothing less than excellence.
  </p>

          <ul className="about-points">
    <li>Experienced & Professional Drivers</li>
    <li>Modern & Luxury Vehicles</li>
    <li>On-Time Airport Pickups & Drop-offs</li>
    <li>Transparent & Competitive Pricing</li>
  </ul>

            <div className="about-cta-row">
              <button className="about-btn">Book Your Transfer</button>

              <div className="about-contact">
                <img
                  src="/images/transparent_logo.png"
                  alt="Logo"
                  className="about-mini-logo"
                />
                <div>
                  <p className="availability-text">
                   Available 24/7 for Airport Transfers
                  </p>
                  <p className="phone-number">
                    +43-6645211316
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
 <section className="funfacts-section" ref={sectionRef}>
        <div className="funfacts-bg">
          <div className="funfacts-container">

         <div className="funfacts-left" data-aos="fade-up">
             <p className="funfacts-small-heading">Our Achievements</p>
              <h2 className="funfacts-big-heading">
          Trusted Vienna Airport Transfers <br />
          With Proven Excellence
        </h2>
            </div>

            <div className="funfacts-right">

              <div className="funfact-circle">
                <span className="funfact-number">{cars}+</span>
              <p className="funfact-label">Premium Vehicles</p>
                <div className="funfact-icon">
                  <FaCarSide />
                </div>
              </div>

              <div className="funfact-circle">
                <span className="funfact-number">{clients}+</span>
              <p className="funfact-label">Satisfied Clients</p>
                <div className="funfact-icon">
                  <FaUsers />
                </div>
              </div>

              <div className="funfact-circle">
                <span className="funfact-number">{bookings}+</span>
              <p className="funfact-label">Successful Transfers</p>
                <div className="funfact-icon">
                  <FaCalendarCheck />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
      {/* ================= MISSION VISION VALUES ================= */}
<section className="mvv-section">
  <div className="mvv-container">

   <div className="mvv-heading" data-aos="fade-up">
      <p className="mvv-small-title">Our Commitment</p>
      <h2 className="mvv-main-title">
        Excellence In Every Transfer <br /> Driven By Purpose
      </h2>
    </div>

    <div className="mvv-grid">

      {/* Mission */}
      <div className="mvv-card mvv-card-dark" data-aos="fade-up">
        <div className="mvv-icon">
          <FaBullseye />
        </div>
        <h3>Our Mission</h3>
        <p>
          To deliver reliable and first-class Vienna airport transfers
          and private transportation services that prioritize safety,
          punctuality, and customer comfort. We aim to make every
          journey smooth, stress-free, and professionally managed.
        </p>
      </div>

      {/* Vision */}
    <div className="mvv-card mvv-card-gold" data-aos="fade-up">
        <div className="mvv-icon">
          <FaEye />
        </div>
        <h3>Our Vision</h3>
        <p>
          To be Vienna’s most trusted provider of premium transportation,
          recognized for exceptional service standards, modern vehicles,
          and a seamless travel experience tailored to individuals,
          families, and corporate clients.
        </p>
      </div>

      {/* Values */}
      <div className="mvv-card mvv-card-dark" data-aos="fade-up">
        <div className="mvv-icon">
          <FaGem />
        </div>
        <h3>Our Values</h3>
        <p>
          Professionalism, integrity, discretion, and reliability form
          the foundation of our service. We are committed to transparency,
          customer satisfaction, and maintaining the highest standards
          in every transfer we provide.
        </p>
      </div>

    </div>
  </div>
</section>
{/* ================= SERVICES SECTION ================= */}
<section className="about-services-section">
  <div className="about-services-container">

    {/* Top Heading Row */}
 <div className="about-services-header" data-aos="fade-up">
      <div className="about-services-left">
        <p className="about-services-small">What We Offer</p>
        <h2 className="about-services-big">
          Professional Vienna Airport Transfers <br /> & Private Transportation Services
        </h2>
      </div>

      <div className="about-services-right">
        <Link href="/contact" className="about-services-btn">
          Get In Touch <FaArrowRight className="arrow-icon" />
        </Link>
      </div>
    </div>

    {/* Cards */}
    <div className="about-services-grid">

     <div className="service-card" data-aos="fade-up">
        <FiSend className="service-icon" />
        <h3>Vienna Airport Transfers</h3>
        <p>
          Punctual airport pickup and drop-off services ensuring a smooth,
          comfortable, and stress-free travel experience.
        </p>
      </div>

   <div className="service-card" data-aos="fade-up">
        <FiHome className="service-icon" />
        <h3>City Transfers</h3>
        <p>
          Reliable and comfortable transportation within Vienna for
          business meetings, events, and personal travel.
        </p>
      </div>

      <div className="service-card" data-aos="fade-up">
        <FiBriefcase className="service-icon" />
        <h3>Corporate Transportation</h3>
        <p>
          Executive-class travel solutions tailored for professionals,
          companies, and VIP guests.
        </p>
      </div>

   <div className="service-card" data-aos="fade-up">
        <FiMap className="service-icon" />
        <h3>Intercity Transfers</h3>
        <p>
          Safe and premium long-distance transportation connecting Vienna
          with surrounding cities and regions.
        </p>
      </div>

 <div className="service-card" data-aos="fade-up">
        <FiTruck className="service-icon" />
        <h3>Luxury Fleet</h3>
        <p>
          Modern, well-maintained vehicles designed to provide elegance,
          comfort, and maximum safety.
        </p>
      </div>

<div className="service-card" data-aos="fade-up">
        <FiClock className="service-icon" />
        <h3>24/7 Availability</h3>
        <p>
          Round-the-clock service ensuring dependable transportation
          whenever you need it.
        </p>
      </div>

    </div>

  </div>
</section>
{/* ================= CTA SECTION ================= */}
<section className="aboutcta_section">
  <div className="aboutcta_container">

    {/* Background Image */}
    <img
      src="/images/about_cta_img.png"
      alt="CTA Background"
      className="aboutcta_image"
    />

    {/* Overlay Content */}
    <div className="aboutcta_content">
      <h2 className="aboutcta_heading">
        Ready To Experience Premium <br /> Travel With Royal Ride?
      </h2>

      <Link href="/find-ride" className="aboutcta_button">
        Book Your Ride Now
      </Link>
    </div>

  </div>
</section>
    </>
  );
}