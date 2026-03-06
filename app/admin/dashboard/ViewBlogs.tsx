"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface BlogType {
  _id: string;
  title: string;
  slug: string;
  category: string;
  createdAt: string;
}

export default function ViewBlogs() {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blog/get");
      const data = await res.json();

      if (data.success) {
        setBlogs(data.blogs);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading blogs...</p>;
  if (blogs.length === 0) return <p>No blogs found.</p>;

  return (
    <div>
      <h2>All Blogs</h2>

      <div style={{ display: "grid", gap: "20px", marginTop: "20px" }}>
        {blogs.map((blog) => (
          <div
            key={blog._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>{blog.title}</h3>

            <p>
              <strong>Category:</strong> {blog.category}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(blog.createdAt).toLocaleDateString()}
            </p>

          <Link href={`/admin/blogs/${blog.slug}`}>
              <button
                style={{
                  marginTop: "10px",
                  padding: "6px 12px",
                  background: "black",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                View
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}