import { NextResponse } from "next/server";
import { products } from "@/lib/data";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const query = searchParams.get("q");

    let filteredProducts = [...products];

    if (category) {
      filteredProducts = filteredProducts.filter((p) => p.category === category);
    }

    if (query) {
      filteredProducts = filteredProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase())
      );
    }

    return NextResponse.json({ products: filteredProducts });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}