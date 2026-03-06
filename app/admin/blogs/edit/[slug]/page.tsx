import connectToMongo from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { notFound } from "next/navigation";
import EditBlogPage from "./EditBlogPage";

export default async function EditBlog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // ✅ unwrap params
  const { slug } = await params;

  await connectToMongo();

  const blog = await Blog.findOne({ slug });

  if (!blog) return notFound();

  return <EditBlogPage blog={JSON.parse(JSON.stringify(blog))} />;
}