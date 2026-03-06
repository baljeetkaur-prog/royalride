import { NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import Seo from "@/models/Seo";

export async function POST(req: Request) {
  await connectToMongo();

  const body = await req.json();

  await Seo.findOneAndUpdate(
    { page: body.page },
    body,
    { upsert: true }
  );

  return NextResponse.json({ success: true });
}