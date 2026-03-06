import { NextRequest, NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import Cars from "@/models/Cars";

export async function PUT(
  req: NextRequest,                          // ✅ Must be NextRequest
  context: { params: Promise<{ slug: string }> } // ✅ params is a Promise
) {
  const { slug } = await context.params;     // ✅ await the promise

  await connectToMongo();

  const body = await req.json();

  const updated = await Cars.findOneAndUpdate({ slug }, body, { new: true });

  if (!updated) {
    return NextResponse.json({ success: false }, { status: 404 });
  }

  return NextResponse.json({ success: true, car: updated });
}