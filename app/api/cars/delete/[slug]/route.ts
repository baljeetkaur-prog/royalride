import { NextRequest, NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import Cars from "@/models/Cars";
import cloudinary from "@/lib/cloudinary";

export async function DELETE(
  request: NextRequest,                    // ✅ Must be NextRequest
  context: { params: Promise<{ slug: string }> } // ✅ keep as Promise
) {
  try {
    await connectToMongo();

    const { slug } = await context.params; // ✅ await params

    const car = await Cars.findOne({ slug });

    if (!car) {
      return NextResponse.json({ success: false, error: "Car not found" }, { status: 404 });
    }

    if (car.cloudinary_ids?.length) {
      await Promise.all(car.cloudinary_ids.map((id: string) => cloudinary.uploader.destroy(id)));
    }

    await Cars.deleteOne({ slug });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}