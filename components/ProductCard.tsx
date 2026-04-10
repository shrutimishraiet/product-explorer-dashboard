"use client";

import { Product } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "./FavouriteButton";


interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <Link href={`/products/${product.id}`}>
        <Image
          src={product.image}
          alt={product.title}
          width={160}
          height={160}
          className="h-40 mx-auto object-contain"
        />
        <h2 className="mt-2 font-semibold text-sm line-clamp-2">
          {product.title}
        </h2>
      </Link>
      <p className="text-gray-600">₹ {product.price}</p>
      <p className="text-xs text-gray-400">{product.category}</p>
      <FavoriteButton productId={product.id} />
    </div>
  );
}
