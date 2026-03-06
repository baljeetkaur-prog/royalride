"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaChevronDown,
} from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { FaBars, FaTimes } from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";
import "./Navbar.css";

interface CarType {
  _id: string;
  name: string;
  slug: string;
}

const Navbar: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false); // Book Ride mobile submenu
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false); // Services mobile submenu
  const pathname = usePathname();
  const router = useRouter();
  const [cars, setCars] = useState<CarType[]>([]);
  const [loadingCars, setLoadingCars] = useState(true);

useEffect(() => {
  const fetchCars = async () => {
    setLoadingCars(true); // start loading
    try {
      const res = await fetch("/api/cars/get");
      const data = await res.json();
      if (data.success && Array.isArray(data.cars)) {
        setCars(data.cars);
      }
    } catch (err) {
      console.error("Failed to fetch cars", err);
    } finally {
      setLoadingCars(false); // finished loading
    }
  };
  fetchCars();
}, []);

  return (
    <>
      {/* ================= TOPBAR ================= */}
      <div className="topbar py-2">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-8 d-flex flex-wrap align-items-center gap-4 topbar-left">
              <div className="d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="topbar-icon" />
                <span>Vienna, Austria</span>
              </div>

              <div className="d-flex align-items-center gap-2">
                <FaEnvelope className="topbar-icon" />
                <span>royalridevienna@gmail.com</span>
              </div>
            </div>

            <div className="col-md-4 d-flex justify-content-md-end justify-content-start mt-2 mt-md-0 social-icons gap-3">
              <a href="#" className="social-link">
                <FaFacebookF />
              </a>
            <a
  href="https://www.instagram.com/royal_ride_vienna?igsh=MWl3d3Z2ZHhuOW01dQ=="
  className="social-link"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaInstagram />
</a>
              <a href="#" className="social-link">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN NAVBAR ================= */}
      <nav className="main-navbar">
        <div className="container d-flex align-items-center justify-content-between">
          {/* LEFT - LOGO */}
          <div className="d-flex align-items-center">
  <Link href="/">
    <img
      src="/images/transparent_logo.png"
      alt="Royal Ride Logo"
      className="navbar-logo"
      style={{ cursor: "pointer" }}
    />
  </Link>
</div>

          {/* CENTER - DESKTOP MENU */}
          <ul className="navbar-menu d-none d-lg-flex">
            <li>
              <Link href="/" className={pathname === "/" ? "active-nav" : ""}>
                Home <FaChevronDown className="nav-chevron" />
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={pathname === "/about" ? "active-nav" : ""}
              >
                About Us <FaChevronDown className="nav-chevron" />
              </Link>
            </li>

            {/* Book Ride Dropdown */}
            <li className="nav-dropdown">
              <Link
                href="/book-ride"
                className={pathname.startsWith("/book-ride") ? "active-nav" : ""}
              >
                Our Fleet <FaChevronDown className="nav-chevron" />
              </Link>
       <ul className="dropdown-menu">
  {loadingCars
    ? [1, 2, 3].map((i) => (
        <li key={i} className="dropdown-skeleton">
          <div className="skeleton-line"></div>
        </li>
      ))
    : cars.map((car) => (
        <li key={car._id}>
          <Link href={`/book-ride/${car.slug}`}>{car.name}</Link>
        </li>
      ))}
</ul>
            </li>

            {/* Our Services Dropdown */}
      {/* Our Services Dropdown */}
<li className="nav-dropdown">
  <Link
    href="/services"
    className={pathname.startsWith("/services") ? "active-nav" : ""}
  >
    Our Services <FaChevronDown className="nav-chevron" />
  </Link>
  <ul className="dropdown-menu">
    <li>
      <Link href="/services/city-transfers">City Transfers</Link>
    </li>
    <li>
      <Link href="/services/chauffeur-services">Chauffeur Services</Link>
    </li>
    <li>
      <Link href="/services/vienna-airport-transfers">
        Vienna Airport Transfers
      </Link>
    </li>
  </ul>
