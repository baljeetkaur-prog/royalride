import { NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import CarCategory from "@/models/CarCategory";

export async function GET() {
  try {
    await connectToMongo();

    const categories = await CarCategory.find().sort({ name: 1 });

    return NextResponse.json({
      success: true,
      categories,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}