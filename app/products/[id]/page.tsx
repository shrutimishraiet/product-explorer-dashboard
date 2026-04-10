"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Product } from "../../../types/product";
import { getProductById } from "../../../lib/api";

export default function ProductDetails() {
  const params = useParams<{ id: string }>();
  const productId = params.id;

  const isValidId = productId != null && /^\d+$/.test(productId);

  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!productId || !isValidId) return;

    getProductById(productId)
      .then(setProduct)
      .catch(() => {
        setError("Unable to load product details");
      });
  }, [productId, isValidId]);

  if (!isValidId) {
    return <p className="p-6 text-red-500">Invalid product ID</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  if (!product) {
    return <p className="p-6">Loading product...</p>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Image
        src={product.image}
        alt={product.title}
        width={256}
        height={256}
        className="h-64 mx-auto object-contain"
      />

      <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
      <p className="text-gray-600 mt-2">{product.description}</p>
      <p className="mt-4 font-semibold">₹ {product.price}</p>
      <p className="text-sm text-gray-500">{product.category}</p>
    </div>
  );
}
