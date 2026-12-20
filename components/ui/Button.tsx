import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "ghost" | "cream";
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
};

const variants = {
  primary:
    "bg-orange text-white hover:bg-orange-deep shadow-[0_10px_30px_rgba(255,90,31,0.28)]",
  secondary:
    "border border-cream/20 bg-transparent text-cream hover:border-orange hover:text-orange",
  ghost: "bg-transparent text-cream hover:text-orange",
  cream: "bg-cream text-ink hover:bg-white",
};

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className,
  disabled,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition duration-300 disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
