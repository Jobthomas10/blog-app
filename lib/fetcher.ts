export class FetchError extends Error {
  status: number;
  info: any;

  constructor(message: string, status: number, info?: any) {
    super(message);
    this.name = "FetchError";
    this.status = status;
    this.info = info;
  }
}

/**
 * Resolves relative URLs to absolute URLs when executing server-side in Next.js
 */
export const getBaseUrl = (): string => {
  if (typeof window !== "undefined") {
    // Client-side can safely use relative paths
    return "";
  }

  // Check if explicit app URL is provided in env
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }

  // Fallback default for server-side execution
  const port = process.env.PORT || "3000";
  return `http://localhost:${port}`;
};

/**
 * Generic, typed wrapper around native fetch that handles network errors,
 * relative-to-absolute path resolution on the server, and JSON parsing.
 */
export async function fetcher<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const baseUrl = getBaseUrl();
  const absoluteUrl = url.startsWith("http") ? url : `${baseUrl}${url}`;

  const defaultHeaders = {
    "Content-Type": "application/json",
  };

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options?.headers,
    },
  };

  try {
    const response = await fetch(absoluteUrl, config);

    // Try parsing JSON response if content exists
    let data: any = null;
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : null;
    }

    if (!response.ok) {
      throw new FetchError(
        data?.message || `HTTP error! status: ${response.status}`,
        response.status,
        data
      );
    }

    return data as T;
  } catch (error) {
    if (error instanceof FetchError) {
      throw error;
    }
    // Network or other standard execution error
    throw new FetchError(
      error instanceof Error ? error.message : "An unexpected network error occurred",
      500
    );
  }
}
