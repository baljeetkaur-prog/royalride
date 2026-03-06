// lib/cloudinary.ts
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: "dplokks95",          // your cloud name
  api_key: "224975485637125",       // your api key
  api_secret: "UkAMJR1RSOtOzAiSsOuDbwPleAo", // your secret
  secure: true,
});

export default cloudinary;