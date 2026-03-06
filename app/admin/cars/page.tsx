"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./AdminCars.css"; 

interface CarType {
  _id: string;
  slug: string;   // 🔥 add this
  name: string;
  model: string;
  category: string;
  createdAt: string;
}

export default function AdminCars() {
  const [cars, setCars] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const res = await fetch("/api/cars/get");
      const data = await res.json();
      if (data.success) setCars(data.cars);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

const handleDelete = async (slug: string) => {
  if (!confirm("Are you sure you want to delete this car?")) return;

  try {
    const res = await fetch(`/api/cars/delete/${slug}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) setCars(prev => prev.filter(c => c.slug !== slug));
    else alert(data.error || "Delete failed");
  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
};

  if (loading) return <p>Loading cars...</p>;
  if (!cars.length) return <p>No cars found.</p>;

  return (
  <div className="admin-cars-page">
    <h2>Admin - Cars</h2>

    <div className="car-grid">
      {cars.map((car) => (
        <div key={car._id} className="car-card">
          <h3>{car.name}</h3>
          <p><strong>Model:</strong> {car.model}</p>
          <p><strong>Category:</strong> {car.category}</p>
          <p>
            <strong>Date:</strong>{" "}
            {new Date(car.createdAt).toLocaleDateString()}
          </p>

          <div className="car-actions">
            <Link href={`/admin/cars/${car.slug}`}>
              <button>View</button>
            </Link>

            <Link href={`/admin/cars/edit/${car.slug}`}>
              <button>Edit</button>
            </Link>

            <button
              onClick={() => handleDelete(car.slug)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
}