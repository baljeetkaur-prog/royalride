import connectToMongo from "@/lib/mongodb";
import Cars from "@/models/Cars";
import { notFound } from "next/navigation";
import "./AdminCarDetail.css"; 

export default async function AdminCarDetail(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  await connectToMongo();

  const car = await Cars.findOne({ slug }).lean();

  if (!car) {
    console.log("Car not found for slug:", slug);
    return notFound();
  }

return (
  <div className="admin-car-detail">
    <h1 className="car-title">{car.name}</h1>

    {/* Meta Section */}
    <div className="car-meta">
      <div><span>Slug:</span> {car.slug}</div>
      <div><span>Model:</span> {car.model}</div>
      <div><span>Category:</span> {car.category}</div>
      <div><span>Seats:</span> {car.seats}</div>
      <div><span>Luggage:</span> {car.luggageCapacity}</div>
    </div>

    <hr />

    {/* Features */}
    {car.features?.length > 0 && (
      <div className="car-features">
        <h3>Features</h3>
        <ul>
          {car.features.map((feature: string, index: number) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>
    )}

    {/* Images */}
    {car.images?.length > 0 && (
      <div className="car-image-wrapper">
        {car.images.map((img: string, index: number) => (
          <img
            key={index}
            src={img}
            alt={`${car.name} image ${index + 1}`}
          />
        ))}
      </div>
    )}

    <hr />

    {/* Description */}
    {car.description && (
      <div
        className="car-content"
        dangerouslySetInnerHTML={{ __html: car.description }}
      />
    )}
  </div>
);
}