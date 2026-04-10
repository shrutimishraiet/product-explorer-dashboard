import { NextResponse } from "next/server";
import { fallbackProducts } from "@/lib/fallback-products";

const BASE_URL = "https://fakestoreapi.com";

export async function GET() {
  try {
    const res = await fetch(`${BASE_URL}/products`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error("API returned non-JSON response");
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(fallbackProducts);
  }
}
