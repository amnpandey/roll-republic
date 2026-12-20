import type { Metadata } from "next";
import { RollBuilder } from "@/components/builder/RollBuilder";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Build a Roll",
  description:
    "Customise a Tumul's Rolls Republic wrap: choose the bread, filling, sauces, crunch and finish. Live INR pricing.",
};

export default function BuildPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <SectionHeading
        eyebrow="Custom counter"
        title="Build a roll with a passport of its own."
        copy="Five steps, live pricing, and a cart that remembers the experiment."
        as="h1"
      />
      <div className="mt-10">
        <RollBuilder />
      </div>
    </section>
  );
}
