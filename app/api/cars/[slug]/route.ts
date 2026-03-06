import { NextRequest, NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import Cars from "@/models/Cars";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> } // ✅ wrap in Promise
) {
  const { slug } = await context.params; // ✅ await params

  await connectToMongo();

  const car = await Cars.findOne({ slug });

  if (!car) {
    return NextResponse.json({ success: false, error: "Car not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, car });
}