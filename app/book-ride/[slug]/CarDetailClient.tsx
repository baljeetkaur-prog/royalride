"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  FaChevronLeft, 
  FaChevronRight, 
  FaUserFriends, 
  FaSuitcaseRolling, 
  FaShareAlt, 
  FaArrowRight 
} from "react-icons/fa";
import CarFormWrapper from "./CarFormwrapper";
import toast from "react-hot-toast";
import AOS from "aos";
import "aos/dist/aos.css";

interface CarType {
  _id: string;
  name: string;
  slug: string;
  model: string;
  seats: number;
  luggageCapacity: number;
  images?: string[];
  features?: string[];
  description?: string;
  metaTitle?: string;        
  metaDescription?: string;
  metaKeywords?: string;
}

interface Props {
  car: CarType;
  otherCars: CarType[];
}

export default function CarDetailClient({ car, otherCars }: Props) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [relatedActiveImage, setRelatedActiveImage] = useState<{ [key: string]: number }>({});

  // NEXT / PREV for main carousel
  const nextImage = () =>
    setActiveImageIndex((prev) => (car.images?.length ? (prev + 1) % car.images.length : prev));

  const prevImage = () =>
    setActiveImageIndex((prev) => (car.images?.length ? (prev - 1 + car.images.length) % car.images.length : prev));

  // AUTO SLIDE
  useEffect(() => {
    if (!car.images || car.images.length <= 1) return;

    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % (car.images?.length ?? 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [car.images]);

  // SHARE FUNCTION
  const handleShare = async () => {
    const productUrl = `${window.location.origin}/book-ride/${car.slug}`;

    try {
      await navigator.clipboard.writeText(productUrl);
      toast.success("Car link copied to clipboard!");
      if (navigator.share) {
        await navigator.share({
          title: car.name,
          text: `Check out this ${car.name}`,
          url: productUrl,
        });
      }
    } catch (err) {
      console.error("Share failed:", err);
      toast.error("Failed to copy link");
    }
  };

  // SET META DATA
  useEffect(() => {
    if (!car) return;

    document.title = car.metaTitle || car.name + " | Book Ride";

    let descriptionTag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.setAttribute("content", car.metaDescription || car.description || "");

    let keywordsTag = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null;
    if (!keywordsTag) {
      keywordsTag = document.createElement("meta");
      keywordsTag.setAttribute("name", "keywords");
      document.head.appendChild(keywordsTag);
    }
    keywordsTag.setAttribute("content", car.metaKeywords || "");
  }, [car]);
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-out-cubic",
  });
}, []);

  return (
    <>
      {/* ================= BANNER & BREADCRUMBS ================= */}
      <section className="cardetail-banner">
        <svg width="0" height="0">
          <defs>
            <linearGradient id="gold-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ebb749" />
              <stop offset="100%" stopColor="#c9851d" />
            </linearGradient>
          </defs>
        </svg>
        <div className="cardetail-overlay">
         <div className="cardetail-banner-content" data-aos="fade-up">
            <h1>{car.name}</h1>
            <p className="cardetail-breadcrumbs">
              <Link href="/">Home</Link>
              <span>&gt;&gt;</span>
              <Link href="/book-ride">Book Ride</Link>
              <span>&gt;&gt;</span>
              <span>{car.name}</span>
            </p>
          </div>
        </div>
      </section>

      {/* ================= CAR DETAIL ================= */}
      <section className="cardetail-main container">
        {/* LEFT: Car Images & Details */}
        <div className="cardetail-left">
          {/* Main Image */}
          <div className="cardetail-main-image-wrapper">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${activeImageIndex * 100}%)` }}
            >
              {(car.images?.length ? car.images : ["/images/default-car.png"]).map((img, idx) => (
                <img key={idx} src={img} className="carousel-image" />
              ))}
            </div>

            {/* Arrows */}
            {(car.images?.length ?? 0) > 1 && (
              <>
                <button className="car-detail-carousel-arrow left" onClick={prevImage}>&lt;</button>
                <button className="car-detail-carousel-arrow right" onClick={nextImage}>&gt;</button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {(car.images?.length ?? 0) > 1 && (
            <div className="cardetail-thumbnails">
              {(car.images ?? []).map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  className={`cardetail-thumb ${activeImageIndex === idx ? "active-thumb" : ""}`}
                  onClick={() => setActiveImageIndex(idx)}
                />
              ))}
            </div>
          )}

          {/* CAR HEADER ROW */}
        <div className="cardetail-header-row" data-aos="fade-up">
            <div className="cardetail-name-icon">
              <h2 className="cardetail-name">{car.name}</h2>
              <FaShareAlt className="share-icon" onClick={handleShare} />
            </div>
            <div className="cardetail-model-badge">{car.model} Model</div>
          </div>

          {/* Specs */}
      <div className="cardetail-specs" data-aos="fade-up">
            <span><FaUserFriends /> {car.seats} Seats</span>
            <span><FaSuitcaseRolling /> {car.luggageCapacity} Luggage</span>
          </div>

          <div className="cardetail-divider" />

          {/* Key Features */}
         <div className="cardetail-key-features" data-aos="fade-up">
            <h3 className="key-features-title">Key Features</h3>
            <div className="key-features-grid">
              {(car.features?.length ? car.features : ["Air Conditioning", "GPS Navigation", "Comfortable Interior"]).map((f, i) => (
                <div key={i} className="key-feature-item">
                  <span className="feature-dot">•</span> {f}
                </div>
              ))}
            </div>
            <div className="cardetail-divider" />
          </div>

          {/* Description */}
        <div className="cardetail-description-section" data-aos="fade-up">
            <h3 className="description-title">Description</h3>
            <div
              className="cardetail-description"
              dangerouslySetInnerHTML={{ __html: car.description || "" }}
            ></div>
          </div>
        </div>

        {/* RIGHT: Form */}
      <div className="cardetail-right" data-aos="fade-up">
          <CarFormWrapper carId={car._id} />
        </div>

        {/* ================= RELATED CARS ================= */}
        <section className="related-cars-section">
          <div className="container">
           <p className="related-subtitle" data-aos="fade-up">You May Also Like</p>
            <h2 className="related-title" data-aos="fade-up">Related Cars</h2>

            <div className="cars-grid">
              {otherCars.map((car) => (
                <div key={car._id} className="car-card">
                  <div className="car-image-wrapper">
                    <div
                      className="carousel-track"
                      style={{ transform: `translateX(-${(relatedActiveImage[car._id] || 0) * 100}%)` }}
                    >
                      {(car.images?.slice(0, 9) ?? ["/images/default-car.png"]).map((img, index) => (
                        <img key={index} src={img} alt={car.name} />
                      ))}
                    </div>

                    {/* Left Arrow */}
                    {(car.images?.length ?? 0) > 1 && (
                      <button
                        className="carousel-arrow left"
                        onClick={() =>
                          setRelatedActiveImage((prev) => ({
                            ...prev,
                            [car._id]: (prev[car._id] || 0) - 1 < 0 ? (car.images?.length ?? 1) - 1 : (prev[car._id] || 0) - 1,
                          }))
                        }
                      >
                        <FaChevronLeft size={12} />
                      </button>
                    )}

                    {/* Right Arrow */}
                    {(car.images?.length ?? 0) > 1 && (
                      <button
                        className="carousel-arrow right"
                        onClick={() =>
                          setRelatedActiveImage((prev) => ({
                            ...prev,
                            [car._id]: ((prev[car._id] || 0) + 1) % (car.images?.length ?? 1),
                          }))
                        }
                      >
                        <FaChevronRight size={12} />
                      </button>
                    )}

                    {/* Dots */}
                    {(car.images?.length ?? 0) > 1 && (
                      <div className="bookridedots-wrapper">
                        {(car.images ?? []).map((_, index) => (
                          <span
                            key={index}
                            className={(relatedActiveImage[car._id] || 0) === index ? "bookridedot active-bookridedot" : "bookridedot"}
                            onClick={() =>
                              setRelatedActiveImage((prev) => ({ ...prev, [car._id]: index }))
                            }
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Car Info */}
                  <div className="model-badge">{car.model} Model</div>
                <div className="car-info" data-aos="fade-up">
                    <h3>{car.name}</h3>
                    <div className="car-specs">
                      <span><FaUserFriends className="spec-icon" /> {car.seats} Seats</span>
                      <span><FaSuitcaseRolling className="spec-icon" /> {car.luggageCapacity} Luggage</span>
                    </div>
                    <div className="car-divider" />
                    <div className="car-features">
                      {(car.features?.length ? car.features : ["Air Conditioning", "GPS Navigation", "Comfortable Interior"])
                        .slice(0, 3)
                        .map((feature, index) => (
                          <div key={index} className="feature-item">
                            <span className="feature-icon"><FaArrowRight /></span>
                            <span>{feature}</span>
                          </div>
                        ))}
                    </div>
                    <div className="car-buttons">
                      <button className="book-btn-bookride">Book Now <span className="double-arrow">»</span></button>
                      <Link href={`/book-ride/${car.slug}`} className="view-btn-bookride">
                        View Detail <FaArrowRight className="btn-icon" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>
    </>
  );
}