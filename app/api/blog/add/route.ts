// ✅ Import Next.js helpers
import { NextRequest, NextResponse } from "next/server";

// ✅ Import MongoDB connection helper
import connectToMongo from "@/lib/mongodb";

// ✅ Import your models
import Blog from "@/models/Blog";
import Category from "@/models/Category";

// ✅ Import Cloudinary if using it
import cloudinary from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  try {
    // Connect to MongoDB
    await connectToMongo();

    // Parse request body
    const data = await req.json();

    // Ensure category exists
    if (data.category) {
      const existingCat = await Category.findOne({ name: data.category });
      if (!existingCat) {
        await Category.create({ name: data.category });
      }
    }

    // Handle image upload if provided
    let imageUrl: string | null = null;
    let cloudinaryId: string | null = null;

    if (data.imageFile) {
      const buffer = Buffer.from(data.imageFile, "base64");

      const uploadResult: any = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "royalride" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(buffer);
      });

      imageUrl = uploadResult.secure_url;
      cloudinaryId = uploadResult.public_id;
    }

    // Create new blog with SEO/meta fields
    const newBlog = await Blog.create({
      title: data.title,
      slug: data.slug,
      category: data.category,
      contentBlocks: data.contentBlocks,
      tags: data.tags,
      image: imageUrl,
      cloudinary_id: cloudinaryId,
      metaTitle: data.metaTitle,           // 🔹 Save SEO title
      metaDescription: data.metaDescription, // 🔹 Save SEO description
      metaKeywords: data.metaKeywords,     // 🔹 Save SEO keywords
    });

    // Return success
    return NextResponse.json({ success: true, blog: newBlog }, { status: 201 });

  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}