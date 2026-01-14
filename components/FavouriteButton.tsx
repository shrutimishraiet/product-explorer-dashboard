"use client";

import { useState } from "react";

interface Props {
  productId: number;
}

export default function FavoriteButton({ productId }: Props) {
  const [isFav, setIsFav] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    return favs.includes(productId);
  });

  const toggleFavorite = () => {
    const favs: number[] = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const updated = isFav
      ? favs.filter((id) => id !== productId)
      : [...favs, productId];

    localStorage.setItem("favorites", JSON.stringify(updated));
    setIsFav(!isFav);
  };

  return (
    <button
      aria-label="Toggle Favorite"
      onClick={toggleFavorite}
      className="mt-2 text-sm text-blue-600"
    >
      {isFav ? " Remove Favorite" : " Add Favorite"}
    </button>
  );
}
