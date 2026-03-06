"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./AdminBlogs.css";

interface BlogType {
  _id: string;
  title: string;
  slug: string;
  category: string;
  createdAt: string;
}

export default function AdminBlogs() {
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
  const handleDelete = async (id: string) => {
  const confirmDelete = confirm("Are you sure you want to delete this blog?");
  if (!confirmDelete) return;

  try {
    const res = await fetch(`/api/blog/delete/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (data.success) {
      // Remove blog instantly without refetch
      setBlogs((prev) => prev.filter((blog) => blog._id !== id));
    } else {
      alert(data.error || "Delete failed");
    }
  } catch (error) {
    console.error("Delete error:", error);
    alert("Something went wrong");
  }
};

  return (
 <div className="admin-blogs-page">
  <h2>Admin - All Blogs</h2>

  <div className="blog-grid">
    {blogs.map((blog) => (
      <div key={blog._id} className="blog-card">
        <h3>{blog.title}</h3>
        <p><strong>Category:</strong> {blog.category}</p>
        <p><strong>Date:</strong> {new Date(blog.createdAt).toLocaleDateString()}</p>

        <div className="blog-actions">
          <Link href={`/admin/blogs/${blog.slug}`}>
            <button>View</button>
          </Link>
          <Link href={`/admin/blogs/edit/${blog.slug}`}>
            <button>Edit</button>
          </Link>
          <button
            className="delete-btn"
            onClick={() => handleDelete(blog._id)}
          >
            Delete
          </button>
        </div>
      </div>
    ))}
  </div>
</div>
  );
}