"use client";

import { ReactNode, useState } from "react";
import { usePathname } from "next/navigation"; // <-- import this
import Image from "next/image";
import { signOut } from "next-auth/react";
import {
  FaTachometerAlt,
  FaBlog,
  FaTaxi,
  FaEnvelope,      // replaced 📩
  FaCar,           // replaced 🚖
  FaGlobe,         // replaced 🌍
  FaUserCircle,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import Link from "next/link";
import "./dashboard/Dashboard.css";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login"; // <-- check login page

  const [blogOpen, setBlogOpen] = useState(false);
  const [taxiOpen, setTaxiOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/admin/login" });
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      {!isLoginPage && (
        <aside className="sidebar">
          <div className="logo-container">
            <Image
              src="/images/transparent_logo.png"
              alt="Logo"
              width={120}
              height={80}
            />
          </div>

      <nav className="nav">
  <Link href="/admin/dashboard" className="nav-item">
    <FaTachometerAlt />
    Dashboard
  </Link>

  {/* Blog Posts */}
  <div
    className="nav-item"
    onClick={() => setBlogOpen(!blogOpen)}
    style={{ justifyContent: "space-between" }}
  >
    <div style={{ display: "flex", alignItems: "center" }}>
      <FaBlog />
      Blog Posts
    </div>
    {blogOpen ? <FaChevronUp /> : <FaChevronDown />}
  </div>

  {blogOpen && (
    <div className="submenu">
      <Link href="/admin/blogs/add" className="sub-nav-item">
        Add Blog
      </Link>
      <Link href="/admin/blogs" className="sub-nav-item">
        View Blogs
      </Link>
    </div>
  )}

  <Link href="/admin/contacts" className="nav-item">
    <FaEnvelope />
    Contact Queries
  </Link>
  <Link href="/admin/ride-booking" className="nav-item">
    <FaCar />
    Ride Booking Queries
  </Link>

  {/* Taxis / Cars */}
  <div
    className="nav-item"
    onClick={() => setTaxiOpen(!taxiOpen)}
    style={{ justifyContent: "space-between" }}
  >
    <div style={{ display: "flex", alignItems: "center" }}>
      <FaTaxi />
      Cars
    </div>
    {taxiOpen ? <FaChevronUp /> : <FaChevronDown />}
  </div>

  {taxiOpen && (
    <div className="submenu">
      <Link href="/admin/cars/add" className="sub-nav-item">
        Add Car
      </Link>
      <Link href="/admin/cars" className="sub-nav-item">
        View Cars
      </Link>
    </div>
  )}

  <Link href="/admin/seo" className="nav-item">
    <FaGlobe />
    SEO Settings
  </Link>
</nav>
        </aside>
      )}

      {/* Main Area */}
      <div className="main-area">
        {!isLoginPage && (
<header className="topbar">
  <div className="topbar-title">Royal Ride</div>

  <div
    className="avatar-container"
    onClick={() => setDropdownOpen(!dropdownOpen)}
    style={{ cursor: "pointer" }}
  >
    <FaUserCircle size={28} />
  </div>

  {dropdownOpen && (
    <div className="dropdown">
      <div
        className="dropdown-item"
        onClick={handleLogout}
      >
        <FaSignOutAlt style={{ marginRight: 10 }} />
        Logout
      </div>
    </div>
  )}
</header>
        )}

        {/* Page content */}
        <div className="content">{children}</div>
      </div>
    </div>
  );
}