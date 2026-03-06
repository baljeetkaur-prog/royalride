"use client";

import React, { useState, useRef, useEffect } from "react";
import "./Taxisection.css";
import Link from "next/link";
import gsap from "gsap";

interface CarType {
  _id: string;
  name: string;
  slug: string;
  category: string;
  seats: string;
  features: string[];
  images?: string[];
  thumbnail?: string;
}

const Taxisection: React.FC = () => {
  const [filters, setFilters] = useState<string[]>(["All"]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingCars, setLoadingCars] = useState(true);

  const [carsData, setCarsData] = useState<CarType[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [carsPerView, setCarsPerView] = useState(4);
  const sectionRef = useRef<HTMLDivElement>(null);
  

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/cars/category");
        const data = await res.json();
        if (data.success) {
          setFilters(["All", ...data.categories.map((c: any) => c.name)]);
        }
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Fetch cars
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch("/api/cars/get");
        const data = await res.json();
        if (data.success) setCarsData(data.cars);
      } catch (err) {
        console.error("Failed to fetch cars:", err);
      } finally {
        setLoadingCars(false);
      }
    };
    fetchCars();
  }, []);

  // Responsive cars per view
  useEffect(() => {
    const updateCarsPerView = () => {
      if (window.innerWidth <= 600) setCarsPerView(1);
      else if (window.innerWidth <= 992) setCarsPerView(2);
      else setCarsPerView(4);
    };
    updateCarsPerView();
    window.addEventListener("resize", updateCarsPerView);
    return () => window.removeEventListener("resize", updateCarsPerView);
  }, []);

  // Filtered cars
  const filteredCars =
    activeFilter === "All"
      ? carsData
      : carsData.filter((car) => car.category === activeFilter);

  const maxIndex = Math.max(filteredCars.length - carsPerView, 0);

  // GSAP slider
  useEffect(() => {
    if (!sliderRef.current) return;
    const firstCard = sliderRef.current.children[0] as HTMLElement;
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const gap = 20;

    const moveAmount = startIndex * (cardWidth + gap);

    gsap.to(sliderRef.current, {
      x: -moveAmount,
      duration: 0.6,
      ease: "power3.out",
    });
  }, [startIndex, carsPerView, filteredCars.length]);
  useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.from(".taxi-small-title", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    gsap.from(".taxi-main-title", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      delay: 0.2,
      ease: "power3.out",
    });

    gsap.from(".taxi-filters", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      delay: 0.4,
      ease: "power3.out",
    });

    gsap.from(".taxi-card", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      delay: 0.6,
      stagger: 0.15,
      ease: "power3.out",
    });

  }, sectionRef);

  return () => ctx.revert();
}, [filteredCars]);

  return (
   <section className="taxi-section" ref={sectionRef}>
      <div className="taxi-container">
        <p className="taxi-small-title">Premium Fleet</p>
        <h2 className="taxi-main-title">
          Royal Ride – Airport & City Transfers
        </h2>

        {/* Filters */}
        <div className="taxi-filters">
          {loadingCategories
            ? [...Array(4)].map((_, i) => (
                <span key={i} className="filter-skeleton"></span>
              ))
            : filters.map((filter) => (
                <button
                  key={filter}
                  className={`taxi-filter-btn ${
                    activeFilter === filter ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveFilter(filter);
                    setStartIndex(0);
                  }}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
        </div>

        {/* Slider */}
        <div className="taxi-slider-wrapper">
          <div className="taxi-slider" ref={sliderRef}>
            {loadingCars
              ? [...Array(carsPerView)].map((_, i) => (
                  <div key={i} className="taxi-card skeleton-card">
                    <div className="card-image-section skeleton-image"></div>
                    <div className="card-content">
                      <div className="skeleton-text title"></div>
                      <div className="skeleton-text seats"></div>
                      <div className="skeleton-text feature"></div>
                      <div className="skeleton-btn"></div>
                    </div>
                  </div>
                ))
              : filteredCars.map((car) => (
                  <div className="taxi-card" key={car._id}>
                    <div className="card-image-section">
                      <Link href={`/book-ride/${car.slug}`}>
                        <img
                          src={
                            car.thumbnail ||
                            car.images?.[0] ||
                            "/images/default_car.png"
                          }
                          alt={car.name}
                        />
                      </Link>
                    </div>
                    <div className="card-content">
                    <Link href={`/book-ride/${car.slug}`} className="car-name-link">
  <h3 className="car-name">{car.name}</h3>
</Link>
                      <p className="seats">{car.seats} Seats</p>
                      <ul>
                        {car.features?.map((feature, i) => (
                          <li key={i}>→ {feature}</li>
                        ))}
                      </ul>

                      <button
                        className="book-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          window.location.href = `/find-ride`;
                        }}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
          </div>
        </div>

        {/* Pagination */}
        {filteredCars.length > carsPerView && (
          <div className="pagination-dots">
            {[...Array(maxIndex + 1)].map((_, index) => (
              <span
                key={index}
                className={`dot ${startIndex === index ? "active-dot" : ""}`}
                onClick={() => setStartIndex(index)}
              ></span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Taxisection;