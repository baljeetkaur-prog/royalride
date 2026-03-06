"use client";

import { useEffect, useState } from "react";
import "./Dashboard.css";

export default function DashboardClient() {
  const [totalBlogs, setTotalBlogs] = useState<number>(0);
  const [totalCars, setTotalCars] = useState<number>(0);
  const [totalQueries, setTotalQueries] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCounts();
  }, []);

  const fetchCounts = async () => {
    try {
      const [blogRes, carRes, bookingRes] = await Promise.all([
        fetch("/api/blog/get"),
        fetch("/api/cars/get"),
        fetch("/api/ride-booking"),
      ]);

      const blogData = await blogRes.json();
      const carData = await carRes.json();
      const bookingData = await bookingRes.json();

      if (blogData.success) setTotalBlogs(blogData.blogs.length);
      if (carData.success) setTotalCars(carData.cars.length);
      if (bookingData.success) setTotalQueries(bookingData.count);
    } catch (error) {
      console.error("Dashboard fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-page">
      <h1>Welcome Admin 👋</h1>
      <p>This is your dashboard.</p>

      <div className="cards-container">
        <div className="card">
          {loading ? "Loading..." : `Total Blogs: ${totalBlogs}`}
        </div>

        <div className="card">
          {loading ? "Loading..." : `Total Vehicles: ${totalCars}`}
        </div>

        <div className="card">
          {loading ? "Loading..." : `Total Queries: ${totalQueries}`}
        </div>
      </div>
    </div>
  );
}