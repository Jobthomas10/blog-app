"use client";

import Image from "next/image";
import Link from "next/link";
import { Post } from "@/types";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface BlogCardProps {
  post: Post;
  searchQuery?: string;
}

export default function BlogCard({ post, searchQuery = "" }: BlogCardProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Utility function to escape regex special characters
  const escapeRegExp = (string: string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  };

  // Utility to highlight matched search terms
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;

    try {
      const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
      const parts = text.split(regex);

      return (
        <>
          {parts.map((part, i) =>
            regex.test(part) ? (
              <mark
                key={i}
                className="bg-primary/20 text-primary dark:bg-primary/30 dark:text-primary-foreground/90 px-0.5 rounded-[2px] font-semibold"
              >
                {part}
              </mark>
            ) : (
              part
            )
          )}
        </>
      );
    } catch (e) {
      return text;
    }
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 glow-card"
    >
      <Link href={`/blog/${post.id}`} className="flex flex-col h-full">
        {/* Post Cover Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        {/* Post Content */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="space-y-3">
            {/* Category and Read time */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {post.category}
              </span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {post.readingTime} min read
              </span>
            </div>

            {/* Title */}
            <h4 className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground line-clamp-2 leading-[1.3] group-hover:text-primary transition-colors duration-200">
              {highlightText(post.title, searchQuery)}
            </h4>

            {/* Description snippet */}
            <p className="text-muted-foreground text-sm line-clamp-2 font-normal leading-relaxed">
              {highlightText(post.description, searchQuery)}
            </p>
          </div>

          {/* Footer Metadata */}
          <div className="mt-6 pt-4 border-t border-border/60">
            <div className="flex items-center justify-between">
              {/* Author Row */}
              <div className="flex items-center gap-2.5">
                <div className="relative h-7 w-7 overflow-hidden rounded-full border border-border">
                  <Image
                    src={post.authorAvatar}
                    alt={post.author}
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </div>
                <span className="text-xs font-semibold text-foreground">
                  {post.author}
                </span>
              </div>

              {/* Published Date */}
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                {formattedDate}
              </span>
            </div>

            {/* CTA Indicator */}
            <div className="mt-4 flex items-center gap-1 text-xs font-bold text-primary group-hover:underline">
              <span>Read article</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
