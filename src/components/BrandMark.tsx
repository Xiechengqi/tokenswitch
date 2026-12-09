import { cn } from "@/lib/cn";

/** TokenSwitch profile mark, stored locally rather than hotlinked from X. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src="/tokenswitch-logo.svg"
      alt=""
      width={163}
      height={163}
      className={cn("h-7 w-7 shrink-0 rounded-full object-cover", className)}
      aria-hidden
    />
  );
}
