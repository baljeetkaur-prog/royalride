import { NextRequest, NextResponse } from "next/server";
import Blog from "@/models/Blog";
import connectToMongo from "@/lib/mongodb";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> } // ✅ awaitable params
) {
  const { slug } = await context.params; // ✅ await params

  await connectToMongo();

  try {
    const blog = await Blog.findOne({ slug });

    if (!blog) {
      return NextResponse.json({ success: false }, { status: 404 });
    }

    return NextResponse.json({ success: true, blog });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}