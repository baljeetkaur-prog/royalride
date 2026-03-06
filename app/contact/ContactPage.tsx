"use client";

import Link from "next/link";
import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import "./Contact.css";
import { FaEnvelope, FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaYoutube } from "react-icons/fa";
import toast from "react-hot-toast";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ContactPage() {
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
    /* ✅ Send to Formspree */
    await fetch("https://formspree.io/f/xpqjblno", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    /* ✅ Save to backend (non-blocking) */
    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch((err) => {
      console.error("Backend save failed:", err);
    });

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
      <section className="contact-banner">
        <div className="contact-overlay">
         <div className="contact-banner-content" data-aos="fade-up">
            <h1>Contact Us</h1>

            <p className="breadcrumb">
              <Link href="/">Home</Link>
              <span>&gt;&gt;</span>
              <span>Contact</span>
            </p>
          </div>
        </div>
      </section>
      {/* Contact Section */}
<section className="contact-section">
  <div className="contact-box">

    {/* LEFT SIDE */}
  <div className="contact-left" data-aos="fade-right">
   <p className="contact-small-title">Contact Royal Ride</p>
<h2 className="contact-heading">
  Let’s Plan Your Comfortable & Safe Journey
</h2>

    <form className="contact-form" onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="Your Name" />
<input type="email" name="email" placeholder="Your Email" />
<input type="tel" name="phone" placeholder="Your Phone" />
<input type="text" name="subject" placeholder="Subject" />
<textarea name="message" placeholder="Your Message"></textarea>
        <div style={{ marginBottom: "15px" }}>
  <ReCAPTCHA
    sitekey="6LfYOXQsAAAAAK7P3PDqF-FIN3g7isORPszrZa6f"
    onChange={handleCaptchaChange}
  />
</div>

        <button type="submit">Send Message</button>
      </form>
    </div>

   {/* RIGHT SIDE */}
<div className="contact-right" data-aos="fade-left">
  <img src="/images/contactimg.png" alt="Contact" />

  <div className="contact-info">
  <div className="info-item" data-aos="fade-up" data-aos-delay="100">
      <FaPhoneAlt className="info-icon" />
      <div>
        <h4>Any Questions?</h4>
        <p>+43-6645211316</p>
      </div>
    </div>

   <div className="info-item" data-aos="fade-up" data-aos-delay="200">
      <FaEnvelope className="info-icon" />
      <div>
        <h4>Email Us</h4>
        <p>royalridevienna@gmail.com</p>
      </div>
    </div>

<div className="social-icons-contact" data-aos="fade-up" data-aos-delay="400">
  <a
    href="#"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-social-link"
  >
    <FaFacebookF />
  </a>

  <a
    href="https://www.instagram.com/royal_ride_vienna?igsh=MWl3d3Z2ZHhuOW01dQ=="
    target="_blank"
    rel="noopener noreferrer"
    className="contact-social-link"
  >
    <FaInstagram />
  </a>

  <a
    href="#"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-social-link"
  >
    <FaYoutube />
  </a>
</div>
  </div>
</div>

  </div>
</section>
<section className="contact-map">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d170131.14102446794!2d16.2148352103806!3d48.22011533367992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476d079e5136ca9f%3A0xfdc2e58a51a25b46!2sVienna%2C%20Austria!5e0!3m2!1sen!2sin!4v1772526061507!5m2!1sen!2sin"
    width="100%"
    height="450"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</section>
    </>
  );
}