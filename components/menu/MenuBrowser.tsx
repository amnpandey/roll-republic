"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/menu/ProductCard";
import { categories, products } from "@/lib/catalog";
import type { CategoryId, Diet } from "@/types/catalog";

type SortKey = "featured" | "price-asc" | "price-desc" | "spice";

export function MenuBrowser() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category") ?? "all";
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryId | "all">(
    categories.some((item) => item.id === initialCategory)
      ? (initialCategory as CategoryId)
      : "all",
  );
  const [diet, setDiet] = useState<Diet | "all">("all");
  const [sort, setSort] = useState<SortKey>("featured");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const next = products.filter((product) => {
      const matchesQuery =
        !needle ||
        product.name.toLowerCase().includes(needle) ||
        product.description.toLowerCase().includes(needle) ||
        product.tags.some((tag) => tag.includes(needle));
      const matchesCategory = category === "all" || product.category === category;
      const matchesDiet = diet === "all" || product.diet === diet;
      return matchesQuery && matchesCategory && matchesDiet;
    });

    return next.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "spice") return b.spice - a.spice;
      return Number(Boolean(b.signature)) - Number(Boolean(a.signature));
    });
  }, [query, category, diet, sort]);

  return (
    <div>
      <div className="grid gap-4 rounded-[28px] border border-white/8 bg-charcoal-2 p-4 md:grid-cols-[1.4fr_repeat(3,0.7fr)]">
        <label className="relative block">
          <span className="sr-only">Search rolls</span>
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cream/40"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search paneer, shawarma, Schezwan..."
            className="h-12 w-full rounded-full border border-white/10 bg-charcoal pl-11 pr-4 text-sm text-cream outline-none placeholder:text-cream/35 focus:border-orange"
          />
        </label>
        <select
          value={category}
          onChange={(event) =>
            setCategory(event.target.value as CategoryId | "all")
          }
          className="h-12 rounded-full border border-white/10 bg-charcoal px-4 text-sm"
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <select
          value={diet}
          onChange={(event) => setDiet(event.target.value as Diet | "all")}
          className="h-12 rounded-full border border-white/10 bg-charcoal px-4 text-sm"
          aria-label="Filter by diet"
        >
          <option value="all">Veg and non-veg</option>
          <option value="veg">Veg only</option>
          <option value="non-veg">Non-veg only</option>
        </select>
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value as SortKey)}
          className="h-12 rounded-full border border-white/10 bg-charcoal px-4 text-sm"
          aria-label="Sort rolls"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="spice">Spice level</option>
        </select>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full px-4 py-2 text-sm ${
            category === "all" ? "bg-orange text-white" : "bg-white/6 text-cream/75"
          }`}
        >
          All
        </button>
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategory(item.id)}
            className={`rounded-full px-4 py-2 text-sm ${
              category === item.id
                ? "bg-orange text-white"
                : "bg-white/6 text-cream/75"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-cream/55">
        {filtered.length} roll{filtered.length === 1 ? "" : "s"} on the pass
      </p>

      {filtered.length ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[28px] border border-dashed border-white/15 p-10 text-center">
          <p className="font-display text-3xl">No rolls match that search.</p>
          <p className="mt-2 text-cream/60">
            Try another spice, category or a shorter search.
          </p>
        </div>
      )}
    </div>
  );
}
