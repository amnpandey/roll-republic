import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { siteConfig } from "@/lib/seo";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/8 bg-charcoal-2">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-7 text-cream/65">
            {siteConfig.tagline} A global stuffed-flatbread kitchen wrapping
            Indian, Mexican, Asian and Mediterranean flavours for hungry cities.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
            Explore
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-cream/75">
            <Link href="/menu">Menu</Link>
            <Link href="/build">Roll builder</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
            Visit
          </p>
          <p className="mt-4 text-sm leading-7 text-cream/75">
            {siteConfig.address}
            <br />
            {siteConfig.phone}
            <br />
            {siteConfig.email}
          </p>
        </div>
      </div>
      <div className="border-t border-white/8 px-4 py-5 text-center text-xs text-cream/45">
        © 2026 Tumul&apos;s Rolls Republic. Demo storefront. Prices in INR.
      </div>
    </footer>
  );
}
