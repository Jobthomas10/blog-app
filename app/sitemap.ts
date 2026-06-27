import { MetadataRoute } from "next";
import { getPosts } from "@/lib/api";
import { getBaseUrl } from "@/lib/fetcher";
import { Post } from "@/types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl() || "http://localhost:3000";
  let posts: Post[] = [];

  try {
    posts = await getPosts();
  } catch (error) {
    console.error("Failed to generate sitemap posts, falling back:", error);
  }

  // Generate URL listings for all active blog articles
  const blogUrls = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.id}`,
    lastModified: new Date(post.publishedAt || new Date()),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Append root landing route
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    ...blogUrls,
  ];
}
