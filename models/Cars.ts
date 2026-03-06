import mongoose, { Schema, model, models, InferSchemaType } from "mongoose";

// --------------------
// Schema Definition
// --------------------
const CarsSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    model: { type: String, required: true }, // <-- renamed from `model` to `carModel`
    seats: { type: Number, required: true },
    luggageCapacity: { type: Number, required: true },
    features: [String],
    description: { type: String },
    images: {
      type: [String],
      validate: [(arr: string[]) => arr.length <= 3, "Max 3 images allowed"],
    },
    thumbnail: { type: String, default: "" },
    cloudinary_ids: [String],
    category: { type: String, default: "uncategorized" },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    metaKeywords: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// --------------------
// TypeScript Type
// --------------------
// Infer type directly from schema
export type ICarDocument = InferSchemaType<typeof CarsSchema>;

// --------------------
// Model Export
// --------------------
const Cars = models.Cars || model<ICarDocument>("Cars", CarsSchema);

export default Cars;