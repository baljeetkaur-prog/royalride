import { NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import Cars from "@/models/Cars";

export async function GET() {
  try {
    await connectToMongo();
    const cars = await Cars.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, cars });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}