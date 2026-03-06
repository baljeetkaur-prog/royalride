// app/blog/[slug]/BlogDetailSearch.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaSearch } from "react-icons/fa";

export default function BlogDetailSearch() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/blog?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <div className="blogdetail-widget blog-widget-search">
      <h3>Search</h3>
      <form onSubmit={handleSearch} className="search-box">
        <input
          type="text"
          placeholder="Search blog..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
       <button
  type="submit"
  style={{
    background: "none",
    border: "none",
    padding: 0,
    cursor: "pointer",
  }}
>
  <FaSearch className="search-icon" />
</button>
      </form>
    </div>
  );
}