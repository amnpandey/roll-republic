import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Demo checkout for Tumul's Rolls Republic. No live payment is processed.",
};

export default function CheckoutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <SectionHeading
        eyebrow="Demo checkout"
        title="Almost wrapped."
        copy="Enter delivery details and choose a demo payment method. Razorpay can replace this later."
        as="h1"
      />
      <div className="mt-10">
        <CheckoutForm />
      </div>
    </section>
  );
}
