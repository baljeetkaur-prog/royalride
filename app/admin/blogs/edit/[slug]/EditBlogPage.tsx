"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import "../../add/AddBlogPage.css";

interface BlogType {
  _id: string;
  title: string;
  slug: string;
  category: string;
  tags?: string[];
  contentBlocks: any[];
  image?: string;
  cloudinary_id?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
}
export default function EditBlogPage({ blog }: { blog: BlogType }) {
  const router = useRouter();

  // ---------------- Prefilled States ----------------
  const [title, setTitle] = useState(blog.title);
  const [slug, setSlug] = useState(blog.slug);
const [isSlugEdited, setIsSlugEdited] = useState(false);
  const [category, setCategory] = useState(blog.category);
  const [tags, setTags] = useState<string[]>(blog.tags || []);
  const [tagInput, setTagInput] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [metaTitle, setMetaTitle] = useState(blog.metaTitle || "");
const [metaDescription, setMetaDescription] = useState(blog.metaDescription || "");
const [metaKeywords, setMetaKeywords] = useState(blog.metaKeywords || "");
  const [image, setImage] = useState<string | null>(blog.image || null);
  const editorRef = useRef<HTMLDivElement>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [cloudinaryId, setCloudinaryId] = useState<string | null>(
  blog.cloudinary_id || null
);
  const [newCategory, setNewCategory] = useState("");
  const [content, setContent] = useState<string>(
    blog.contentBlocks?.[0]?.html || ""
  );

  // ---------------- Fetch Categories ----------------
  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch("/api/category");
      const data = await res.json();
      if (data.success) {
        setCategories(data.categories.map((c: any) => c.name));
      }
    };
    fetchCategories();
  }, []);
  useEffect(() => {
  if (editorRef.current) {
    editorRef.current.innerHTML = blog.contentBlocks?.[0]?.html || "";
  }
}, [blog]);

  // ---------------- Slug Generator ----------------
  const generateSlug = (text: string) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (!isSlugEdited) setSlug(generateSlug(newTitle));
  };

  // ---------------- Image ----------------
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    setImageFile(e.target.files[0]);
    setImage(URL.createObjectURL(e.target.files[0]));
  };

  // ---------------- Tags ----------------
  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      setTags([...tags, tagInput]);
      setTagInput("");
    }
  };

  // ---------------- Editor Tools ----------------
  const applyFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value);
  };

  const applyLink = () => {
    const url = prompt("Enter URL");
    if (url) document.execCommand("createLink", false, url);
  };

  // ---------------- Update Submit ----------------
const handleUpdate = async (e: React.FormEvent) => {
  e.preventDefault();

  let imageUrl = image; // keep old image by default
  let updatedCloudinaryId = cloudinaryId; // keep old id

  if (imageFile) {
    const formData = new FormData();
    formData.append("file", imageFile);

    const uploadRes = await fetch("/api/blog/upload-image", {
      method: "POST",
      body: formData,
    });

    const uploadData = await uploadRes.json();

    if (!uploadData.success) {
      alert("Image upload failed");
      return;
    }

    imageUrl = uploadData.url;
    updatedCloudinaryId = uploadData.cloudinary_id;
  }

  const res = await fetch(`/api/blog/update/${blog._id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      slug,
      category,
      tags,
      contentBlocks: [{ type: "p", html: content }],
      image: imageUrl,
      cloudinary_id: updatedCloudinaryId,
      metaTitle,           // ✅ send meta title
      metaDescription,     // ✅ send meta description
      metaKeywords,        // ✅ send meta keywords
    }),
  });

  const data = await res.json();

  if (data.success) {
    alert("Blog updated successfully!");
    router.push("/admin/blogs");
  } else {
    alert("Update failed");
  }
};

  // ---------------- UI ----------------
  return (
    <div className="add-blog-page">
      <h2>Edit Blog</h2>

      <form onSubmit={handleUpdate} className="blog-form">

        {/* Title */}
        <div className="form-group">
          <label>Blog Title</label>
          <input value={title} onChange={handleTitleChange} required />
        </div>

        {/* Slug */}
        <div className="form-group">
          <label>Slug</label>
          <input
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setIsSlugEdited(true);
            }}
            required
          />
        </div>
        {/* Meta Title */}
<div className="form-group">
  <label>Meta Title</label>
  <input
    type="text"
    value={metaTitle}
    onChange={(e) => setMetaTitle(e.target.value)}
    placeholder="SEO title (optional)"
  />
</div>

{/* Meta Description */}
<div className="form-group">
  <label>Meta Description</label>
  <textarea
    value={metaDescription}
    onChange={(e) => setMetaDescription(e.target.value)}
    rows={3}
    placeholder="SEO description (optional)"
  />
</div>

{/* Meta Keywords */}
<div className="form-group">
  <label>Meta Keywords</label>
  <input
    type="text"
    value={metaKeywords}
    onChange={(e) => setMetaKeywords(e.target.value)}
    placeholder="Comma-separated keywords (optional)"
  />
</div>

        {/* Category */}
        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Image */}
        <div className="form-group">
          <label>Blog Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {image && <img src={image} width={200} />}
        </div>

        {/* Editor Toolbar */}
        <div style={{ marginBottom: 10 }}>
          <button type="button" onClick={() => applyFormat("bold")}>B</button>
          <button type="button" onClick={() => applyFormat("italic")}>I</button>
          <button type="button" onClick={() => applyFormat("underline")}>U</button>
          <button type="button" onClick={applyLink}>🔗</button>
          <button type="button" onClick={() => applyFormat("insertUnorderedList")}>• List</button>
          <button type="button" onClick={() => applyFormat("insertOrderedList")}>1. List</button>
        </div>

        {/* Content */}
<div
  ref={editorRef}
  contentEditable
  className="content-block"
  suppressContentEditableWarning
  onInput={(e) => setContent(e.currentTarget.innerHTML)}
  style={{
    minHeight: 300,
    border: "1px solid #ccc",
    padding: 10,
    borderRadius: 5,
    outline: "none",
  }}
/>

        {/* Tags */}
        <div className="form-group">
          <label>Tags</label>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {tags.map((t) => (
              <span key={t}>
                {t}
                <button type="button" onClick={() => setTags(tags.filter(tag => tag !== t))}>x</button>
              </span>
            ))}
          </div>

          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            placeholder="Add tag"
          />
          <button type="button" onClick={handleAddTag}>Add</button>
        </div>

        <button type="submit">Update Blog</button>
      </form>
    </div>
  );
}