"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/cn";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/build", label: "Build a Roll" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { totals, hydrated } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-charcoal/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide transition hover:text-orange",
                pathname === link.href ? "text-orange" : "text-cream/80",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className="relative grid h-11 w-11 place-items-center rounded-full border border-white/10 text-cream transition hover:border-orange hover:text-orange"
            aria-label={`Cart, ${hydrated ? totals.itemCount : 0} ${
              hydrated && totals.itemCount === 1 ? "item" : "items"
            }`}
          >
            <ShoppingBag size={18} />
            {hydrated && totals.itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-orange px-1 text-[10px] font-bold text-white">
                {totals.itemCount}
              </span>
            ) : null}
          </Link>
          <div className="hidden sm:block">
            <Button href="/menu">Order now</Button>
          </div>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/8 px-4 py-4 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl bg-white/4 px-4 py-3 text-cream"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button href="/menu" className="w-full">
              Order now
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
