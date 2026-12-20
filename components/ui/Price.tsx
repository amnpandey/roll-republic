import { formatINR } from "@/lib/format";
import { cn } from "@/lib/cn";

export function Price({
  amount,
  className,
}: {
  amount: number;
  className?: string;
}) {
  return (
    <span className={cn("font-semibold tabular-nums", className)}>
      {formatINR(amount)}
    </span>
  );
}
