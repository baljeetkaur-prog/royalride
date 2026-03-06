"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import "./BookRide.css";
import { FaChevronLeft, FaChevronRight, FaUserFriends } from "react-icons/fa";
import { FaSuitcaseRolling } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

interface Car {
  _id: string;
  name: string;
  slug: string;
  model: string;
  seats: number;
  luggageCapacity: number;
  images: string[];
  category?: string;
  features?: string[];
}

interface Category {
  _id: string;
  name: string;
}

export default function BookRidePage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeImage, setActiveImage] = useState<{ [key: string]: number }>({});
  const [loadingCars, setLoadingCars] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const carsPerPage = 9;

  const filteredCars =
    selectedCategory === "all"
      ? cars
      : cars.filter((car) => car.category === selectedCategory);

  const totalPages = Math.ceil(filteredCars.length / carsPerPage);
  const paginatedCars = filteredCars.slice(
    (currentPage - 1) * carsPerPage,
    currentPage * carsPerPage
  );

  useEffect(() => {
    fetchCars();
    fetchCategories();
  }, []);

  const fetchCars = async () => {
    setLoadingCars(true);
    try {
      const res = await fetch("/api/cars/get");
      const data = await res.json();
      if (data.success) setCars(data.cars || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingCars(false);
    }
  };

  const fetchCategories = async () => {
    setLoadingCategories(true);
    try {
      const res = await fetch("/api/cars/car-categories/get");
      const data = await res.json();
      if (data.success) setCategories(data.categories || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingCategories(false);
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
      {/* ================= BANNER ================= */}
      <section className="bookride-banner">
        <div className="bookride-overlay">
        <div className="bookride-banner-content" data-aos="fade-up">
            <h1>Our Fleet</h1>
            <p className="bookride-breadcrumb">
              <Link href="/">Home</Link>
              <span>&gt;&gt;</span>
              <span>Fleet</span>
            </p>
          </div>
        </div>
      </section>

      {/* Gradient defs for icons */}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="gold-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ebb749" />
            <stop offset="100%" stopColor="#c9851d" />
          </linearGradient>
        </defs>
      </svg>

      {/* ================= CATEGORY SECTION ================= */}
      <section className="bookride-categories">
       <div className="bookride-container">
         <div className="category-wrapper" data-aos="fade-up">
            {loadingCategories
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="category-skeleton"></div>
                ))
              : <>
                 <button
  className={`category-btn ${
    selectedCategory === "all" ? "active-category" : ""
  }`}
  onClick={() => setSelectedCategory("all")}
>
  All
</button>
              {categories.map((cat) => (
  <button
    key={cat._id}
    className={`category-btn ${
      selectedCategory === cat.name ? "active-category" : ""
    }`}
    onClick={() => setSelectedCategory(cat.name)}
  >
    {cat.name}
  </button>
))}
                </>
            }
          </div>
        </div>
      </section>

      {/* ================= CARS SECTION ================= */}
      <section className="bookride-cars">
        <div className="bookride-container">
          {loadingCars ? (
            <div className="cars-grid">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="car-card-skeleton">
                  <div className="skeleton-image"></div>
                  <div className="skeleton-text"></div>
                  <div className="skeleton-text short"></div>
                </div>
              ))}
            </div>
          ) : paginatedCars.length > 0 ? (
            <div className="cars-grid">
              {paginatedCars.map((car) => (
                <div key={car._id} className="car-card">
                  {/* ================= CAR IMAGE & SLIDER ================= */}
                  <div className="car-image-wrapper">
                    <div
                      className="carousel-track"
                      style={{ transform: `translateX(-${(activeImage[car._id] || 0) * 100}%)` }}
                    >
                      {(car.images?.length ? car.images : ["/images/default-car.png"]).map(
                        (img, index) => (
                          <img key={index} src={img} alt={car.name} />
                        )
                      )}
                    </div>

                    {car.images?.length > 1 && (
                      <>
                        <button
                          className="carousel-arrow left"
                          onClick={() =>
                            setActiveImage((prev) => ({
                              ...prev,
                              [car._id]: (prev[car._id] || 0) - 1 < 0
                                ? car.images!.length - 1
                                : (prev[car._id] || 0) - 1,
                            }))
                          }
                        >
                          <FaChevronLeft size={12} />
                        </button>
                        <button
                          className="carousel-arrow right"
                          onClick={() =>
                            setActiveImage((prev) => ({
                              ...prev,
                              [car._id]: ((prev[car._id] || 0) + 1) % car.images!.length,
                            }))
                          }
                        >
                          <FaChevronRight size={12} />
                        </button>
                        <div className="bookridedots-wrapper">
                          {car.images.map((_, index) => (
                            <span
                              key={index}
                              className={(activeImage[car._id] || 0) === index
                                ? "bookridedot active-bookridedot"
                                : "bookridedot"}
                              onClick={() =>
                                setActiveImage((prev) => ({ ...prev, [car._id]: index }))
                              }
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  {/* ================= MODEL BADGE ================= */}
                  <div className="model-badge">{car.model} Model</div>

                  {/* ================= CAR INFO ================= */}
                 <div className="car-info" data-aos="fade-up">
                    <h3>{car.name}</h3>

                    <div className="car-specs">
                      <span>
                        <FaUserFriends className="spec-icon" /> {car.seats} Seats
                      </span>
                      <span>
                        <FaSuitcaseRolling className="spec-icon" /> {car.luggageCapacity} Luggage
                      </span>
                    </div>

                    <div className="car-divider" />

                    <div className="car-features">
                      {(car.features?.length ? car.features : [
                        "Air Conditioning",
                        "GPS Navigation",
                        "Comfortable Interior",
                      ]).slice(0, 3).map((feature, index) => (
                        <div key={index} className="feature-item">
                          <span className="feature-icon"><FaArrowRight /></span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                <div className="car-buttons">
  <Link href="/find-ride">
    <button className="book-btn-bookride">
      Book Now <span className="double-arrow">»</span>
    </button>
  </Link>

  <Link href={`/book-ride/${car.slug}`} className="view-btn-bookride">
    View Detail <FaArrowRight className="btn-icon" />
  </Link>
</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-cars-found" data-aos="fade-up">No Ride Found</div>
          )}

          {/* ================= PAGINATION ================= */}
          {totalPages > 1 && !loadingCars && (
            <div className="pagination-wrapper" data-aos="fade-up">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  className={`pagination-btn ${currentPage === i + 1 ? "active-page" : ""}`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}