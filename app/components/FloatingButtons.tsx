"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import "./FloatingButtons.css";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  const pathname = usePathname();

  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="floating-container">
      
      {/* ✅ Show WhatsApp only if NOT admin route */}
      {!isAdminRoute && (
        <a
          href="https://wa.me/436645211316"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          <FaWhatsapp />
        </a>
      )}

      {/* Scroll To Top */}
      {showTop && (
        <button className="top-btn" onClick={scrollToTop}>
          <span className="arrow-up"></span>
        </button>
      )}
    </div>
  );
}