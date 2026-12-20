import { Suspense } from "react";
import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Browse Tumul's Rolls Republic rolls across Indian Classics, Mexican, Asian Fusion and Mediterranean. Filter, search and order in INR.",
};

export default function MenuPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <SectionHeading
        eyebrow="The pass"
        title="Every roll, wrapped to order."
        copy="Search by craving, filter by kitchen, and keep the cart with you. Prices include the wrap, not the adventure."
        as="h1"
      />
      <div className="mt-10">
        <Suspense fallback={<p className="text-cream/60">Loading the pass…</p>}>
          <MenuBrowser />
        </Suspense>
      </div>
    </section>
  );
}
