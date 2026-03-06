"use client";

import { useRouter } from "next/navigation";
import { FaRegCalendarAlt } from "react-icons/fa";


interface BlogType {
  _id: string;
  title: string;
  slug: string;
  image?: string;
  createdAt: string;
}

interface Props {
  recentBlogs: BlogType[];
}

export default function BlogDetailRecent({ recentBlogs }: Props) {
  const router = useRouter();

  return (
    <div className="blogdetail-widget blog-widget-bg">
      <h3 className="no-underline">Recent Posts</h3>
      {recentBlogs.map((b) => (
        <div
          key={b._id}
          className="blogdetail-recent-item"
          style={{ cursor: "pointer" }}
          onClick={() => router.push(`/blog/${b.slug}`)}
        >
          {b.image && <img src={b.image} alt={b.title} />}
          <div className="blogdetail-recent-content">
            <p className="blogdetail-recent-title-sidebar">{b.title}</p>
            <span className="blogdetail-recent-date">
              {new Date(b.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}