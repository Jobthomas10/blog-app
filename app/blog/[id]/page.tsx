import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostById, getPosts } from "@/lib/api";
import { getBaseUrl } from "@/lib/fetcher";
import { Post } from "@/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{ id: string }>;
}

export const revalidate = 60; // ISR cache settings

// Custom SVG Icons to replace deprecated Lucide brand icons
const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/**
 * Dynamically generates SEO metadata for each specific blog post
 */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const post = await getPostById(id);
    if (!post) return {};

    const url = `${getBaseUrl()}/blog/${id}`;

    return {
      title: post.title,
      description: post.description,
      alternates: {
        canonical: `/blog/${id}`,
      },
      openGraph: {
        type: "article",
        url: `/blog/${id}`,
        title: post.title,
        description: post.description,
        publishedTime: post.publishedAt,
        authors: [post.author],
        tags: post.tags,
        images: [
          {
            url: post.coverImage,
            width: 1200,
            height: 630,
            alt: post.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.description,
        images: [post.coverImage],
      },
    };
  } catch (error) {
    return {
      title: "Article Not Found",
    };
  }
}

/**
 * Custom light-weight markdown parser to convert database rich-content
 * into beautiful responsive JSX layout nodes.
 */
function renderArticleContent(content: string) {
  const lines = content.split("\n");
  let inCode = false;
  let codeBlock: string[] = [];

  return lines.map((line, index) => {
    // Code block check
    if (line.trim().startsWith("```")) {
      if (inCode) {
        inCode = false;
        const codeText = codeBlock.join("\n");
        codeBlock = [];
        return (
          <pre
            key={index}
            className="my-6 overflow-x-auto rounded-xl border border-border bg-muted p-4 text-xs sm:text-sm font-mono text-foreground"
          >
            <code>{codeText}</code>
          </pre>
        );
      } else {
        inCode = true;
        return null;
      }
    }

    if (inCode) {
      codeBlock.push(line);
      return null;
    }

    // Markdown H2
    if (line.startsWith("## ")) {
      return (
        <h2
          key={index}
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-10 mb-4"
        >
          {line.replace("## ", "")}
        </h2>
      );
    }

    // Markdown H3
    if (line.startsWith("### ")) {
      return (
        <h3
          key={index}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-8 mb-3"
        >
          {line.replace("### ", "")}
        </h3>
      );
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const cleanQuote = line.replace("> ", "").replace(/"/g, "");
      return (
        <blockquote
          key={index}
          className="my-8 border-l-4 border-primary pl-4 italic text-muted-foreground text-lg"
        >
          &ldquo;{cleanQuote}&rdquo;
        </blockquote>
      );
    }

    // Divider
    if (line.trim() === "---") {
      return <hr key={index} className="my-10 border-t border-border/80" />;
    }

    // Bullet list items
    if (line.startsWith("* ") || line.startsWith("- ")) {
      return (
        <li
          key={index}
          className="ml-6 list-disc text-muted-foreground my-2 text-sm sm:text-base leading-relaxed"
        >
          {line.substring(2)}
        </li>
      );
    }

    // Empty paragraph lines
    if (!line.trim()) {
      return <div key={index} className="h-4" />;
    }

    // Normal text paragraph
    return (
      <p
        key={index}
        className="text-muted-foreground text-base sm:text-lg leading-relaxed my-5"
      >
        {line}
      </p>
    );
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = await params;
  let post: Post | undefined = undefined;
  let allPosts: Post[] = [];

  try {
    post = await getPostById(id);
    allPosts = await getPosts();
  } catch (error) {
    console.error("Failed to load blog page data:", error);
  }

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  // Calculate Previous and Next Navigation
  const currentIndex = allPosts.findIndex((p) => p.id === post.id);
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex !== -1 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null;

  // Filter 3 related articles from same category (excluding current)
  const relatedPosts = allPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  // Absolute page url for share links
  const postUrl = `${getBaseUrl()}/blog/${post.id}`;

  // Structured Data (JSON-LD) for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": postUrl,
    },
    "headline": post.title,
    "description": post.description,
    "image": post.coverImage,
    "datePublished": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Beyond Blog",
      "logo": {
        "@type": "ImageObject",
        "url": `${getBaseUrl()}/favicon.ico`,
      },
    },
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* JSON-LD Rich Schema injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1 py-10 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground mb-8 transition-colors select-none group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to articles</span>
          </Link>

          {/* Article Header */}
          <header className="space-y-6">
            <span className="inline-flex rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              {post.category}
            </span>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
              {post.title}
            </h1>

            {/* Author info & Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-6 py-6 border-y border-border/80">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full border border-border">
                  <Image
                    src={post.authorAvatar}
                    alt={post.author}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="block text-sm font-bold text-foreground">
                    {post.author}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    Published on {formattedDate}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readingTime} min read
                </span>
              </div>
            </div>
          </header>

          {/* Large cover image */}
          <div className="relative aspect-[16/9] w-full rounded-3xl border border-border overflow-hidden bg-muted my-10 shadow-sm">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>

          {/* Article Content Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Share Sidebar (sticky on desktop) */}
            <div className="md:col-span-1 md:sticky md:top-24 flex md:flex-col items-center justify-center gap-4 py-4 border-b md:border-none border-border">
              <span className="hidden md:block text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1 select-none">
                Share
              </span>
              {/* Twitter share */}
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  postUrl
                )}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Share on Twitter"
              >
                <TwitterIcon className="h-4 w-4" />
              </a>
              {/* Facebook share */}
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  postUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Share on Facebook"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              {/* LinkedIn share */}
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  postUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Share on LinkedIn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>

            {/* Main Text Content */}
            <article className="md:col-span-11 prose prose-zinc max-w-none dark:prose-invert">
              {renderArticleContent(post.content)}

              {/* Tags Section */}
              <div className="mt-10 pt-8 border-t border-border/80 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex rounded-xl bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </article>
          </div>

          {/* Prev / Next Pagination Route Links */}
          {(prevPost || nextPost) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-border/80 pt-10 mt-12">
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.id}`}
                  className="group flex flex-col justify-between p-5 border border-border hover:border-primary/50 bg-card rounded-2xl transition-all duration-300 text-left"
                >
                  <span className="flex items-center gap-1 text-xs text-muted-foreground font-semibold mb-2 group-hover:text-primary transition-colors">
                    <ChevronLeft className="h-4 w-4" />
                    Previous Article
                  </span>
                  <span className="font-display font-bold text-foreground text-sm sm:text-base line-clamp-2 leading-[1.3] group-hover:text-primary transition-colors">
                    {prevPost.title}
                  </span>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextPost && (
                <Link
                  href={`/blog/${nextPost.id}`}
                  className="group flex flex-col justify-between p-5 border border-border hover:border-primary/50 bg-card rounded-2xl transition-all duration-300 text-right items-end"
                >
                  <span className="flex items-center gap-1 text-xs text-muted-foreground font-semibold mb-2 group-hover:text-primary transition-colors">
                    Next Article
                    <ChevronRight className="h-4 w-4" />
                  </span>
                  <span className="font-display font-bold text-foreground text-sm sm:text-base line-clamp-2 leading-[1.3] group-hover:text-primary transition-colors">
                    {nextPost.title}
                  </span>
                </Link>
              )}
            </div>
          )}

          {/* Related Articles Feed */}
          {relatedPosts.length > 0 && (
            <div className="border-t border-border/80 pt-16 mt-16 space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  Related Articles
                </h3>
                <span className="h-px flex-1 bg-border/60 ml-4" />
              </div>
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                {relatedPosts.map((rPost) => (
                  <BlogCard key={rPost.id} post={rPost} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