</li>

            <li>
              <Link
                href="/blog"
                className={pathname === "/blog" ? "active-nav" : ""}
              >
                Blog <FaChevronDown className="nav-chevron" />
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={pathname === "/contact" ? "active-nav" : ""}
              >
                Contact Us <FaChevronDown className="nav-chevron" />
              </Link>
            </li>
          </ul>

          {/* RIGHT - CALL + BUTTON */}
          <div className="d-none d-lg-flex align-items-center gap-4">
            <div className="d-flex align-items-center gap-2 call-wrapper">
              <FiPhoneCall className="phone-icon-large" />
              <div className="call-section">
                <div className="call-text">Call Anytime</div>
                <div className="call-number">+43-6645211316</div>
              </div>
            </div>

            <button className="find-btn" onClick={() => router.push("/find-ride")}>
              Book a Ride
            </button>
          </div>

          {/* MOBILE HAMBURGER */}
          <div className="d-lg-none">
            <FaBars
              className="hamburger-icon"
              onClick={() => setSidebarOpen(true)}
            />
          </div>
        </div>

        {/* SIDEBAR */}
        <div className={`mobile-sidebar ${sidebarOpen ? "active" : ""}`}>
      <div className="sidebar-top">
  <Link
    href="/"
    onClick={() => {
      setSidebarOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }}
  >
    <img
      src="/images/transparent_logo.png"
      alt="Royal Ride Logo"
      className="navbar-logo"
      style={{ cursor: "pointer" }}
    />
  </Link>

  <FaTimes
    className="close-icon"
    onClick={() => setSidebarOpen(false)}
  />
</div>

          <div className="sidebar-content">
            <ul>
              <li>
                <Link href="/" onClick={() => setSidebarOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={() => setSidebarOpen(false)}>
                  About Us
                </Link>
              </li>

              {/* Mobile Book Ride */}
             {/* Mobile Book Ride */}
<li>
  <div
    className="mobile-book-ride"
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    {/* Text navigates to /book-ride */}
    <Link
      href="/book-ride"
      onClick={() => setSidebarOpen(false)}
      style={{ flex: 1 }}
    >
      Our Fleet
    </Link>

    {/* Chevron toggles submenu */}
    <FaChevronDown
      className={`nav-chevron ${mobileSubmenuOpen ? "rotate" : ""}`}
      onClick={() => setMobileSubmenuOpen(!mobileSubmenuOpen)}
      style={{ cursor: "pointer" }}
    />
  </div>

  {mobileSubmenuOpen && (
    <ul className="mobile-submenu">
      {loadingCars
        ? [1, 2, 3].map((i) => (
            <li key={i} className="dropdown-skeleton">
              <div className="skeleton-line"></div>
            </li>
          ))
        : cars.map((car) => (
            <li key={car._id}>
              <Link
                href={`/book-ride/${car.slug}`}
                onClick={() => setSidebarOpen(false)}
              >
                {car.name}
              </Link>
            </li>
          ))}
    </ul>
  )}
</li>

              {/* Mobile Our Services */}
         {/* Mobile Our Services */}
<li>
  <div
    className="mobile-services"
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    {/* Text navigates to /services */}
    <Link
      href="/services"
      onClick={() => setSidebarOpen(false)}
      style={{ flex: 1 }}
    >
      Our Services
    </Link>

    {/* Chevron toggles submenu */}
    <FaChevronDown
      className={`nav-chevron ${mobileServicesOpen ? "rotate" : ""}`}
      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
      style={{ cursor: "pointer" }}
    />
  </div>

  {mobileServicesOpen && (
    <ul className="mobile-submenu">
      <li>
        <Link
          href="/services/city-transfers"
          onClick={() => setSidebarOpen(false)}
        >
          City Transfers
        </Link>
      </li>
      <li>
        <Link
          href="/services/chauffeur-services"
          onClick={() => setSidebarOpen(false)}
        >
          Chauffeur Services
        </Link>
      </li>
      <li>
        <Link
          href="/services/vienna-airport-transfers"
          onClick={() => setSidebarOpen(false)}
        >
          Vienna Airport Transfers
        </Link>
      </li>
    </ul>
  )}
</li>

              <li>
                <Link href="/blog" onClick={() => setSidebarOpen(false)}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={() => setSidebarOpen(false)}>
                  Contact Us
                </Link>
              </li>
            </ul>

           <button
  className="sidebar-btn"
 onClick={() => {
  setSidebarOpen(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
  router.push("/find-ride");
}}
>
  Book a Ride
</button>
          </div>
        </div>

        {/* Overlay */}
        <div
          className={`sidebar-overlay ${sidebarOpen ? "active" : ""}`}
          onClick={() => setSidebarOpen(false)}
        ></div>
      </nav>
    </>
  );
};

export default Navbar;