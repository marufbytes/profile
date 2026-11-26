import { getBlogPosts } from "@/lib/data";
import { BlogsManagerClient } from "@/components/admin/BlogsManagerClient";

export default async function AdminBlogsPage() {
  const posts = await getBlogPosts({ onlyPublished: false });
  return <BlogsManagerClient initialPosts={posts} />;
}
