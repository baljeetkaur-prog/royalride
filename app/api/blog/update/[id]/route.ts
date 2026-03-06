import { NextResponse } from "next/server";
import { Types } from "mongoose";
import connectToMongo from "@/lib/mongodb";
import Blog from "@/models/Blog";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connectToMongo();

  // ✅ unwrap params
  const { id } = await context.params;

  if (!Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid ID" },
      { status: 400 }
    );
  }

  const body = await req.json();

  const updatedBlog = await Blog.findByIdAndUpdate(id, body, {
    new: true,
  });

  if (!updatedBlog) {
    return NextResponse.json(
      { success: false, message: "Blog not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    blog: updatedBlog,
  });
}