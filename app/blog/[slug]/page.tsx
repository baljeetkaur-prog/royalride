// app/blog/[slug]/page.tsx
import connectToMongo from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { notFound } from "next/navigation";
import Link from "next/link";
import "../blogdetail.css";
import { FaCalendarAlt, FaSearch, FaUser } from "react-icons/fa";
import BlogDetailSearch from "./BlogDetailSearch";
import BlogDetailRecent from "./BlogDetailRecent";


// -------------------
// Blog Type
// -------------------
interface BlogType {
  _id: string;
  title: string;
  slug: string;
  image?: string;
  createdAt: string;
  category?: string;
  tags?: string[];
  contentBlocks?: { type: string; html: string }[];
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
}

// -------------------
// Metadata Function
// -------------------
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // ✅ unwrap the promise

  await connectToMongo();
  const blog = await Blog.findOne({ slug }).lean();

  if (!blog) return { title: "Blog Not Found" };

  return {
    title: blog.metaTitle || blog.title,
    description:
      blog.metaDescription ||
      blog.contentBlocks?.[0]?.html.replace(/<[^>]+>/g, "").slice(0, 150) ||
      "",
    keywords: blog.metaKeywords || blog.tags?.join(", ") || "",
  };
}

// -------------------
// Blog Page
// -------------------
interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetail({ params }: PageProps) {
  // ✅ unwrap async params for page
  const { slug } = await params;

  await connectToMongo();

  // Fetch the blog
  const blog: BlogType | null = await Blog.findOne({ slug }).lean();
  if (!blog) return notFound();

  // Recent posts
const recentBlogsRaw = await Blog.find({})
  .sort({ createdAt: -1 })
  .limit(5)
  .lean();

const recentBlogs: BlogType[] = recentBlogsRaw.map((b) => ({
  ...b,
  _id: b._id.toString(),
  createdAt: b.createdAt.toISOString(),
  contentBlocks: b.contentBlocks?.map((block: any) => ({
    ...block,
    _id: block._id ? block._id.toString() : undefined, // convert nested _id
  })),
}));
  // All categories
  const categories: string[] = Array.from(
    new Set((await Blog.find({}).lean()).map((b) => b.category).filter(Boolean))
  );

  return (
    <>
      {/* ================= BANNER ================= */}
      <section className="blogdetail-banner">
        <div className="blogdetail-overlay">
          <div className="blogdetail-banner-content">
            <h1>{blog.title}</h1>
            <p className="blogdetail-breadcrumb">
              <Link href="/">Home</Link>
              <span>&gt;&gt;</span>
              <Link href="/blog">Blog</Link>
              <span>&gt;&gt;</span>
              <span>{blog.title}</span>
            </p>
          </div>
        </div>
      </section>

      {/* ================= BLOG CONTENT ================= */}
      <section className="blogdetail-section">
        <div className="blogdetail-container">
          {/* LEFT SIDE */}
  <div className="blogdetail-left">
  {blog.image && (
    <img src={blog.image} alt={blog.title} className="blogdetail-image" />
  )}

  <div className="blogdetail-meta blogdetail-meta-flex">
    <span>
      <FaCalendarAlt style={{ marginRight: "5px" }} />
      {new Date(blog.createdAt).toLocaleDateString()}
    </span>
    <span>
      <FaUser style={{ marginRight: "5px" }} />
      By Admin
    </span>
  </div>

  <div className="blogdetail-content">
    {blog.contentBlocks?.map((block, index) => (
      <div key={index} dangerouslySetInnerHTML={{ __html: block.html }} />
    ))}
  </div>
</div>

<div className="blogdetail-right">
  <BlogDetailSearch/>

  {/* Recent Posts */}
  <BlogDetailRecent recentBlogs={recentBlogs} />

  {/* Current Blog's Category */}
<div className="blogdetail-widget blog-widget-bg">
  <h3 className="no-underline">Category</h3>
  {blog.category ? (
    <p className="blogdetail-category-item active-category">{blog.category}</p>
  ) : (
    <p>No category</p>
  )}
</div>

  {/* Tags */}
  <div className="blogdetail-widget blog-widget-bg">
    <h3 className="no-underline">Tags</h3>
    {blog.tags?.length ? (
      <div className="blogdetail-tags-container">
        {blog.tags.map((tag) => (
          <span key={tag} className="blogdetail-tag-item">
            {tag}
          </span>
        ))}
      </div>
    ) : (
      <p>No tags</p>
    )}
  </div>
</div>
        </div>
      </section>
    </>
  );
}