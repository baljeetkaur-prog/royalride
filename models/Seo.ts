import mongoose, { Schema, models, model } from "mongoose";

interface ISeo {
  page: string;
  title: string;
  description: string;
  keywords: string;
  index: boolean;
  follow: boolean;
}

const SeoSchema = new Schema<ISeo>({
  page: { type: String, required: true, unique: true },
  title: String,
  description: String,
  keywords: String,
  index: { type: Boolean, default: true },
  follow: { type: Boolean, default: true },
});

const Seo = models.Seo || model<ISeo>("Seo", SeoSchema);
export default Seo;