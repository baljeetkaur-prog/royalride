"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  const router = useRouter();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1 - Logo & Description */}
        <div className="footer-col">
          <img
            src="/images/transparent_logo.png"
            alt="Royal Ride Logo"
            className="footer-logo"
          />

          <p className="footer-description">
            Royal Ride provides premium transportation services in Vienna, offering
            luxury, comfort, and reliability for airport transfers, corporate travel,
            private journeys, and more.
          </p>

          <button
            className="footer-booking-btn"
            onClick={() => router.push("/find-ride")}
          >
            Booking Form
          </button>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li onClick={handleScrollTop} style={{ cursor: "pointer" }}>
              <FaArrowRight className="footer-arrow" /> Home
            </li>
            <li onClick={() => router.push("/about")} style={{ cursor: "pointer" }}>
              <FaArrowRight className="footer-arrow" /> About Us
            </li>
               <li onClick={() => router.push("/book-ride")} style={{ cursor: "pointer" }}>
              <FaArrowRight className="footer-arrow" /> Our Fleet
            </li>
            <li onClick={() => router.push("/services")} style={{ cursor: "pointer" }}>
              <FaArrowRight className="footer-arrow" /> Our Services
            </li>
            <li onClick={() => router.push("/blog")} style={{ cursor: "pointer" }}>
              <FaArrowRight className="footer-arrow" /> Blogs
            </li>
            <li onClick={() => router.push("/contact")} style={{ cursor: "pointer" }}>
              <FaArrowRight className="footer-arrow" /> Contact Us
            </li>
          </ul>
        </div>

        {/* Column 3 - Address */}
      {/* Column 3 - Services */}
<div className="footer-col">
  <h3 className="footer-heading">Services</h3>
  <ul className="footer-links">
    <li
      onClick={() => router.push("/services/vienna-airport-transfers")}
      style={{ cursor: "pointer" }}
    >
      <FaArrowRight className="footer-arrow" /> Vienna Airport Transfers
    </li>

    <li
      onClick={() => router.push("/services/chauffeur-services")}
      style={{ cursor: "pointer" }}
    >
      <FaArrowRight className="footer-arrow" /> Chauffeur Services
    </li>

    <li
      onClick={() => router.push("/services/city-transfers")}
      style={{ cursor: "pointer" }}
    >
      <FaArrowRight className="footer-arrow" /> City Transfers
    </li>
  </ul>
</div>

        {/* Column 4 - Contact */}
        <div className="footer-col">
          <h3 className="footer-heading">Contact</h3>

          <p className="footer-contact-item">
            <FaPhoneAlt className="footer-icon" />
            +43-6645211316
          </p>

          <p className="footer-contact-item">
            <FaEnvelope className="footer-icon" />
            royalridevienna@gmail.com
          </p>

        <div className="footer-socials">
  <a
    href="#"
    target="_blank"
    rel="noopener noreferrer"
    className="footer-social-link"
  >
    <FaFacebookF />
  </a>

  <a
    href="https://www.instagram.com/royal_ride_vienna?igsh=MWl3d3Z2ZHhuOW01dQ=="
    target="_blank"
    rel="noopener noreferrer"
    className="footer-social-link"
  >
    <FaInstagram />
  </a>

  <a
    href="#"
    target="_blank"
    rel="noopener noreferrer"
    className="footer-social-link"
  >
    <FaYoutube />
  </a>
</div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Royal Ride. Developed by{" "}
          <a
            href="https://socialsimba.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-dev-link"
          >
            Social Simba
          </a>
        </p>
      </div>
    </footer>
  );
}