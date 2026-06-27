import { getPosts } from "@/lib/api";
import { Post } from "@/types";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedPost from "@/components/FeaturedPost";
import BlogGrid from "@/components/BlogGrid";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export const revalidate = 60; // Revalidate cache every 60 seconds (ISR)

export default async function Home() {
  let posts: Post[] = [];
  let errorMsg = "";

  try {
    posts = await getPosts();
  } catch (error) {
    console.error("Failed to load posts in SSR root page:", error);
    errorMsg = error instanceof Error ? error.message : "Failed to load posts";
  }

  // Find the designated featured post, or default to the first post
  const featuredPost = posts.find((p) => p.featured) || posts[0];
  
  // Filter out the featured post from the general list to avoid duplication
  const remainingPosts = featuredPost
    ? posts.filter((p) => p.id !== featuredPost.id)
    : posts;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* Welcome Hero */}
        <Hero />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 pb-16">
          {/* Featured Article Section */}
          {featuredPost && (
            <section className="scroll-mt-20">
              <FeaturedPost post={featuredPost} />
            </section>
          )}

          {/* Error fallback message (displayed gracefully below Hero if fetch fails) */}
          {errorMsg && (
            <div className="p-4 rounded-xl border border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-900/30 dark:bg-yellow-950/20 dark:text-yellow-400 text-sm text-center">
              ⚠️ Warning: Unable to connect to the external database proxy. Fallback local records are loaded instead.
            </div>
          )}

          {/* Grid, Search, and Category Filtering */}
          <section className="scroll-mt-20">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                Latest Articles
              </h2>
              <span className="h-px flex-1 bg-border ml-4" />
            </div>
            <BlogGrid initialPosts={remainingPosts} />
          </section>

          {/* Newsletter Box */}
          <Newsletter />
        </div>
      </main>

      {/* Footer Branding */}
      <Footer />
    </div>
  );
}
