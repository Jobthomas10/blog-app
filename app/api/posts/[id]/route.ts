import { NextResponse } from "next/server";
import { MOCK_POSTS } from "@/lib/mockData";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const externalApiUrl = process.env.NEXT_PUBLIC_MOCK_API_URL;

  if (externalApiUrl) {
    try {
      // Connect to the user's MockAPI "articles" resource
      const res = await fetch(`${externalApiUrl}/articles/${id}`, {
        next: { revalidate: 60 },
      });

      if (!res.ok) {
        if (res.status === 404) {
          return NextResponse.json({ message: "Post not found" }, { status: 404 });
        }
        throw new Error(`MockAPI responded with status: ${res.status}`);
      }

      const data = await res.json();
      return NextResponse.json(data);
    } catch (error) {
      console.error(
        `Failed to fetch article ${id} from MockAPI, using local mock data:`,
        error
      );
    }
  }

  // Local fallback lookup
  const post = MOCK_POSTS.find((p) => p.id === id);

  if (!post) {
    return NextResponse.json({ message: "Post not found" }, { status: 404 });
  }

  return NextResponse.json(post);
}
