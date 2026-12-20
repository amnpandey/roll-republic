import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your Tumul's Rolls Republic order. Cart items persist in this browser.",
};

export default function CartPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <SectionHeading
        eyebrow="Your bag"
        title="The cart keeps the wrap warm."
        copy="Quantities, custom rolls and totals stay in this browser until you check out."
        as="h1"
      />
      <div className="mt-10">
        <CartView />
      </div>
    </section>
  );
}
