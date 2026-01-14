"use client";

import { useEffect, useState } from "react";
import { Product } from "../types/product";
import { getProducts } from "../lib/api";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/searchBar";
import CategoryFilter from "../components/CategoryFilter";

const PAGE_SIZE = 8;

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const filtered = products.filter((p) => {
    if (category && p.category !== category) return false;
    if (!p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const paginatedProducts = filtered.slice(start, start + PAGE_SIZE);

  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Product Explorer</h1>

      <div className="flex gap-4 mb-6 flex-wrap">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={(val) => {
            setCategory(val);
            setPage(1);
          }}
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {paginatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </main>
  );
}
