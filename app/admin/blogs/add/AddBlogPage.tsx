"use client";

import { useState, useEffect } from "react";
import "./AddBlogPage.css";

export default function AddBlogPage() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [isSlugEdited, setIsSlugEdited] = useState(false);
 const [category, setCategory] = useState("uncategorized");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>(["uncategorized"]);
  const [newCategory, setNewCategory] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
const [metaDescription, setMetaDescription] = useState("");
const [metaKeywords, setMetaKeywords] = useState("");
  const [content, setContent] = useState<string>(""); // Single big content
  const [isPublishing, setIsPublishing] = useState(false);
  const formatBlockSafe = (block: string) => {
  const selection = window.getSelection();
  if (!selection || !selection.rangeCount) return;

  const range = selection.getRangeAt(0);
  const parentLi = selection.anchorNode?.parentElement?.closest("li");
  const parentList = selection.anchorNode?.parentElement?.closest("ul, ol");

  if (parentLi && parentList) {
    // Move cursor **after** the list
    const afterList = document.createElement("p");
    afterList.innerHTML = "<br>"; // empty paragraph
    parentList.parentNode?.insertBefore(afterList, parentList.nextSibling);

    // Move selection to new paragraph
    const newRange = document.createRange();
    newRange.setStart(afterList, 0);
    newRange.collapse(true);
    selection.removeAllRanges();
    selection.addRange(newRange);
  }

  // Now apply formatBlock safely
  document.execCommand("formatBlock", false, block);
};



  const saveCategories = (cats: string[]) => {
    localStorage.setItem("categories", JSON.stringify(cats));
  };

  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      setTags([...tags, tagInput]);
      setTagInput("");
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    setImageFile(e.target.files[0]);
  };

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

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSlug(e.target.value);
    setIsSlugEdited(true);
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (isPublishing) return; // Prevent multiple clicks

  setIsPublishing(true); // Start publishing

  const inputTags = tagInput
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t);
  const finalTags = [...tags, ...inputTags];

  let imageFileBase64: string | null = null;
  if (imageFile) {
    const reader = new FileReader();
    imageFileBase64 = await new Promise((resolve, reject) => {
      reader.onload = () => resolve((reader.result as string).split(",")[1]);
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(imageFile);
    });
  }

  const blogData = {
    title,
    slug,
    category,
    contentBlocks: [{ type: "p", html: content }],
    tags: finalTags,
    imageFile: imageFileBase64,
    metaTitle,
    metaDescription,
    metaKeywords,
  };

  try {
    const resBlog = await fetch("/api/blog/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blogData),
    });

    const resultBlog = await resBlog.json();

    if (resultBlog.success) {
      alert("Blog added successfully!");
      setTitle("");
      setSlug("");
      setCategory("uncategorized");
      setContent("");
      setTags([]);
      setTagInput("");
      setImageFile(null);
      setImage(null);
      setIsSlugEdited(false);
    } else {
      alert("Error: " + resultBlog.error);
    }
  } catch (err) {
    console.error(err);
    alert("Error publishing blog");
  } finally {
    setIsPublishing(false); // Reset button after publishing
  }
};

  // ------------------------
  const applyFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value);
  };

  const applyLink = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;

    const anchor = selection.anchorNode?.parentElement?.closest("a");

    if (anchor) {
      // Remove link
      const text = anchor.textContent || "";
      const range = document.createRange();
      range.selectNode(anchor);
      range.deleteContents();
      range.insertNode(document.createTextNode(text));
    } else {
      const url = prompt("Enter URL");
      if (url) {
        document.execCommand("createLink", false, url);
      }
    }
  };
