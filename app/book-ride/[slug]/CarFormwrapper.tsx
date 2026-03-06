// app/book-ride/[slug]/CarFormWrapper.tsx
"use client";

import RideDetailForm from "../RideDetailForm";

export default function CarFormwrapper({ carId }: { carId: string }) {
  return <RideDetailForm carId={carId} />;
}