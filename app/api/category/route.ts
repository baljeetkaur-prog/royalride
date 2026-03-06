// app/api/category/route.ts
import { NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import Category from "@/models/Category";

export async function GET() {
  try {
    await connectToMongo();
    let categories = await Category.find().sort({ name: 1 });

    // Ensure 'uncategorized' exists
    const hasUncategorized = categories.some(cat => cat.name === "uncategorized");
    if (!hasUncategorized) {
      await Category.create({ name: "uncategorized" });
      categories = await Category.find().sort({ name: 1 }); // refetch after adding
    }

    return NextResponse.json({ success: true, categories });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectToMongo();
    const { name } = await req.json();
    if (!name) throw new Error("Category name is required");

    // Create only if not exists
    const existing = await Category.findOne({ name });
    if (!existing) {
      const newCategory = new Category({ name });
      await newCategory.save();
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}