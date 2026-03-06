"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import "../../add/CarAdd.css";
interface CarType {
  _id: string;
  name: string;
  slug: string;
  model: string;
  category: string;
  seats: string;
  luggageCapacity: string;
  features: string[];
  description: string;
  images: string[];
  thumbnail?: string;       // ✅ new
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
}
export default function EditCarPage({ car }: { car: CarType }) {
  const router = useRouter();
  const editorRef = useRef<HTMLDivElement>(null);

  // ---------------- STATE (Prefilled) ----------------
  const [category, setCategory] = useState(car.category);
  const [categories, setCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");

  const [name, setName] = useState(car.name);
  const [modelName, setModelName] = useState(car.model);
  const [seats, setSeats] = useState(car.seats);
  const [luggageCapacity, setLuggageCapacity] = useState(car.luggageCapacity);
  const [features, setFeatures] = useState<string[]>(car.features || [""]);
  const [description, setDescription] = useState(car.description || "");
  const [metaTitle, setMetaTitle] = useState(car.metaTitle || "");
const [metaDescription, setMetaDescription] = useState(car.metaDescription || "");
const [metaKeywords, setMetaKeywords] = useState(car.metaKeywords || "");

  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>(car.images || []);
const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
const [thumbnailPreview, setThumbnailPreview] = useState(car.thumbnail || "");

  const [slug, setSlug] = useState(car.slug);
  const [isSlugEdited, setIsSlugEdited] = useState(true);

  // ---------------- LOAD CATEGORIES ----------------
  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch("/api/cars/category");
      const data = await res.json();
      if (data.success) {
        setCategories(data.categories.map((c: any) => c.name));
      }
    };
    fetchCategories();
  }, []);

  // ---------------- SET EDITOR CONTENT ONCE ----------------
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = car.description || "";
    }
  }, [car]);

  // ---------------- SLUG ----------------
  const generateSlug = (text: string) =>
    text.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    setName(newName);
    if (!isSlugEdited) setSlug(generateSlug(newName));
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSlug(e.target.value);
    setIsSlugEdited(true);
  };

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

  // ---------------- EDITOR TOOLS ----------------
  const applyFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value);
  };

  const applyLink = () => {
    const url = prompt("Enter URL");
    if (url) document.execCommand("createLink", false, url);
  };

  const formatBlockSafe = (block: string) => {
    document.execCommand("formatBlock", false, block);
  };

  // ---------------- UPDATE ----------------
const handleUpdate = async (e: React.FormEvent) => {
  e.preventDefault();

  // ---------------- IMAGES ----------------
  let imagesBase64 = car.images;
  if (imageFiles.length > 0) {
    imagesBase64 = await Promise.all(
      imageFiles.map(
        (f) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(f);
          })
      )
    );
  }

  // ---------------- THUMBNAIL ----------------
  let thumbnailBase64: string | undefined = undefined;
  if (thumbnailFile) {
    thumbnailBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(thumbnailFile);
    });
  }

  // ---------------- PREPARE UPDATED CAR ----------------
  const updatedCar = {
    category,
    name,
    slug,
    model: modelName,
    seats,
    luggageCapacity,
    features: features.filter((f) => f.trim() !== ""),
    description,
    images: imagesBase64,
    thumbnail: thumbnailBase64 || car.thumbnail, // keep existing if no new file
    metaTitle,
    metaDescription,
    metaKeywords,
  };

  // ---------------- SEND TO API ----------------
  const res = await fetch(`/api/cars/update/${car.slug}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedCar),
  });

  const result = await res.json();

  if (result.success) {
    alert("Car updated successfully!");
    router.push("/admin/cars");
  } else {
    alert("Error updating car: " + result.error);
  }
};

  // ---------------- UI ----------------
  return (
    <div className="add-car-page">
      <h2>Edit Car</h2>
      <form onSubmit={handleUpdate} className="car-form">

        {/* Category */}
        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        {/* Meta Title */}
<div className="form-group">
  <label>Meta Title</label>
  <input
    value={metaTitle}
    onChange={e => setMetaTitle(e.target.value)}
    placeholder="SEO title for this car"
  />
</div>

{/* Meta Description */}
<div className="form-group">
  <label>Meta Description</label>
  <textarea
    value={metaDescription}
    onChange={e => setMetaDescription(e.target.value)}
    placeholder="SEO description for this car"
    rows={3}
  />
</div>

{/* Meta Keywords */}
<div className="form-group">
  <label>Meta Keywords (comma separated)</label>
  <input
    value={metaKeywords}
    onChange={e => setMetaKeywords(e.target.value)}
    placeholder="e.g. SUV, luxury, 7-seater"
  />
</div>

        {/* Name */}
        <div className="form-group">
          <label>Car Name</label>
          <input value={name} onChange={handleNameChange} required />
        </div>

        {/* Slug */}
        <div className="form-group">
          <label>Slug</label>
          <input value={slug} onChange={handleSlugChange} required />
        </div>

        {/* Model */}
        <div className="form-group">
          <label>Model</label>
          <input value={modelName} onChange={e => setModelName(e.target.value)} required />
        </div>

        {/* Seats */}
        <div className="form-group">
          <label>Seats</label>
          <input value={seats} onChange={e => setSeats(e.target.value)} required />
        </div>

        {/* Luggage */}
        <div className="form-group">
          <label>Luggage Capacity</label>
          <input value={luggageCapacity} onChange={e => setLuggageCapacity(e.target.value)} required />
        </div>

        {/* Features */}
        <div className="form-group">
          <label>Features</label>
          {features.map((f, idx) => (
            <div key={idx} className="feature-field">
              <input
                value={f}
                onChange={e => handleFeatureChange(idx, e.target.value)}
              />
              {idx === features.length - 1 && (
                <button type="button" onClick={addFeatureField}>+</button>
              )}
            </div>
          ))}
        </div>

        {/* Images */}
        <div className="form-group">
          <label>Images</label>
          <input type="file" multiple accept="image/*" onChange={handleImageChange} />
          <div className="car-preview-image">
            {imagePreviews.map((img, i) => (
              <img key={i} src={img} width={120} />
            ))}
          </div>
        </div>
<div className="form-group">
  <label>Thumbnail Image</label>
  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      if (!e.target.files) return;
      const file = e.target.files[0];
      setThumbnailFile(file);                     // ✅ store new file
      setThumbnailPreview(URL.createObjectURL(file)); // ✅ show preview
    }}
  />
  {thumbnailPreview && <img src={thumbnailPreview} width={120} />}
</div>

        {/* Description Editor (Same as Add) */}
        <div className="form-group">
          <label>Description</label>

          <div className="editor-toolbar">
            <select
              onChange={(e) => {
                formatBlockSafe(e.target.value);
                e.target.value = "";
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
            <button type="button" onClick={() => applyFormat("insertUnorderedList")}>•</button>
            <button type="button" onClick={() => applyFormat("insertOrderedList")}>1.</button>
          </div>

          <div
            ref={editorRef}
            contentEditable
            className="content-block"
            suppressContentEditableWarning
            onInput={(e) => setDescription(e.currentTarget.innerHTML)}
          />
        </div>

        <button type="submit">Update Car</button>
      </form>
    </div>
  );
}