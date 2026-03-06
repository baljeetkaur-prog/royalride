"use client";

import { useState, useEffect } from "react";
import "./AdminSeo.css"; 

export default function AdminSeoPage() {
  const [page, setPage] = useState("home");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [index, setIndex] = useState(true);
  const [follow, setFollow] = useState(true);

  // Fetch SEO when page changes
  useEffect(() => {
    const fetchSeo = async () => {
      const res = await fetch(`/api/admin/seo/${page}`);
      const data = await res.json();

      if (data.success) {
        // Populate with fetched data
        setTitle(data.seo.title || "");
        setDescription(data.seo.description || "");
        setKeywords(data.seo.keywords || "");
        setIndex(data.seo.index ?? true);
        setFollow(data.seo.follow ?? true);
      } else {
        // 🔹 Reset to blank/default if no SEO exists
        setTitle("");
        setDescription("");
        setKeywords("");
        setIndex(true);
        setFollow(true);
      }
    };

    fetchSeo();
  }, [page]);

  const handleSave = async () => {
    const res = await fetch("/api/admin/seo/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        page,
        title,
        description,
        keywords,
        index,
        follow,
      }),
    });

    const data = await res.json();
    if (data.success) {
      alert("SEO Updated Successfully");
    }
  };

return (
  <div className="admin-seo-page">
    <h2>SEO Settings</h2>

    <div className="seo-form">
      <div className="form-group">
        <label>Select Page</label>
        <select value={page} onChange={(e) => setPage(e.target.value)}>
          <option value="home">Home Page</option>
          <option value="about">About Page</option>
          <option value="contact">Contact Page</option>
          <option value="blog">Blog Page</option>
          <option value="book-ride">Book Ride Page</option>
          <option value="find-ride">Find Ride Page</option>
          <option value="services">Services Page</option>
        </select>
      </div>

      <div className="form-group">
        <label>Meta Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Keywords</label>
        <input
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
        />
      </div>

      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={index}
            onChange={() => setIndex(!index)}
          />
          Allow Indexing
        </label>
      </div>

      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={follow}
            onChange={() => setFollow(!follow)}
          />
          Allow Follow
        </label>
      </div>

      <button className="seo-submit-btn" onClick={handleSave}>
        Save SEO
      </button>
    </div>
  </div>
);
}