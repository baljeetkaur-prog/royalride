import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q");
  if (!query) return NextResponse.json([], { status: 400 });

  try {
    const res = await fetch(
      `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=5&lang=en&bbox=9.530,46.372,17.160,49.020`
    );

    if (!res.ok) {
      const text = await res.text();
      console.error("Photon error:", text);
      return NextResponse.json({ error: "Photon API error", text }, { status: 500 });
    }

    const data = await res.json();

    const formatted = data.features.map((f: any) => ({
      name:
        f.properties.name +
        (f.properties.city ? ", " + f.properties.city : "") +
        (f.properties.state ? ", " + f.properties.state : ""),
      lat: f.geometry.coordinates[1],
      lon: f.geometry.coordinates[0],
    }));

    return NextResponse.json(formatted);
  } catch (err) {
    console.error("Server error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}