import { NextRequest, NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import CarCategory from "@/models/CarCategory";

export async function GET() {
  try {
    await connectToMongo();
    const categories = await CarCategory.find().sort({ name: 1 }); // sorted alphabetically
    return NextResponse.json({ success: true, categories });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectToMongo();
    const data = await req.json();

    if (!data.name) {
      return NextResponse.json({ success: false, error: "Category name is required." }, { status: 400 });
    }

    const existing = await CarCategory.findOne({ name: data.name });
    if (existing) {
      return NextResponse.json({ success: false, error: "Category already exists." }, { status: 400 });
    }

    const newCategory = await CarCategory.create({ name: data.name });

    return NextResponse.json({ success: true, category: newCategory });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}