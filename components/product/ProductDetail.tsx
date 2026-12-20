"use client";

import { useState } from "react";
import Image from "next/image";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { formatSpice } from "@/lib/format";
import { getCategory } from "@/lib/catalog";
import type { Product } from "@/types/catalog";

export function ProductDetail({ product }: { product: Product }) {
  const [active, setActive] = useState(product.gallery[0] ?? product.image);
  const [quantity, setQuantity] = useState(1);
  const category = getCategory(product.category);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
          <Image
            src={active}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {product.gallery.map((image) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(image)}
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl border ${
                active === image ? "border-orange" : "border-white/10"
              }`}
              aria-label={`View ${product.name} photo`}
            >
              <Image src={image} alt="" fill sizes="20vw" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex flex-wrap gap-2">
          {product.signature ? <Badge tone="orange">Signature</Badge> : null}
          <Badge tone={product.diet === "veg" ? "veg" : "nonveg"}>
            {product.diet === "veg" ? "Veg" : "Non-veg"}
          </Badge>
          <Badge>{category?.name}</Badge>
        </div>
        <h1 className="font-display mt-4 text-5xl">{product.name}</h1>
        <p className="mt-4 text-lg leading-8 text-cream/70">{product.story}</p>
        <div className="mt-6 flex items-center gap-4">
          <Price amount={product.price} className="text-3xl text-orange" />
          <span className="text-sm text-cream/50">
            {formatSpice(product.spice)} · {product.calories} kcal · {product.protein} protein
          </span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-full border border-white/10">
            <button
              type="button"
              className="h-12 w-12"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className="h-12 w-12"
              onClick={() => setQuantity((value) => value + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <AddToCartButton product={product} quantity={quantity} />
        </div>

        <dl className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-charcoal-2 p-4">
            <dt className="text-xs uppercase tracking-[0.18em] text-cream/45">
              Ingredients
            </dt>
            <dd className="mt-2 text-sm leading-7 text-cream/75">
              {product.ingredients.join(" · ")}
            </dd>
          </div>
          <div className="rounded-3xl bg-charcoal-2 p-4">
            <dt className="text-xs uppercase tracking-[0.18em] text-cream/45">
              Allergens
            </dt>
            <dd className="mt-2 text-sm leading-7 text-cream/75">
              {product.allergens.join(" · ")}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
