"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaUserCircle, FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import gsap from "gsap";
import "./BlogSection.css";

interface BlogType {
  _id: string;
  title: string;
  slug: string;
  desc: string;
  img: string;
  date: string;
}

export default function BlogSection() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const [blogsPerView, setBlogsPerView] = useState(3);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const titleRef = useRef<HTMLHeadingElement>(null);
const subtitleRef = useRef<HTMLParagraphElement>(null);
const buttonRef = useRef<HTMLButtonElement>(null);

  // ---------------- FETCH BLOGS ----------------
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/blog/get");
        const data = await res.json();
        if (data.success && data.blogs) {
          const mappedBlogs = data.blogs.map((b: any) => ({
            _id: b._id,
            title: b.title,
            slug: b.slug,
            desc:
              b.contentBlocks && b.contentBlocks.length > 0
                ? b.contentBlocks[0].html.replace(/<[^>]+>/g, "").slice(0, 80) + "..."
                : "",
            img: b.image || "/images/blog-placeholder.jpg",
            date: new Date(b.createdAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            }),
          }));
          setBlogs(mappedBlogs);
        }
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // ---------------- RESPONSIVE ----------------
  useEffect(() => {
    const updateBlogsPerView = () => {
      if (window.innerWidth <= 600) setBlogsPerView(1);
      else if (window.innerWidth <= 992) setBlogsPerView(2);
      else setBlogsPerView(3);
    };

    updateBlogsPerView();
    window.addEventListener("resize", updateBlogsPerView);
    return () => window.removeEventListener("resize", updateBlogsPerView);
  }, []);

  const maxIndex = Math.max(blogs.length - blogsPerView, 0);

  // ---------------- GSAP ANIMATION ----------------
  useEffect(() => {
    if (!sliderRef.current) return;
    const firstCard = sliderRef.current.children[0] as HTMLElement;
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const gap = 30;

    const moveAmount = startIndex * (cardWidth + gap);

    gsap.to(sliderRef.current, {
      x: -moveAmount,
      duration: 0.6,
      ease: "power3.out",
    });
  }, [startIndex, blogsPerView, blogs]);

  const handleGoToBlogs = () => {
    router.push("/blog");
  };
  useEffect(() => {
  if (!titleRef.current || !buttonRef.current || !subtitleRef.current) return;

  const tl = gsap.timeline();

  tl.from(subtitleRef.current, {
    y: 40,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out",
  })
    .from(
      titleRef.current,
      {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.3"
    )
    .from(
      buttonRef.current,
      {
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      },
      "-=0.4"
    );
}, []);

  return (
    <section className="blog-section">
      <div className="blog-container">
        {/* Header */}
      <div className="blog-top">
  <div>
    <p className="blog-subtitle" ref={subtitleRef}>
      News & Blogs
    </p>

    <h2 className="blog-title" ref={titleRef}>
      Read Our Latest Blog <br /> And Article
    </h2>
  </div>

  <button
    className="blog-btn"
    onClick={handleGoToBlogs}
    ref={buttonRef}
  >
    Go to Blogs
  </button>
</div>

        {/* Slider */}
        <div className="blog-slider-wrapper">
          <div className="blog-slider" ref={sliderRef}>
            {loading
              ? [...Array(blogsPerView)].map((_, i) => (
                  <div key={i} className="blog-card skeleton-card">
                    <div className="blog-image-box skeleton-image"></div>
                    <div className="blog-overlay">
                      <div className="blog-meta">
                        <div className="skeleton-text meta-line"></div>
                        <div className="skeleton-text meta-line"></div>
                      </div>
                      <div className="skeleton-text title"></div>
                      <div className="skeleton-text desc"></div>
                      <div className="skeleton-btn"></div>
                    </div>
                  </div>
                ))
              : blogs.map((blog) => (
                  <div className="blog-card" key={blog._id}>
                    <div className="blog-image-box">
                      <Image src={blog.img} alt={blog.title} fill className="blog-image" />
                    </div>

                    <div className="blog-overlay">
                      <div className="blog-meta">
                        <FaUserCircle className="meta-icon" />
                        <span>By Admin</span>
                        <FaCalendarAlt className="meta-icon calendar" />
                        <span>{blog.date}</span>
                      </div>

                      <h3 className="blog-heading">{blog.title}</h3>
                      <div
                        className="blog-desc"
                        dangerouslySetInnerHTML={{ __html: blog.desc }}
                      />

                      <div
                        className="blog-readmore"
                        onClick={() => router.push(`/blog/${blog.slug}`)}
                        style={{ cursor: "pointer" }}
                      >
                        <span>Read More</span>
                        <div className="arrow-box">
                          <FaArrowRight />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </div>

        {/* Dots */}
        {!loading && blogs.length > blogsPerView && (
          <div className="blog-dots">
            {[...Array(maxIndex + 1)].map((_, index) => (
              <span
                key={index}
                className={`dot ${startIndex === index ? "active-dot" : ""}`}
                onClick={() => setStartIndex(index)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}