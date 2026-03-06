import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IBlog extends Document {
  title: string;
  slug: string;
  category: string;
  contentBlocks: { type: string; html: string }[];
  tags: string[];
  image?: string;
  cloudinary_id?: string;
  metaTitle?: string;        // 🔹 SEO title
  metaDescription?: string;  // 🔹 SEO description
  metaKeywords?: string;     // 🔹 SEO keywords
  createdAt: Date;
}

const BlogSchema: Schema = new Schema<IBlog>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, default: "uncategorized" },
  contentBlocks: [{ type: { type: String }, html: String }],
  tags: [String],
  image: String,
  cloudinary_id: String,
  metaTitle: { type: String },        // 🔹 optional meta title
  metaDescription: { type: String },  // 🔹 optional meta description
  metaKeywords: { type: String },     // 🔹 optional meta keywords
  createdAt: { type: Date, default: Date.now },
});

const Blog = models.Blog || model<IBlog>("Blog", BlogSchema);
export default Blog;