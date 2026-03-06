"use client";

import Image from "next/image";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaStar } from "react-icons/fa";
import "./TestimonialSection.css"; 

export default function TestimonialSection() {
  const testimonials = [
    {
      img: "/images/feedback1.png",
      name: "Alice Johnson",
      rating: 5,
      text: "Royal Ride provided an amazing experience. Highly recommend their services!",
    },
    {
      img: "/images/feedback2.png",
      name: "Mark Wilson",
      rating: 4,
      text: "Great service, punctual and very friendly staff.",
    },
    {
      img: "/images/feedback3.png",
      name: "Sophie Lee",
      rating: 5,
      text: "The ride was comfortable and luxurious. Loved every moment!",
    },
    {
      img: "/images/feedback4.png",
      name: "James Brown",
      rating: 4,
      text: "Good pricing and excellent drivers. Will book again.",
    },
  ];
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-in-out",
  });
}, []);

  return (
    
    <section className="testimonial-section py-16">
      <div className="container mx-auto max-w-[1200px] px-4">
        {/* Heading Section */}
        <div className="testimonial-heading">
       <p 
  className="testimonial-subtitle"
  data-aos="fade-up"
>Client Reviews</p>
<h2 
  className="testimonial-title"
  data-aos="fade-up"
  data-aos-delay="200"
>
  Trusted by Hundreds for Exceptional Royal Ride Service
</h2>
        </div>

        {/* Content: Left Image + Right Testimonials */}
        <div className="testimonial-content flex flex-col lg:flex-row items-start gap-12">
          {/* Left Image */}
<div 
  className="testimonial-left flex-1"
  data-aos="fade-right"
>
  <Image
    src="/images/testimonial_main_img.png"
    alt="Testimonials"
    width={500}
    height={500}
    className="w-full h-auto rounded-lg block"
  />

  <Image
    src="/images/google_rate.png"
    alt="Google Rating"
    width={100}
    height={100}
    className="google-rating"
  />
</div>

          {/* Right Testimonials */}
          <div className="testimonial-right flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((item, idx) => (
  <div
    key={idx}
    className="testimonial-box p-6 border rounded-lg transition"
    data-aos="fade-up"
    data-aos-delay={idx * 200}
  >
                <div className="flex flex-col items-center text-center">
                  {/* Client Image */}
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="rounded-full mb-3"
                  />
                  {/* Name */}
                  <h4 className="font-semibold mb-2">{item.name}</h4>
                  {/* Stars */}
              <div className="stars">
  {[...Array(5)].map((_, i) => (
    <FaStar
      key={i}
      className={`star ${i < item.rating ? "filled" : "empty"}`}
    />
  ))}
</div>
                  {/* Testimonial Text */}
                  <p className="text-gray-600 text-sm">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}