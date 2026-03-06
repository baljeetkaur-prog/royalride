import mongoose, { Schema, Document, models, model } from "mongoose";

export interface ICarCategory extends Document {
  name: string;
}

const CarCategorySchema: Schema = new Schema<ICarCategory>({
  name: { type: String, required: true, unique: true },
});

const CarCategory = models.CarCategory || model<ICarCategory>("CarCategory", CarCategorySchema);
export default CarCategory;