"use client";

import Image from "next/image";
import Link from "next/link";
import { Post } from "@/types";
import { Calendar, Clock, Eye, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface FeaturedPostProps {
  post: Post;
}

export default function FeaturedPost({ post }: FeaturedPostProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="w-full">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
          Featured Article
        </h2>
        <span className="h-px flex-1 bg-border ml-4" />
      </div>

      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 glow-card"
      >
        <Link href={`/blog/${post.id}`} className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
          {/* Image Column */}
          <div className="relative aspect-[16/10] lg:aspect-auto lg:col-span-7 min-h-[300px] sm:min-h-[380px] overflow-hidden">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>

          {/* Details Column */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 bg-card">
            <div className="space-y-4">
              {/* Category Badge */}
              <div>
                <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {post.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-[1.2] group-hover:text-primary transition-colors duration-200">
                {post.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm sm:text-base line-clamp-3 font-normal leading-relaxed">
                {post.description}
              </p>
            </div>

            {/* Author and Metadata */}
            <div className="mt-8 pt-6 border-t border-border/80">
              <div className="flex flex-wrap items-center justify-between gap-4">
                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border border-border">
                    <Image
                      src={post.authorAvatar}
                      alt={post.author}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="block text-sm font-semibold text-foreground">
                      {post.author}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      Author
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formattedDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readingTime} min read
                  </span>
                </div>
              </div>

              {/* Link CTA */}
              <div className="mt-6 flex items-center gap-1.5 text-sm font-bold text-primary group-hover:underline">
                <span>Read Full Article</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
