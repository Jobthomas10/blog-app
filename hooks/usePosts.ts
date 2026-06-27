import { useQuery } from "@tanstack/react-query";
import { getPosts } from "@/lib/api";
import { Post } from "@/types";

/**
 * Custom hook to fetch all blog posts using TanStack React Query.
 * Includes caching and allows passing initialData for SSR hydration.
 */
export function usePosts(initialData?: Post[]) {
  return useQuery<Post[], Error>({
    queryKey: ["posts"],
    queryFn: getPosts,
    initialData: initialData,
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
  });
}
