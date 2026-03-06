import connectToMongo from "@/lib/mongodb";
import Cars from "@/models/Cars";
import { notFound } from "next/navigation";
import EditCarPage from "./EditCarPage";

export default async function EditCar(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  await connectToMongo();

  const car = await Cars.findOne({ slug }).lean();

  if (!car) return notFound();

  return <EditCarPage car={JSON.parse(JSON.stringify(car))} />;
}