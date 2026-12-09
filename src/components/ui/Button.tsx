import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

/* Claude-style product controls: compact 8px radius, near-black primary,
 * quiet bordered secondary, no coloured button fill. Motion stays limited to
 * colour — the control should feel calm rather than springy. */
const base =
  "group inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium " +
  "transition-[background-color,border-color,color] duration-[var(--dur-fast)] ease-out " +
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground " +
  "aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed aria-disabled:border-border aria-disabled:bg-muted aria-disabled:text-muted-foreground";

const variants: Record<Variant, string> = {
  primary:
    "border border-transparent bg-foreground text-background hover:bg-[#353531]",
  secondary:
    "border border-border bg-transparent text-foreground hover:border-foreground/25 hover:bg-muted/60",
  ghost:
    "border border-transparent text-muted-foreground hover:bg-muted/70 hover:text-foreground",
};

export function Button({
  href,
  external,
  variant = "primary",
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  href?: string;
  external?: boolean;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