const handleAddCategory = async () => {
  if (!newCategory) return;
  const catLower = newCategory.toLowerCase();

  if (!categories.includes(catLower)) {
    const updatedCategories = [...categories, catLower];
    setCategories(updatedCategories); // Update local state immediately
    setCategory(catLower);

    saveCategories(updatedCategories); // 🔹 Save to localStorage so refresh doesn't overwrite

    // Save to database
    try {
      const res = await fetch("/api/category", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: catLower }),
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.error || "Failed to save category");
    } catch (err) {
      console.error(err);
      alert("Error saving category to DB");
    }
  } else {
    setCategory(catLower);
  }

  setNewCategory("");
};
useEffect(() => {
  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/category");
      const data = await res.json();
      if (data.success) {
        const catNames = data.categories.map((c: any) => c.name); // get names only
        setCategories(catNames);
      }
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  };

  fetchCategories();
}, []);

  return (
    <div className="add-blog-page">
      <h2>Add New Blog</h2>
      <form onSubmit={handleSubmit} className="blog-form">
        {/* Title */}
        <div className="form-group">
          <label>Blog Title</label>
          <input
            value={title}
            onChange={handleTitleChange}
            placeholder="Enter blog title"
            required
          />
        </div>

        {/* Slug */}
        <div className="form-group">
          <label>Slug</label>
          <input
            value={slug}
            onChange={handleSlugChange}
            placeholder="Slug will be generated automatically"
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
    placeholder="SEO title for this blog (optional)"
  />
</div>

{/* Meta Description */}
<div className="form-group">
  <label>Meta Description</label>
  <textarea
    value={metaDescription}
    onChange={(e) => setMetaDescription(e.target.value)}
    placeholder="SEO description for this blog (optional)"
    rows={3}
  />
</div>

{/* Meta Keywords */}
<div className="form-group">
  <label>Meta Keywords</label>
  <input
    type="text"
    value={metaKeywords}
    onChange={(e) => setMetaKeywords(e.target.value)}
    placeholder="Comma-separated SEO keywords (optional)"
  />
</div>

        {/* Category */}
        <div className="form-group">
          <label>Category</label>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
         <select value={category} onChange={(e) => setCategory(e.target.value)}>
  {categories.map((cat) => (
    <option key={cat} value={cat}>{cat}</option>
  ))}
</select>
            <input
              type="text"
              placeholder="Add new category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
   <button type="button" onClick={handleAddCategory}>Add</button>
          </div>
        </div>

        {/* Image */}
        <div className="form-group">
          <label>Blog Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {imageFile && !image && (
            <div className="preview-image">
              <img src={URL.createObjectURL(imageFile)} alt="Preview" width={200} height={150} />
            </div>
          )}
          {image && (
            <div className="preview-image">
              <img src={image} alt="Uploaded" width={200} height={150} />
            </div>
          )}
        </div>

        {/* Content Editor */}
        <div className="form-group">
          <label>Content</label>
      <div style={{ marginBottom: 5 }}>
  <select
    onChange={(e) => {
      const value = e.target.value;
      if (value) {
        formatBlockSafe(value);
      }
      e.target.value = ""; // Reset dropdown
    }}
    defaultValue=""
  >
    <option value="" disabled>Block</option>
    <option value="p">Paragraph</option>
    <option value="h1">H1</option>
    <option value="h2">H2</option>
    <option value="h3">H3</option>
    <option value="h4">H4</option>
    <option value="h5">H5</option>
    <option value="h6">H6</option>
  </select>

  <button type="button" onClick={() => applyFormat("bold")}>B</button>
  <button type="button" onClick={() => applyFormat("italic")}>I</button>
  <button type="button" onClick={() => applyFormat("underline")}>U</button>
  <button type="button" onClick={applyLink}>🔗</button>
  <button type="button" onClick={() => applyFormat("insertUnorderedList")}>• List</button>
  <button type="button" onClick={() => applyFormat("insertOrderedList")}>1. List</button>
</div>
 <div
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
        </div>

        {/* Tags */}
        <div className="form-group">
          <label>Tags</label>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 5 }}>
            {tags.map((t) => (
              <span key={t} style={{ background: "#eee", padding: "5px 10px", borderRadius: 20 }}>
                {t} <button type="button" onClick={() => setTags(tags.filter(tag => tag !== t))}>x</button>
              </span>
            ))}
          </div>
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            placeholder="Add tag"
          />
          <button type="button" onClick={handleAddTag} style={{ marginLeft: 5 }}>
            Add Tag
          </button>
        </div>

        {/* Submit */}
       <button type="submit" disabled={isPublishing}>
  {isPublishing ? "Publishing..." : "Publish Blog"}
</button>
      </form>
    </div>
  );
}