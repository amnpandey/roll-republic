"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setError("Please complete name, email and message.");
      return;
    }

    setError("");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-[32px] bg-cream p-8 text-ink">
        <h2 className="font-display text-3xl">Message received.</h2>
        <p className="mt-3 text-ink/70">
          This demo form does not send email yet. A backend inbox can be wired
          here later.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-[32px] border border-white/8 bg-charcoal-2 p-6"
    >
      <label className="block text-sm">
        Name
        <input
          name="name"
          className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-charcoal px-4"
        />
      </label>
      <label className="block text-sm">
        Email
        <input
          name="email"
          type="email"
          className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-charcoal px-4"
        />
      </label>
      <label className="block text-sm">
        Message
        <textarea
          name="message"
          rows={5}
          className="mt-2 w-full rounded-2xl border border-white/10 bg-charcoal px-4 py-3"
        />
      </label>
      {error ? <p className="text-sm text-orange">{error}</p> : null}
      <Button type="submit">Send message</Button>
    </form>
  );
}
