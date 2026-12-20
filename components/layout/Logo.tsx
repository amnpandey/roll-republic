import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Roll Republic home">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-orange text-sm font-black tracking-tight text-white shadow-[0_8px_24px_rgba(255,90,31,0.35)] transition group-hover:rotate-6">
        RR
      </span>
      {compact ? null : (
        <span className="leading-tight">
          <span className="font-display block text-lg text-cream">Roll Republic</span>
          <span className="block text-[10px] uppercase tracking-[0.22em] text-cream/55">
            Wrap the World
          </span>
        </span>
      )}
    </Link>
  );
}
