import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-[var(--gutter)]", className)} {...props} />;
}

export function Section({ className, ...props }: ComponentPropsWithoutRef<"section">) {
  return <section className={cn("scroll-mt-28 py-[var(--section-space)] md:scroll-mt-20", className)} {...props} />;
}

export function SectionHeading({ as: Heading = "h2", eyebrow, title, description }: {
  as?: "h1" | "h2" | "h3";
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-7 space-y-2.5">
      {eyebrow && <p className="vx-label text-signal">{eyebrow}</p>}
      <Heading className={Heading === "h1" ? "vx-display" : "vx-heading"}>{title}</Heading>
      {description && <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}
