import { getServerSession } from "next-auth";
import { redirect, notFound } from "next/navigation";
import { authOptions } from "@/app/api/auth/authOptions";
import connectToMongo from "@/lib/mongodb";
import Blog from "@/models/Blog";
import "./AdminBlogDetail.css";

export const dynamic = "force-dynamic";

export default async function AdminBlogDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // 🔐 Protect this page
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login"); // change if your login path is different
  }

  const { slug } = await params;

  await connectToMongo();
  const blog = await Blog.findOne({ slug });

  if (!blog) return notFound();

  return (
    <div className="admin-blog-detail">
      <h1 className="blog-title">{blog.title}</h1>

      <div className="blog-meta">
        <p>
          <span>Category:</span> {blog.category}
        </p>
        <p>
          <span>Date:</span>{" "}
          {new Date(blog.createdAt).toLocaleDateString()}
        </p>
      </div>

      {blog.image && (
        <div className="blog-image-wrapper">
          <img src={blog.image} alt={blog.title} />
        </div>
      )}

      <hr />

      <div className="blog-content">
        {blog.contentBlocks?.map((block: any, index: number) => (
          <div
            key={index}
            dangerouslySetInnerHTML={{ __html: block.html }}
          />
        ))}
      </div>
    </div>
  );
}