import Link from "next/link";
import { siteConfig } from "@/lib/seo";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3"
      aria-label={`${siteConfig.name} home`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-orange text-sm font-black tracking-tight text-white shadow-[0_8px_24px_rgba(255,90,31,0.35)] transition group-hover:-rotate-6">
        TR
      </span>
      {compact ? null : (
        <span className="leading-none">
          <span className="font-brand block text-[1.35rem] tracking-[0.08em] text-orange sm:text-[1.55rem]">
            Tumul&apos;s
          </span>
          <span className="font-brand mt-0.5 block text-[1.05rem] tracking-[0.18em] text-cream sm:text-[1.15rem]">
            Rolls Republic
          </span>
        </span>
      )}
    </Link>
  );
}
