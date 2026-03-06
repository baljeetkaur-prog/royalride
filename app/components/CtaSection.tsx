"use client";

import React from "react";
import { useRouter } from "next/navigation";
import "./CtaSection.css";
import { FaCalendarCheck } from "react-icons/fa";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CtaSection() {
  const router = useRouter();
  const smallHeadingRef = useRef<HTMLParagraphElement>(null);
const mainHeadingRef = useRef<HTMLHeadingElement>(null);

  const handleBookNow = () => {
    router.push("/find-ride");
  };
useEffect(() => {
  if (!smallHeadingRef.current || !mainHeadingRef.current) return;

  const tl = gsap.timeline();

  tl.from(smallHeadingRef.current, {
    y: 40,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out",
  }).from(
    mainHeadingRef.current,
    {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    },
    "-=0.3"
  );
}, []);

  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-bg">
          <div className="cta-overlay">
         <div className="cta-content">
  <p className="cta-small-heading" ref={smallHeadingRef}>
    Vienna Airport Transfers
  </p>

  <h2 className="cta-main-heading" ref={mainHeadingRef}>
    Premium & Reliable Service
    <br />
    From Vienna Airport to Your Destination
  </h2>
              <button className="cta-button" onClick={handleBookNow}>
                <FaCalendarCheck className="cta-btn-icon" />
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}