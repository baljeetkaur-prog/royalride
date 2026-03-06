"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type MapBoxProps = {
  pickupLocation: [number, number] | null;
  dropoffLocation: [number, number] | null;
  routeCoordinates: [number, number][];
};

// Helper component to auto-fit map bounds
function FitBounds({ pickupLocation, dropoffLocation }: { pickupLocation: [number, number] | null; dropoffLocation: [number, number] | null }) {
  const map = useMap();

  useEffect(() => {
    const points: [number, number][] = [];
    if (pickupLocation) points.push(pickupLocation);
    if (dropoffLocation) points.push(dropoffLocation);

    if (points.length > 0) {
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [pickupLocation, dropoffLocation, map]);

  return null;
}

export default function MapBox({ pickupLocation, dropoffLocation, routeCoordinates }: MapBoxProps) {
  // Default center (Austria)
  const center: [number, number] = pickupLocation || dropoffLocation || [47.5162, 14.5501];

  // Fix default Leaflet icon paths in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  });

  return (
    <MapContainer center={center} zoom={8} style={{ height: "400px", width: "100%" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {pickupLocation && <Marker position={pickupLocation} />}
      {dropoffLocation && <Marker position={dropoffLocation} />}

      {routeCoordinates.length > 0 && <Polyline positions={routeCoordinates} color="blue" />}

      <FitBounds pickupLocation={pickupLocation} dropoffLocation={dropoffLocation} />
    </MapContainer>
  );
}