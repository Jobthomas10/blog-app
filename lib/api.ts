import { fetcher } from "./fetcher";
import { Post } from "@/types";
import { MOCK_POSTS } from "./mockData";

/**
 * Defensive Data Transformer:
 * Maps raw API database responses to our typed Post interface.
 * Implements fallback mapping and robust defaults to prevent rendering crashes.
 */
function transformPost(raw: any): Post {
  if (!raw) {
    throw new Error("Cannot transform empty post data.");
  }

  // Parse tags safely from array, comma-separated string, or default
  let tags: string[] = ["Tech"];
  if (Array.isArray(raw.tags)) {
    tags = raw.tags.map((t: any) => String(t));
  } else if (typeof raw.tags === "string" && raw.tags.trim()) {
    tags = raw.tags.split(",").map((t: string) => t.trim());
  }

  return {
    id: String(raw.id || Math.random().toString(36).substr(2, 9)),
    title: String(raw.title || raw.name || "Untitled Article"),
    description: String(
      raw.description || raw.summary || "No summary description available for this post."
    ),
    content: String(
      raw.content ||
        raw.body ||
        "## Content Coming Soon\n\nFull rich-text content for this article is being compiled."
    ),
    coverImage: String(
      raw.coverImage ||
        raw.image ||
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80"
    ),
    author: String(raw.author || raw.authorName || "Beyond Editor"),
    authorAvatar: String(
      raw.authorAvatar ||
        raw.avatar ||
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    ),
    category: String(raw.category || "Technology"),
    publishedAt: String(raw.publishedAt || raw.createdAt || new Date().toISOString()),
    readingTime: Number(raw.readingTime) || Math.max(3, Math.ceil((raw.content || "").split(/\s+/).length / 200)),
    tags: tags,
    featured: Boolean(raw.featured || false),
    views: Number(raw.views) || 0,
  };
}

/**
 * Fetches all blog posts, maps them through the transformer, and handles fallbacks.
 */
export async function getPosts(): Promise<Post[]> {
  const externalApiUrl = process.env.NEXT_PUBLIC_MOCK_API_URL;

  if (typeof window === "undefined" && !externalApiUrl) {
    return MOCK_POSTS.map(transformPost);
  }

  try {
    let rawPosts: any[] = [];
    if (externalApiUrl) {
      const isServer = typeof window === "undefined";
      const url = isServer ? `${externalApiUrl}/articles` : "/api/posts";
      rawPosts = await fetcher<any[]>(url);
    } else {
      rawPosts = await fetcher<any[]>("/api/posts");
    }

    if (!Array.isArray(rawPosts)) {
      throw new Error("API did not return a valid list of articles.");
    }

    return rawPosts.map(transformPost);
  } catch (error) {
    // Log as a clean warning to prevent Next.js dev overlay from popping up alert blocks
    console.warn("⚠️ Notice: MockAPI articles endpoint unreachable. serving local mock data instead.");
    return MOCK_POSTS.map(transformPost);
  }
}

/**
 * Fetches a single blog post by its ID, transforms the response, and handles fallbacks.
 */
export async function getPostById(id: string): Promise<Post> {
  const externalApiUrl = process.env.NEXT_PUBLIC_MOCK_API_URL;

  if (typeof window === "undefined" && !externalApiUrl) {
    const post = MOCK_POSTS.find((p) => p.id === id);
    if (!post) {
      throw new Error(`Post with id ${id} not found`);
    }
    return transformPost(post);
  }

  try {
    let rawPost: any = null;
    if (externalApiUrl) {
      const isServer = typeof window === "undefined";
      const url = isServer ? `${externalApiUrl}/articles/${id}` : `/api/posts/${id}`;
      rawPost = await fetcher<any>(url);
    } else {
      rawPost = await fetcher<any>(`/api/posts/${id}`);
    }

    if (!rawPost) {
      throw new Error(`Post with id ${id} not found on the remote database.`);
    }

    return transformPost(rawPost);
  } catch (error) {
    console.warn(`⚠️ Notice: MockAPI article ${id} unreachable. serving local mock post instead.`);
    const post = MOCK_POSTS.find((p) => p.id === id);
    if (!post) {
      throw new Error(`Post with id ${id} not found in remote or local mock databases.`);
    }
    return transformPost(post);
  }
}
