import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Tumul's Rolls Republic for catering, feedback or kitchen partnerships.",
};

const kitchens = [
  { city: "Bengaluru", detail: "Bannerghatta Road flagship · Open 11:00–23:30" },
  { city: "Mumbai", detail: "Bandra West · Open 12:00–00:00" },
  { city: "Delhi NCR", detail: "Cyber Hub · Open 11:30–23:00" },
];

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6">
      <div>
        <SectionHeading
          eyebrow="Say hello"
          title="Catering, feedback, or a new city."
          copy="Tell us what you need. The form is a demo today, and the kitchen details below are ready for a real inbox."
          as="h1"
        />
        <div className="mt-8 space-y-4 text-sm leading-7 text-cream/70">
          <p>{siteConfig.address}</p>
          <p>{siteConfig.phone}</p>
          <p>{siteConfig.email}</p>
        </div>
        <div className="mt-8 grid gap-3">
          {kitchens.map((kitchen) => (
            <div
              key={kitchen.city}
              className="rounded-3xl border border-white/8 bg-charcoal-2 p-4"
            >
              <p className="font-display text-2xl">{kitchen.city}</p>
              <p className="text-sm text-cream/60">{kitchen.detail}</p>
            </div>
          ))}
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
