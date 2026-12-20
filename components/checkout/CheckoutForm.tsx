"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/cart-store";
import { formatINR } from "@/lib/format";
import { createDemoOrderId, paymentMethods } from "@/lib/payments/demo";
import type { DemoOrder, PaymentMethod } from "@/types/checkout";

const ORDER_KEY = "roll-republic.last-order.v1";

export function CheckoutForm() {
  const { items, totals, hydrated, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [error, setError] = useState("");

  if (!hydrated) return <p className="text-cream/60">Preparing checkout…</p>;

  if (order) {
    return (
      <div className="rounded-[32px] bg-cream p-8 text-ink">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
          Demo order confirmed
        </p>
        <h2 className="font-display mt-3 text-4xl">Roll {order.id} is on the pass.</h2>
        <p className="mt-3 text-ink/70">
          This is a demo checkout. No payment was captured. A future Razorpay
          integration can replace this step without changing the cart.
        </p>
        <p className="mt-6 text-lg font-semibold">{formatINR(order.totals.total)}</p>
        <div className="mt-6">
          <Button href="/menu">Order another roll</Button>
        </div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="rounded-[32px] border border-dashed border-white/15 p-10 text-center">
        <h2 className="font-display text-3xl">Add a roll before checkout.</h2>
        <div className="mt-6">
          <Button href="/menu">Go to menu</Button>
        </div>
      </div>
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const customer = {
      name: String(form.get("name") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      address: String(form.get("address") ?? "").trim(),
      city: String(form.get("city") ?? "").trim(),
      pincode: String(form.get("pincode") ?? "").trim(),
      notes: String(form.get("notes") ?? "").trim(),
    };

    if (!customer.name || !customer.phone || !customer.address || !customer.city) {
      setError("Please fill name, phone, address and city.");
      return;
    }

    if (!/^\d{10}$/.test(customer.phone)) {
      setError("Enter a 10-digit Indian mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(customer.pincode)) {
      setError("Enter a 6-digit PIN code.");
      return;
    }

    const nextOrder: DemoOrder = {
      id: createDemoOrderId(),
      createdAt: new Date().toISOString(),
      customer,
      paymentMethod,
      items,
      totals,
    };

    window.localStorage.setItem(ORDER_KEY, JSON.stringify(nextOrder));
    clearCart();
    setOrder(nextOrder);
    setError("");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4 rounded-[32px] border border-white/8 bg-charcoal-2 p-6">
        <h2 className="font-display text-3xl">Delivery details</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field name="name" label="Full name" required />
          <Field name="phone" label="Mobile number" required />
          <Field name="email" label="Email" type="email" />
          <Field name="city" label="City" required />
        </div>
        <Field name="address" label="Street address" required />
        <Field name="pincode" label="PIN code" required />
        <label className="block text-sm">
          Notes
          <textarea
            name="notes"
            rows={3}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-charcoal px-4 py-3"
          />
        </label>

        <fieldset className="pt-2">
          <legend className="font-display text-2xl">Payment</legend>
          <div className="mt-4 grid gap-3">
            {paymentMethods.map((method) => (
              <label
                key={method.id}
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 ${
                  paymentMethod === method.id
                    ? "border-orange bg-orange/10"
                    : "border-white/10"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === method.id}
                  onChange={() => setPaymentMethod(method.id)}
                />
                <span>
                  <span className="block font-semibold">{method.label}</span>
                  <span className="text-sm text-cream/55">{method.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {error ? <p className="text-sm text-orange">{error}</p> : null}
        <Button type="submit">Place demo order · {formatINR(totals.total)}</Button>
      </div>

      <aside className="h-fit rounded-[32px] bg-cream p-6 text-ink">
        <h2 className="font-display text-3xl">Ticket</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((item) => (
            <li key={item.lineId} className="flex justify-between gap-3">
              <span>
                {item.quantity} × {item.name}
              </span>
              <span>{formatINR(item.unitPrice * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex justify-between border-t border-ink/10 pt-4 font-semibold">
          <span>Total</span>
          <span>{formatINR(totals.total)}</span>
        </p>
      </aside>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-charcoal px-4"
      />
    </label>
  );
}
