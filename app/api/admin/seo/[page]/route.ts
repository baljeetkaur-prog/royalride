import { NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import Seo from "@/models/Seo";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ page: string }> } // keep as Promise
) {
  await connectToMongo();

  // ✅ unwrap the promise before using it
  const { page } = await params;

  const seo = await Seo.findOne({ page });

  if (!seo) {
    return NextResponse.json({
      success: false,
      seo: { title: "", description: "", keywords: "", index: true, follow: true },
    });
  }

  return NextResponse.json({ success: true, seo });
}