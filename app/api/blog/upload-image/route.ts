// app/api/blog/upload-image/route.ts
import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as any; // get uploaded file

    if (!file) return NextResponse.json({ success: false, error: "No file uploaded" });

    // Convert file to Buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload_stream({ folder: "royalride" }, (error, result) => {
      if (error) throw error;
      return result;
    });

    // Upload via stream
    const streamUpload = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: "royalride" }, (error, result) => {
          if (error) reject(error);
          else resolve(result);
        });
        stream.end(buffer);
      });

    const uploadResult: any = await streamUpload();

    return NextResponse.json({
  success: true,
  url: uploadResult.secure_url,
  cloudinary_id: uploadResult.public_id, // 👈 ADD THIS
});
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}