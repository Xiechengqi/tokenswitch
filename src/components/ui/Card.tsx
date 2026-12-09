import { cn } from "@/lib/cn";

/* Warm-minimal surface: a hairline border on ivory, no elevation by default.
 * Hover deepens the edge slightly and lets the content, not the container,
 * carry the accent. */
export function Card({
  className,
  children,
  hover = false,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-6",
        hover &&
          "transition-[border-color,background-color] duration-[var(--dur-base)] ease-out hover:border-foreground/25 hover:bg-background",
        className,
      )}
    >
      {children}
    </div>
  );
}
