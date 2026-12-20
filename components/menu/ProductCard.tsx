import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { formatSpice } from "@/lib/format";
import type { Product } from "@/types/catalog";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/8 bg-charcoal-2 transition duration-300 hover:-translate-y-1 hover:border-orange/40">
      <Link href={`/menu/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 flex gap-2">
            {product.signature ? <Badge tone="orange">Signature</Badge> : null}
            <Badge tone={product.diet === "veg" ? "veg" : "nonveg"}>
              {product.diet === "veg" ? "Veg" : "Non-veg"}
            </Badge>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl text-cream">{product.name}</h3>
            <Price amount={product.price} className="text-orange" />
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-cream/65">
            {product.description}
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-cream/45">
            {formatSpice(product.spice)} · {product.prepMinutes} min
          </p>
        </div>
      </Link>
    </article>
  );
}
