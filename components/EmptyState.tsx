"use client";

import { FileQuestion } from "lucide-react";
import { motion } from "framer-motion";

interface EmptyStateProps {
  onReset: () => void;
  message?: string;
}

export default function EmptyState({
  onReset,
  message = "No articles found matching your search criteria.",
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center text-center py-16 px-4 border border-dashed border-border rounded-3xl bg-card/50"
    >
      {/* Icon with rotating ring wrapper */}
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/5 text-primary mb-6">
        <FileQuestion className="h-8 w-8" />
        <div className="absolute inset-0 rounded-2xl border-2 border-primary/20 animate-ping opacity-75 duration-1000" />
      </div>

      {/* Headings */}
      <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
        No Results Found
      </h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-sm leading-relaxed">
        {message} Try modifying your search query or selecting a different category.
      </p>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="mt-6 inline-flex h-10 items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/95 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
      >
        Clear Filters & Search
      </button>
    </motion.div>
  );
}
