"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaRegCalendarAlt, FaUserCircle, FaArrowRight, FaSearch } from "react-icons/fa";
import "./Blog.css";
import AOS from "aos";
import "aos/dist/aos.css";

interface BlogType {
  _id: string;
  title: string;
  slug: string;
  image: string;
  createdAt: string;
  category?: string;
  contentBlocks?: { type: string; html: string }[];
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true); // <-- track loading state

  const blogsPerPage = 7;
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" ? true : blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

useEffect(() => {
  setLoading(true);

  Promise.all([
    fetch("/api/blog/get").then((res) => res.json()),
    fetch("/api/category").then((res) => res.json())
  ]).then(([blogData, categoryData]) => {
    if (blogData.success) setBlogs(blogData.blogs);
    if (categoryData.success)
      setCategories(categoryData.categories.map((c: any) => c.name));
    setLoading(false);
  });

  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-out-cubic",
  });

}, []);

  const recentBlogs = [...blogs]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);
    

  return (
    <>
      {/* ================= BANNER ================= */}
      <section className="blogmain-banner">
        <div className="blogmain-overlay">
         <div className="blogmain-banner-content" data-aos="fade-up">
            <h1>Our Blog</h1>
            <p className="blogmain-breadcrumb">
              <Link href="/">Home</Link>
              <span>&gt;&gt;</span>
              <span>Blog</span>
            </p>
          </div>
        </div>
      </section>

      {/* ================= BLOG SECTION ================= */}
      <section className="blogmain-section">
        <div className="blogmain-container">
          {/* LEFT SIDE - BLOGS */}
          <div className="blogmain-left">
            {loading ? (
              // Skeleton Loader for Blog Cards
              Array.from({ length: 5 }).map((_, idx) => (
                <div className="blogmain-card skeleton" key={idx}>
                  <div className="blogmain-card-img skeleton-img" />
                  <div className="blogmain-content">
                    <h2 className="skeleton-text title" />
                    <p className="skeleton-text desc" />
                    <p className="skeleton-text desc" />
                    <div className="blogmain-meta">
                      <span className="skeleton-text meta" />
                      <span className="skeleton-text meta" />
                    </div>
                    <div className="skeleton-btn" />
                  </div>
                </div>
              ))
            ) : currentBlogs.length > 0 ? (
              currentBlogs.map((blog) => {
                const rawHtml = blog.contentBlocks?.[0]?.html || "";
                const tempDiv = document.createElement("div");
                tempDiv.innerHTML = rawHtml;
                const plainText = tempDiv.textContent || tempDiv.innerText || "";
                const textOnly = plainText.slice(0, 180);

                return (
                  <div 
  className="blogmain-card" 
  key={blog._id}
  data-aos="fade-up"
>
                    {blog.image && (
                      <img src={blog.image} alt={blog.title} className="blogmain-card-img" />
                    )}
                    <div className="blogmain-content">
                      <h2>{blog.title}</h2>
                      <p className="blogmain-desc">
                        {textOnly}
                        {textOnly.length >= 180 && "..."}
                      </p>
                      <div className="blogmain-meta">
                        <span className="blogmain-date">
                          <FaRegCalendarAlt style={{ marginRight: "5px" }} />
                          {new Date(blog.createdAt).toLocaleDateString()}
                        </span>
                        <span className="blogmain-author">
                          <FaUserCircle style={{ marginRight: "5px" }} />
                          By Admin
                        </span>
                      </div>
                      <Link href={`/blog/${blog.slug}`}>
                        <button className="blogmain-readmore">
                          Read More <FaArrowRight style={{ marginLeft: "6px" }} />
                        </button>
                      </Link>
                    </div>
                  </div>
                );
              })
            ) : (
              <p style={{ textAlign: "center", marginTop: "20px", fontWeight: 500 }}>
                No Blog Found
              </p>
            )}

            {/* Pagination */}
            {totalPages > 1 && currentBlogs.length > 0 && (
              <div className="blog-pagination">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`pagination-btn ${currentPage === i + 1 ? "active" : ""}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT SIDE - SIDEBAR */}
          <div className="blogmain-right">
            {loading ? (
              <>
                {/* Skeleton Search */}
                <div className="blogmain-widget blog-widget-search skeleton-widget">
                  <div className="skeleton-input" />
                </div>
                {/* Skeleton Recent Posts */}
                <div className="blogmain-widget blog-widget-bg skeleton-widget">
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <div className="blogmain-recent-item skeleton" key={idx}>
                      <div className="skeleton-img-small" />
                      <div className="blogmain-recent-content">
                        <p className="skeleton-text" />
                        <span className="skeleton-text meta" />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Skeleton Categories */}
                <div className="blogmain-widget blog-widget-bg skeleton-widget">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <p className="skeleton-text" key={idx}></p>
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* Search Box */}
                <div className="blogmain-widget blog-widget-search">
                  <h3>Search</h3>
                  <div className="search-box">
                    <input
                      type="text"
                      placeholder="Search..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    <FaSearch className="search-icon" />
                  </div>
                </div>

                {/* Recent Posts */}
                <div className="blogmain-widget blog-widget-bg">
                  <h3 className="no-underline">Recent Posts</h3>
                  {recentBlogs.map((blog) => (
                    <Link href={`/blog/${blog.slug}`} key={blog._id}>
                      <div className="blogmain-recent-item">
                        {blog.image && <img src={blog.image} alt={blog.title} />}
                        <div className="blogmain-recent-content">
                          <p className="blogmain-recent-title-sidebar">{blog.title}</p>
                          <span className="blogmain-recent-date">
                            {new Date(blog.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Categories */}
                <div className="blogmain-widget blog-widget-bg">
                  <h3 className="no-underline">Categories</h3>
                  <p
                    onClick={() => {
                      setSelectedCategory("All");
                      setCurrentPage(1);
                    }}
                    className={selectedCategory === "All" ? "active-category" : ""}
                  >
                    All
                  </p>
                  {categories.map((cat) => (
                    <p
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setCurrentPage(1);
                      }}
                      className={selectedCategory === cat ? "active-category" : ""}
                    >
                      {cat}
                    </p>
                  ))}
                </div>

                {/* Sidebar Image */}
                <div className="blogmain-widget">
                  <img src="/images/blog_img.jpg" alt="Blog" style={{ borderRadius: "4px" }} />
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}