import { NextRequest, NextResponse } from "next/server";
import { fallbackProducts } from "@/lib/fallback-products";

const BASE_URL = "https://fakestoreapi.com";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch product");
    }

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error("API returned non-JSON response");
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    const product = fallbackProducts.find((p) => p.id === Number(id));
    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(product);
  }
}
