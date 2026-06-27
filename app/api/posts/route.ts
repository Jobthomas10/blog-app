import { NextResponse } from "next/server";
import { MOCK_POSTS } from "@/lib/mockData";

export async function GET() {
  const externalApiUrl = process.env.NEXT_PUBLIC_MOCK_API_URL;

  if (externalApiUrl) {
    try {
      // Connect to the user's MockAPI "articles" resource
      const res = await fetch(`${externalApiUrl}/articles`, {
        next: { revalidate: 60 }, // Cache response for 60 seconds
      });

      if (!res.ok) {
        throw new Error(`MockAPI responded with status: ${res.status}`);
      }

      const data = await res.json();
      return NextResponse.json(data);
    } catch (error) {
      console.error("Failed to fetch from MockAPI articles endpoint, using local mock data:", error);
      return NextResponse.json(MOCK_POSTS);
    }
  }

  return NextResponse.json(MOCK_POSTS);
}
