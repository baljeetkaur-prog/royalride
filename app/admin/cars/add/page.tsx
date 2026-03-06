"use client";

import { useState, useEffect } from "react";
import "./CarAdd.css";

export default function AddCarPage() {
  const [category, setCategory] = useState("uncategorized");
  const [categories, setCategories] = useState<string[]>(["uncategorized"]);
  const [newCategory, setNewCategory] = useState("");

  const [name, setName] = useState("");
  const [modelName, setModelName] = useState("");
const [seats, setSeats] = useState<number>(4);
const [luggageCapacity, setLuggageCapacity] = useState<number>(2);
  const [features, setFeatures] = useState<string[]>([""]);
  const [description, setDescription] = useState("");

  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
const [thumbnailPreview, setThumbnailPreview] = useState("");
  const [slug, setSlug] = useState("");
const [isSlugEdited, setIsSlugEdited] = useState(false);
const [metaTitle, setMetaTitle] = useState("");
const [metaDescription, setMetaDescription] = useState("");
const [metaKeywords, setMetaKeywords] = useState("");
const generateSlug = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

// Update name and slug together
const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const newName = e.target.value;
  setName(newName);
  if (!isSlugEdited) setSlug(generateSlug(newName));
};
// Handle thumbnail file selection
const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  if (!e.target.files?.[0]) return;
  const file = e.target.files[0];
  setThumbnailFile(file);
  setThumbnailPreview(URL.createObjectURL(file));
};

const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setSlug(e.target.value);
  setIsSlugEdited(true);
};

  // ---------------- CATEGORY ----------------
  const handleAddCategory = async () => {
    if (!newCategory) return;
    const catLower = newCategory.toLowerCase();
    if (!categories.includes(catLower)) {
      const updatedCategories = [...categories, catLower];
      setCategories(updatedCategories);
      setCategory(catLower);

      try {
        const res = await fetch("/api/cars/category", {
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
        const res = await fetch("/api/cars/category");
        const data = await res.json();
        if (data.success) {
          setCategories(data.categories.map((c: any) => c.name));
        }
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchCategories();
  }, []);

  // ---------------- FEATURES ----------------
  const handleFeatureChange = (index: number, value: string) => {
    const updated = [...features];
    updated[index] = value;
    setFeatures(updated);
  };

  const addFeatureField = () => {
    setFeatures([...features, ""]);
  };

  // ---------------- IMAGES ----------------
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const filesArray = Array.from(e.target.files).slice(0, 3);
    setImageFiles(filesArray);
    setImagePreviews(filesArray.map(f => URL.createObjectURL(f)));
  };

  // ---------------- RICH TEXT ----------------
  const applyFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value);
  };

const applyLink = () => {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed) return;

  // Check if selection is already inside a link
  const anchor = selection.anchorNode?.parentElement?.closest("a");

  if (anchor) {
    // Remove the link but keep the text
    const text = anchor.textContent || "";
    const range = document.createRange();
    range.selectNode(anchor);
    range.deleteContents();
    range.insertNode(document.createTextNode(text));
  } else {
    const url = prompt("Enter URL");
    if (url) document.execCommand("createLink", false, url);
  }
};
  const formatBlockSafe = (block: string) => {
    const selection = window.getSelection();
    if (!selection || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    const parentLi = selection.anchorNode?.parentElement?.closest("li");
    const parentList = selection.anchorNode?.parentElement?.closest("ul, ol");

    if (parentLi && parentList) {
      const afterList = document.createElement("p");
      afterList.innerHTML = "<br>";
      parentList.parentNode?.insertBefore(afterList, parentList.nextSibling);

      const newRange = document.createRange();
      newRange.setStart(afterList, 0);
      newRange.collapse(true);
      selection.removeAllRanges();
      selection.addRange(newRange);
    }

    document.execCommand("formatBlock", false, block);
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

   const imagesBase64 = await Promise.all(
  imageFiles.map(
    f =>
      new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string).split(",")[1]);
        reader.onerror = (err) => reject(err);
        reader.readAsDataURL(f);
      })
  )
);

