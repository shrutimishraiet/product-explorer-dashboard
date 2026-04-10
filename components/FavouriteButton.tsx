"use client";

import { useState } from "react";

interface Props {
  productId: number;
}

function getSavedFavorites(): number[] {
  try {
    const raw = localStorage.getItem("favorites");
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((v) => typeof v === "number")) {
      return parsed;
    }
    return [];
  } catch {
    return [];
  }
}

export default function FavoriteButton({ productId }: Props) {
  const [isFav, setIsFav] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return getSavedFavorites().includes(productId);
  });

  const toggleFavorite = () => {
    const favs = getSavedFavorites();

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
