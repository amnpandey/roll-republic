"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/cart-math";
import { useCart } from "@/lib/cart-store";
import { formatINR } from "@/lib/format";

export function CartView() {
  const { items, totals, hydrated, updateQuantity, removeItem } = useCart();

  if (!hydrated) {
    return <p className="text-cream/60">Loading your cart…</p>;
  }

  if (!items.length) {
    return (
      <div className="rounded-[32px] border border-dashed border-white/15 p-12 text-center">
        <h2 className="font-display text-4xl">Your cart is empty.</h2>
        <p className="mt-3 text-cream/60">
          The republic is quiet. Add a signature roll or build one from scratch.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/menu">Browse menu</Button>
          <Button href="/build" variant="secondary">
            Build a roll
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.lineId}
            className="flex gap-4 rounded-[28px] border border-white/8 bg-charcoal-2 p-4"
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl">
              <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  {item.slug ? (
                    <Link href={`/menu/${item.slug}`} className="font-display text-2xl">
                      {item.name}
                    </Link>
                  ) : (
                    <p className="font-display text-2xl">{item.name}</p>
                  )}
                  {item.customizations ? (
                    <p className="mt-1 text-xs leading-5 text-cream/50">
                      {item.customizations
                        .map((entry) => `${entry.label}: ${entry.value}`)
                        .join(" · ")}
                    </p>
                  ) : null}
                </div>
                <Price amount={item.unitPrice * item.quantity} className="text-orange" />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center rounded-full border border-white/10">
                  <button
                    type="button"
                    className="h-10 w-10"
                    onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                    aria-label={`Decrease ${item.name}`}
                  >
                    −
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    type="button"
                    className="h-10 w-10"
                    onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                    aria-label={`Increase ${item.name}`}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="text-sm text-cream/50 hover:text-orange"
                  onClick={() => removeItem(item.lineId)}
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-[32px] bg-cream p-6 text-ink lg:sticky lg:top-24">
        <h2 className="font-display text-3xl">Order summary</h2>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatINR(totals.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Delivery</dt>
            <dd>{totals.deliveryFee ? formatINR(totals.deliveryFee) : "Free"}</dd>
          </div>
          <div className="flex justify-between">
            <dt>GST 5%</dt>
            <dd>{formatINR(totals.tax)}</dd>
          </div>
          <div className="flex justify-between border-t border-ink/10 pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd>{formatINR(totals.total)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-ink/55">
          Free delivery over {formatINR(FREE_DELIVERY_THRESHOLD)}.
        </p>
        <Button href="/checkout" className="mt-6 w-full">
          Checkout
        </Button>
      </aside>
    </div>
  );
}
