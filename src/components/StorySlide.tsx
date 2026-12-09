import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/* Full-viewport story slide. Scroll snapping stays native and proximity-based;
 * there is no scroll-jacking, wheel hijacking, or hidden nested scrollbox. */
export function StorySlide({
  id,
  src,
  alt,
  align = "left",
  objectPosition = "center center",
  children,
}: {
  id?: string;
  src: string;
  alt: string;
  align?: "left" | "right";
  objectPosition?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="home-slide relative isolate flex min-h-svh items-center overflow-hidden border-b border-border/60"
    >
      <img
        src={src}
        alt={alt}
        width={1200}
        height={800}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition }}
      />
      {/* Mobile gets a stronger quiet veil; desktop keeps the watercolor visible. */}
      <div aria-hidden className="absolute inset-0 bg-background/35 lg:bg-background/0" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,249,245,0.72)_0%,rgba(250,249,245,0.28)_38%,rgba(250,249,245,0)_62%)] lg:hidden"
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0",
          align === "left"
            ? "bg-[linear-gradient(90deg,rgba(250,249,245,0.90)_0%,rgba(250,249,245,0.68)_34%,rgba(250,249,245,0.20)_64%,rgba(250,249,245,0.04)_100%)]"
            : "bg-[linear-gradient(270deg,rgba(250,249,245,0.90)_0%,rgba(250,249,245,0.68)_34%,rgba(250,249,245,0.20)_64%,rgba(250,249,245,0.04)_100%)]",
        )}
      />

      <div className="relative z-10 mx-auto w-full max-w-[var(--container)] px-4 py-16 sm:px-6 sm:py-20">
        {children}
      </div>
    </section>
  );
}
