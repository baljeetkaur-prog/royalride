import { NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { Types } from "mongoose";
import cloudinary from "@/lib/cloudinary";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectToMongo();

    const { id } = await context.params;

    // Validate ObjectId
    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid ID" },
        { status: 400 }
      );
    }

    // 🔥 First find blog
    const blog = await Blog.findById(id);

    if (!blog) {
      return NextResponse.json(
        { success: false, error: "Blog not found" },
        { status: 404 }
      );
    }

    // 🔥 Delete image from Cloudinary (if exists)
    if (blog.cloudinary_id) {
      await cloudinary.uploader.destroy(blog.cloudinary_id);
    }

    // 🔥 Then delete blog from DB
    await Blog.findByIdAndDelete(id);

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json(
      { success: false, error: "Server Error" },
      { status: 500 }
    );
  }
}