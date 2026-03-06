import mongoose from "mongoose";

const RideBookingSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    car: String,
    pickup: String,
    drop: String,
    transferType: String,
    date: String,
    time: String,
    passengers: String,
    luggage: String,
    totalDistance: String,
    totalTime: String,
  },
  { timestamps: true }
);

export default mongoose.models.RideBooking ||
  mongoose.model("RideBooking", RideBookingSchema);