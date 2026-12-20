import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { unsplash } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The Tumul's Rolls Republic story: a Bengaluru kitchen wrapping global flavours into stuffed flatbreads.",
};

const values = [
  {
    title: "Wrap first",
    copy: "If it cannot be eaten with one hand on a city street, it does not belong on the menu.",
  },
  {
    title: "Cook in public",
    copy: "Open counters, visible tandoors, and sauces made the same day they are served.",
  },
  {
    title: "Price in INR, think globally",
    copy: "A republic should feel premium without becoming a special-occasion meal.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6">
        <div>
          <SectionHeading
            eyebrow="Our story"
            title="A kathi roll left Bengaluru and came back with a passport."
            copy="Tumul's Rolls Republic started as a late-night counter in Indiranagar. The brief was simple: keep the wrap Indian, let the fillings travel, and make ordering feel like a modern food brand rather than a laminated menu."
            as="h1"
          />
          <div className="mt-8">
            <Button href="/menu">Taste the menu</Button>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[36px] md:aspect-[4/5]">
          <Image
            src={unsplash("1577219491135-ce391730fb2c")}
            alt="A chef finishing a plate in a professional kitchen"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-cream text-ink">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 md:grid-cols-3 md:px-6">
          {values.map((value) => (
            <article key={value.title} className="rounded-[28px] bg-white p-6">
              <h2 className="font-display text-3xl">{value.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/70">{value.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 md:px-6">
        <div className="relative min-h-80 overflow-hidden rounded-[32px]">
          <Image
            src={unsplash("1555396273-367ea4eb4db5")}
            alt="A warm restaurant dining room"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-display text-4xl">Built for the next kitchen, not just the first.</h2>
          <p className="mt-4 leading-8 text-cream/70">
            The storefront is already structured for a live catalog API, Razorpay
            checkout, customer accounts and an admin dashboard. Today the cart
            lives in the browser. Tomorrow it can live on a backend without
            rewriting the brand.
          </p>
        </div>
      </section>
    </>
  );
}
