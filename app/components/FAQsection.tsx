"use client";

import React, { useState } from "react";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { FaPlus, FaMinus, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "./FAQsection.css";
import ReCAPTCHA from "react-google-recaptcha";
import toast from "react-hot-toast";

const faqs = [
  {
    question: "How can I book a ride with Royal Ride?",
    answer:
      "You can easily book your ride through our online booking system. Select your pickup location, destination, date and time, and confirm your booking instantly.",
  },
  {
    question: "Do you provide airport transfer services?",
    answer:
      "Yes, we provide reliable and punctual airport transfer services to ensure you reach your destination comfortably and on time.",
  },
  {
    question: "Are your drivers professionally trained?",
    answer:
      "Absolutely. All our drivers are experienced, licensed, and trained to provide safe and premium travel experiences.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept online payments, credit/debit cards, and cash for your convenience.",
  },
  {
    question: "Can I schedule a ride in advance?",
    answer:
      "Yes, you can pre-book your ride days or even weeks in advance. We recommend advance booking for airport transfers and business travel.",
  },
  {
    question: "Do you offer corporate or business travel services?",
    answer:
      "Yes, we provide premium corporate travel solutions with executive vehicles and professional chauffeurs for business clients.",
  },
  {
    question: "Are your vehicles clean and well-maintained?",
    answer:
      "All our vehicles are regularly serviced, cleaned, and inspected to ensure maximum comfort, safety, and reliability.",
  },
  {
    question: "Do you provide child seats upon request?",
    answer:
      "Yes, child seats can be provided upon request at the time of booking to ensure safe travel for families.",
  }
];
export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const smallTitleRef = useRef<HTMLParagraphElement>(null);
const mainTitleRef = useRef<HTMLHeadingElement>(null);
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
    /* ✅ Send to Formspree first */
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

  const toggleFAQ = (index: number) => {
    setActiveIndex(index === activeIndex ? -1 : index);
  };
  useEffect(() => {
  if (!smallTitleRef.current || !mainTitleRef.current) return;

  const tl = gsap.timeline();

  tl.from(smallTitleRef.current, {
    y: 40,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out",
  })
    .from(
      mainTitleRef.current,
      {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.3"
    );
}, []);

  return (
    <section className="faq-section">
      <div className="faq-container">

        {/* Title */}
   <div className="faq-heading">
  <p className="faq-small-title" ref={smallTitleRef}>
    Frequently Asked Questions
  </p>

  <h2 className="faq-main-title" ref={mainTitleRef}>
    Everything You Need To Know About Royal Ride
  </h2>
</div>

        <div className="faq-content">

          {/* LEFT - FAQs */}
          <div className="faq-left">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
       <div
  className={`faq-question ${activeIndex === index ? "active" : ""}`}
  onClick={() => toggleFAQ(index)}
>
  <span>{faq.question}</span>
 {activeIndex === index ? (
  <FaMinus className="faq-icon" />
) : (
  <FaPlus className="faq-icon" />
)}
</div>

          <div
  className={`faq-answer ${
    activeIndex === index ? "open" : ""
  }`}
>
  <div className="faq-answer-content">
    {faq.answer}
  </div>
</div>
              </div>
            ))}
          </div>

          {/* RIGHT - FORM */}
          <div className="faq-right">
<form className="faq-form" onSubmit={handleSubmit}>
  <h3>Any Questions?</h3>
  <p className="faq-form-subtext">
    Feel free to send us your queries and our team will get back to you as soon as possible.
  </p>

  <input
    type="text"
    name="name"
    placeholder="Your Name"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Your Email"
    required
  />

  <input
    type="tel"
    name="phone"
    placeholder="Your Phone"
  />

  {/* ✅ NEW SUBJECT FIELD */}
  <input
    type="text"
    name="subject"
    placeholder="Subject"
    required
  />

  <textarea
    name="message"
    placeholder="Your Message"
    rows={4}
    required
  ></textarea>

  <div style={{ marginBottom: "15px" }}>
    <ReCAPTCHA
      sitekey="6LfYOXQsAAAAAK7P3PDqF-FIN3g7isORPszrZa6f"
      onChange={handleCaptchaChange}
    />
  </div>

  <button type="submit" className="faq-submit-btn">
    Send Message
  </button>
</form>

            {/* Contact Info Box */}
       <div className="faq-contact-box">
  <p className="contact-item">
    <FaPhoneAlt className="contact-icon" />
    <span>+43-6645211316</span>
  </p>
  <p className="contact-item">
    <FaEnvelope className="contact-icon" />
    <span>royalridevienna@gmail.com</span>
  </p>
</div>
          </div>

        </div>
      </div>
    </section>
  );
}