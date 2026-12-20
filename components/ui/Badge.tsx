import { cn } from "@/lib/cn";

export function Badge({
  children,
  tone = "cream",
}: {
  children: React.ReactNode;
  tone?: "cream" | "orange" | "veg" | "nonveg";
}) {
  const tones = {
    cream: "bg-cream/10 text-cream",
    orange: "bg-orange text-white",
    veg: "bg-emerald-500/15 text-emerald-300",
    nonveg: "bg-rose-500/15 text-rose-300",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}
