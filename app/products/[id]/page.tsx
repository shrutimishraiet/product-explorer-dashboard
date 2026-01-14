"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Product } from "../../../types/product";

export default function ProductDetails() {
  const params = useParams<{ id: string }>();
  const productId = params.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!productId) return;

    async function fetchProduct() {
      try {
        const res = await fetch(
          `https://fakestoreapi.com/products/${productId}`,
          { cache: "no-store" }
        );

        if (!res.ok) {
          throw new Error("API error");
        }

        const data: Product = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load product details");
      }
    }

    fetchProduct();
  }, [productId]);

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  if (!product) {
    return <p className="p-6">Loading product...</p>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img
        src={product.image}
        alt={product.title}
        className="h-64 mx-auto object-contain"
      />

      <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
      <p className="text-gray-600 mt-2">{product.description}</p>
      <p className="mt-4 font-semibold">₹ {product.price}</p>
      <p className="text-sm text-gray-500">{product.category}</p>
    </div>
  );
}
