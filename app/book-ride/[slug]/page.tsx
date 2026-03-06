import connectToMongo from "@/lib/mongodb";
import Cars from "@/models/Cars";
import { notFound } from "next/navigation";
import CarDetailClient from "./CarDetailClient"; // interactive client component
import "../BookRideDetail.css";

interface CarType {
  _id: string;
  name: string;
  slug: string;
  model: string;
  seats: number;
  luggageCapacity: number;
  images?: string[];
  features?: string[];
  description?: string;
  category?: string;
  createdAt?: string;
}

interface Props {
  params: Promise<{ slug: string }>;
}

// Utility: convert any MongoDB document to a plain JS object
function convertToPlainObject(doc: any) {
  return JSON.parse(JSON.stringify(doc));
}

export default async function CarDetailPage({ params }: Props) {
  const { slug } = await params;

  if (!slug) return notFound();

  await connectToMongo();

  const carData = await Cars.findOne({ slug }).lean();
  if (!carData) return notFound();

  const car: CarType = convertToPlainObject(carData);
  car._id = car._id.toString();
  car.createdAt = car.createdAt?.toString() || "";

  // ✅ Fetch other cars
  const otherCarsData = await Cars.find({ slug: { $ne: slug } })
    .limit(6) // show only 6
    .lean();

  const otherCars = otherCarsData.map((c: any) => ({
    ...convertToPlainObject(c),
    _id: c._id.toString(),
  }));

  return <CarDetailClient car={car} otherCars={otherCars} />;
}