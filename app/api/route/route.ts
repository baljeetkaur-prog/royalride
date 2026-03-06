// app/api/route/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { coordinates } = await req.json();

    if (!coordinates || coordinates.length !== 2) {
      return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
    }

    const res = await fetch("https://api.openrouteservice.org/v2/directions/driving-car", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: process.env.ORS_KEY!, // server-side only
      },
      body: JSON.stringify({
        coordinates,
        units: "km",              // distances in km
        geometry_format: "geojson" // returns geojson for easy Leaflet use
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("ORS API error:", text);
      return NextResponse.json({ error: "ORS API error" }, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);

  } catch (err) {
    console.error("Server error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}