// Convert thumbnail to base64
let thumbnailBase64: string | undefined = undefined;
if (thumbnailFile) {
  thumbnailBase64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string); // ✅ keep full Data URL
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(thumbnailFile);
  });
}

const carData = {
  category,
  name,
  slug,
  model: modelName,
  seats,
  luggageCapacity,
  features: features.filter(f => f.trim() !== ""),
  description,
  images: imagesBase64,      // already Base64
  thumbnail: thumbnailBase64, // ✅ full Data URL now
  metaTitle,
  metaDescription,
  metaKeywords,
};
    const res = await fetch("/api/cars/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(carData),
    });

    const result = await res.json();
    if (result.success) {
      alert("Car added successfully!");
      setCategory("uncategorized");
      setName("");
      setModelName("");
      setSeats(4);
      setLuggageCapacity(2);
      setFeatures([""]);
      setDescription("");
      setImageFiles([]);
      setImagePreviews([]);
    } else {
      alert("Error: " + result.error);
    }
  };

  return (
    <div className="add-car-page">
      <h2>Add New Car</h2>
      <form onSubmit={handleSubmit} className="car-form">
        {/* CATEGORY */}
        <div className="form-group">
          <label>Category</label>
          <div className="category-container">
            <select value={category} onChange={e => setCategory(e.target.value)}>
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Add new category"
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
            />
            <button type="button" onClick={handleAddCategory}>Add</button>
          </div>
        </div>

        {/* CAR NAME */}
     <div className="form-group">
  <label>Car Name</label>
  <input value={name} onChange={handleNameChange} required />
</div>

{/* SLUG */}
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

        {/* MODEL */}
        <div className="form-group">
          <label>Model</label>
          <input value={modelName} onChange={e => setModelName(e.target.value)} required />
        </div>

        {/* SEATS */}
     <div className="form-group">
  <label>Seats</label>
 <input
  type="number"
  value={seats}
  onChange={e => setSeats(Number(e.target.value))}
  placeholder="Seats"
  required
/>
</div>

        {/* LUGGAGE */}
    <div className="form-group">
  <label>Luggage Capacity</label>
  <input
  type="number"
  value={luggageCapacity}
  onChange={e => setLuggageCapacity(Number(e.target.value))}
  placeholder="Luggage Capacity"
  required
/>
</div>

        {/* FEATURES */}
        <div className="form-group">
          <label>Features</label>
          {features.map((f, idx) => (
            <div key={idx} className="feature-field">
              <input
                value={f}
                onChange={e => handleFeatureChange(idx, e.target.value)}
                placeholder={`Feature ${idx + 1}`}
              />
              {idx === features.length - 1 && (
                <button type="button" className="add-feature-btn" onClick={addFeatureField}>+</button>
              )}
            </div>
          ))}
        </div>

        {/* IMAGES */}
        <div className="form-group">
          <label>Images (max 3)</label>
          <input type="file" accept="image/*" multiple onChange={handleImageChange} />
          <div className="car-preview-image">
            {imagePreviews.map((img, idx) => (
              <img key={idx} src={img} width={120} height={80} />
            ))}
          </div>
        </div>
        <div className="form-group">
  <label>Homepage Thumbnail (for Taxi Section)</label>
  <input type="file" accept="image/png" onChange={handleThumbnailChange} />
  {thumbnailPreview && <img src={thumbnailPreview} width={120} height={80} style={{ marginTop: 10 }} />}
</div>

        {/* DESCRIPTION */}
        <div className="form-group">
          <label>Description</label>
          {/* Toolbar */}
          <div className="editor-toolbar">
            <select onChange={(e) => { formatBlockSafe(e.target.value); e.target.value = ""; }} defaultValue="">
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
            onInput={(e) => setDescription(e.currentTarget.innerHTML)}
            style={{
              minHeight: 250,
              border: "1px solid #ccc",
              padding: 10,
              borderRadius: 5,
              outline: "none",
            }}
          />
        </div>

        <button type="submit">Add Car</button>
      </form>
    </div>
  );
}