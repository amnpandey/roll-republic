import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Globe2, Timer } from "lucide-react";
import { ProductCard } from "@/components/menu/ProductCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories, signatureProducts } from "@/lib/catalog";
import { unsplash } from "@/lib/images";

const cities = [
  "Mumbai",
  "Mexico City",
  "Seoul",
  "Istanbul",
  "Bengaluru",
  "Bangkok",
  "Dubai",
  "London",
];

const notes = [
  {
    quote:
      "The Paneer Tikka Roll tastes like a Delhi counter, plated like a startup that actually cares about the wrap.",
    name: "Ananya R.",
    city: "Bengaluru",
  },
  {
    quote:
      "I built a gochujang-falafel roll on a whim. It should not work. It absolutely works.",
    name: "Kabir M.",
    city: "Mumbai",
  },
  {
    quote:
      "Fast, hot, and the cart remembered my order the next day. That is the whole brief.",
    name: "Leah S.",
    city: "Pune",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="grain relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
          <div className="reveal">
            <p className="text-xs font-semibold tracking-[0.18em] text-orange">
              Welcome to Tumul&apos;s Roll Republic
            </p>
            <h1 className="font-display mt-5 text-5xl leading-[0.95] text-cream md:text-7xl">
              Wrap the World.
              <span className="mt-2 block text-orange">One Roll at a Time.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cream/70">
              Tumul&apos;s Rolls Republic takes the Indian kathi roll and sends it travelling:
              tandoor classics, Mexican crunch, Asian fire and Mediterranean
              herbs, all priced in INR and built for the city.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/menu">
                Explore the menu <ArrowRight size={16} />
              </Button>
              <Button href="/build" variant="secondary">
                Build your roll
              </Button>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 text-sm">
              <div>
                <dt className="text-cream/45">Kitchens</dt>
                <dd className="font-display mt-1 text-3xl">12</dd>
              </div>
              <div>
                <dt className="text-cream/45">Signature rolls</dt>
                <dd className="font-display mt-1 text-3xl">4</dd>
              </div>
              <div>
                <dt className="text-cream/45">Avg. wrap time</dt>
                <dd className="font-display mt-1 text-3xl">11m</dd>
              </div>
            </dl>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] md:aspect-[5/6]">
              <Image
                src={unsplash("1626700051175-6818013e1d4f", 1400)}
                alt="A freshly wrapped stuffed flatbread roll"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-3xl border border-white/10 bg-charcoal/90 p-4 backdrop-blur md:left-auto md:right-8">
              <p className="text-xs uppercase tracking-[0.2em] text-orange">
                Tonight&apos;s drop
              </p>
              <p className="font-display mt-1 text-2xl">Schezwan Chicken</p>
              <p className="text-sm text-cream/60">Republic Hot · ₹269</p>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/8 bg-orange py-3 text-charcoal">
        <div className="marquee gap-10 text-sm font-bold uppercase tracking-[0.28em]">
          {[...cities, ...cities].map((city, index) => (
            <span key={`${city}-${index}`}>{city}</span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Signature rolls"
            title="The four that built the republic."
            copy="Start here if you are new. These are the wraps people reorder without opening the menu."
          />
          <Button href="/menu" variant="secondary">
            See full menu
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {signatureProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-cream text-ink">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
          <SectionHeading
            light
            eyebrow="Four kitchens, one wrap"
            title="A menu that travels without losing the plot."
            copy="Each category is a full counter, not a garnish. Filter, search and order from the same cart."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/menu?category=${category.id}`}
                className="group relative min-h-64 overflow-hidden rounded-[28px]"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                  <p className="text-xs uppercase tracking-[0.22em] text-orange">
                    {category.tagline}
                  </p>
                  <h3 className="font-display mt-2 text-3xl">{category.name}</h3>
                  <p className="mt-2 max-w-md text-sm text-cream/75">
                    {category.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 md:grid-cols-3 md:px-6">
        {[
          {
            icon: Globe2,
            title: "Passport fillings",
            copy: "Indian classics sit next to chipotle, Schezwan and toum. The wrap is the common language.",
          },
          {
            icon: Flame,
            title: "Cooked to order",
            copy: "Tandoor, wok and plancha. Nothing is wrapped from a steam tray.",
          },
          {
            icon: Timer,
            title: "City-speed service",
            copy: "Most rolls leave the pass in under 15 minutes, dine-in or delivery.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-[28px] border border-white/8 bg-charcoal-2 p-6"
          >
            <item.icon className="text-orange" />
            <h3 className="font-display mt-4 text-2xl">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-cream/65">{item.copy}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <div className="overflow-hidden rounded-[36px] bg-orange px-6 py-12 text-white md:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.28em]">
            Roll builder
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-4xl md:text-5xl">
            No passport required. Build the roll your city never asked for.
          </h2>
          <p className="mt-4 max-w-xl text-white/80">
            Choose a wrap, filling, sauces, crunch and finish. The price updates
            in INR as you go, then drops straight into the cart.
          </p>
          <div className="mt-8">
            <Button href="/build" variant="cream">
              Start building
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-charcoal-2">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
          <SectionHeading
            eyebrow="From the counter"
            title="People talk about the wrap. Then they talk about the second one."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {notes.map((note) => (
              <blockquote
                key={note.name}
                className="rounded-[28px] border border-white/8 bg-charcoal p-6"
              >
                <p className="text-base leading-7 text-cream/80">“{note.quote}”</p>
                <footer className="mt-5 text-sm text-orange">
                  {note.name} · {note.city}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
