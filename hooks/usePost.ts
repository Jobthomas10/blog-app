import { useQuery } from "@tanstack/react-query";
import { getPostById } from "@/lib/api";
import { Post } from "@/types";

/**
 * Custom hook to fetch a single blog post by ID using TanStack React Query.
 * Supports SSR initial data hydration and conditional fetching.
 */
export function usePost(id: string, initialData?: Post) {
  return useQuery<Post, Error>({
    queryKey: ["post", id],
    queryFn: () => getPostById(id),
    initialData: initialData,
    enabled: !!id, // Only run the query if an ID is present
    staleTime: 5 * 60 * 1000,
  });
}
