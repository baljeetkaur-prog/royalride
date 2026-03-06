import { MetadataRoute } from "next";
import connectToMongo from "@/lib/mongodb";
import Blog from "@/models/Blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connectToMongo();

  const blogs = await Blog.find().lean();

  const blogUrls = blogs.map((blog: any) => ({
    url: `https://www.royalride.at/blog/${blog.slug}`,
    lastModified: new Date(blog.updatedAt || blog.createdAt),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: "https://www.royalride.at",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },

    {
      url: "https://www.royalride.at/blog",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },

    ...blogUrls,
  ];
}