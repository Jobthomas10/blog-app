"use client";

import { useState, useEffect } from "react";
import { usePosts } from "@/hooks/usePosts";
import { Post, Category } from "@/types";
import BlogCard from "./BlogCard";
import CategoryList from "./CategoryList";
import SearchBar from "./SearchBar";
import EmptyState from "./EmptyState";
import LoadingSkeleton from "./LoadingSkeleton";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BlogGridProps {
  initialPosts: Post[];
}

const ITEMS_PER_PAGE = 6;
const CATEGORIES: Category[] = [
  "All",
  "Design",
  "Technology",
  "Code",
  "Startup",
  "Productivity",
];

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setMountedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  // Avoid hydration flashes
  const [mountedValue, setMountedValue] = useState<T>(value);
  return debouncedValue;
}

export default function BlogGrid({ initialPosts }: BlogGridProps) {
  const { data: posts = [], isLoading, error } = usePosts(initialPosts);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [currentPage, setCurrentPage] = useState(1);

  // Debounce the search input by 300ms
  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Reset page when category or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, debouncedSearch]);

  const handleReset = () => {
    setSearch("");
    setSelectedCategory("All");
    setCurrentPage(1);
  };

  if (error) {
    return (
      <div className="text-center py-16 border border-red-200 dark:border-red-900 rounded-3xl bg-red-50/50 dark:bg-red-950/20 px-4">
        <h3 className="font-display text-lg font-bold text-red-600 dark:text-red-400">
          Failed to Load Articles
        </h3>
        <p className="text-sm text-muted-foreground mt-2">
          {error.message || "An unexpected error occurred while fetching posts."}
        </p>
        <button
          onClick={handleReset}
          className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Filter posts
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" ||
      post.category.toLowerCase() === selectedCategory.toLowerCase();

    const searchLower = debouncedSearch.toLowerCase().trim();
    const matchesSearch =
      !searchLower ||
      post.title.toLowerCase().includes(searchLower) ||
      post.description.toLowerCase().includes(searchLower) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchLower));

    return matchesCategory && matchesSearch;
  });

  // Paginate posts
  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div className="space-y-10" id="articles">
      {/* Search and Filter Section */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-border/60 pb-8">
        <SearchBar
          value={search}
          onChange={setSearch}
          onClear={() => setSearch("")}
        />
        <CategoryList
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      {/* Grid Content */}
      {isLoading ? (
        <LoadingSkeleton />
      ) : filteredPosts.length === 0 ? (
        <EmptyState onReset={handleReset} />
      ) : (
        <div className="space-y-12">
          {/* Responsive Cards Grid */}
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {paginatedPosts.map((post) => (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <BlogCard post={post} searchQuery={debouncedSearch} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-border pt-6 mt-10">
              <span className="text-xs sm:text-sm text-muted-foreground select-none">
                Showing <span className="font-semibold text-foreground">{startIndex + 1}</span> to{" "}
                <span className="font-semibold text-foreground">
                  {Math.min(startIndex + ITEMS_PER_PAGE, filteredPosts.length)}
                </span>{" "}
                of <span className="font-semibold text-foreground">{filteredPosts.length}</span>{" "}
                articles
              </span>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted disabled:opacity-50 disabled:pointer-events-none cursor-pointer focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Page Number Pills */}
                <div className="hidden sm:flex items-center gap-1.5">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`h-9 min-w-9 px-2 flex items-center justify-center rounded-xl text-sm font-semibold border transition-all duration-200 cursor-pointer focus:ring-2 focus:ring-primary/20 focus:outline-none ${
                          currentPage === page
                            ? "bg-primary border-primary text-primary-foreground shadow-sm"
                            : "bg-card border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}
                </div>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted disabled:opacity-50 disabled:pointer-events-none cursor-pointer focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
