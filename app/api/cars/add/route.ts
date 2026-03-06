import { NextRequest, NextResponse } from "next/server";
import connectToMongo from "@/lib/mongodb";
import Cars from "@/models/Cars";
import CarCategory from "@/models/CarCategory";
import cloudinary from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  try {
    await connectToMongo();
    const data = await req.json();
    const { name, slug, model, seats, luggageCapacity, features, description, images, category, thumbnail } = data;

    // Validate required fields
    if (!name || !slug || !model || !seats || !luggageCapacity) {
      return NextResponse.json(
        { success: false, error: "Name, slug, model, seats, and luggage capacity are required." },
        { status: 400 }
      );
    }

    // Add category if it doesn't exist
if (category && category.trim() !== "") {
  const existingCat = await CarCategory.findOne({ name: category.trim() });
  if (!existingCat) {
    await CarCategory.create({ name: category.trim() });
  }
}

    // ---------------- Upload images ----------------
    const imageUrls: string[] = [];
    const cloudinaryIds: string[] = [];
    if (images && images.length) {
      for (const base64 of images) {
        const buffer = Buffer.from(base64, "base64");
        const uploadResult: any = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream({ folder: "cars" }, (err, res) => {
            if (err) reject(err);
            else resolve(res);
          });
          stream.end(buffer);
        });
        imageUrls.push(uploadResult.secure_url);
        cloudinaryIds.push(uploadResult.public_id);
      }
    }

    // ---------------- Upload thumbnail ----------------
    let thumbnailUrl = "";
    if (thumbnail && thumbnail.startsWith("data:image")) {
      const buffer = Buffer.from(thumbnail.split(",")[1], "base64");
      const uploadResult: any = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: "cars/thumbnails" }, (err, res) => {
          if (err) reject(err);
          else resolve(res);
        });
        stream.end(buffer);
      });
      thumbnailUrl = uploadResult.secure_url;
    }

    // ---------------- Create car ----------------
    const newCar = await Cars.create({
      name,
      slug,
      model,
      seats,
      luggageCapacity,
      features: features || [],
      description: description || "",
      images: imageUrls,
      cloudinary_ids: cloudinaryIds,
    category: category || "",
      thumbnail: thumbnailUrl,                // ✅ save thumbnail
      metaTitle: data.metaTitle || "",
      metaDescription: data.metaDescription || "",
      metaKeywords: data.metaKeywords || "",
    });

    return NextResponse.json({ success: true, car: newCar });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}