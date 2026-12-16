import Link from "next/link";
import { ArrowUpRight, Check, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Content = { title: string; description: string };
type Action = { href: string; label: string };

export function CTASection({ title, description, action }: Content & { action: Action }) {
  return (
    <Section className="vx-intro rounded-xl border">
      <Container>
        <SectionHeading title={title} description={description} />
        <Link href={action.href} className={buttonVariants()}>{action.label}<ArrowUpRight /></Link>
      </Container>
    </Section>
  );
}

export function ServiceCard({ title, description, icon: Icon, href }: Content & { icon: LucideIcon; href?: string }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <span className="mb-2 grid size-10 place-items-center rounded-lg border bg-accent text-signal"><Icon size={18} aria-hidden /></span>
        <h3 className="font-semibold">{title}</h3>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {href && (
        <CardFooter className="mt-auto">
          <Link href={href} aria-label={`Ver planos de ${title}`} className={buttonVariants({ variant: "outline" })}>Ver planos</Link>
        </CardFooter>
      )}
    </Card>
  );
}

export function ProjectCard({ title, description, category, artwork, status, footer, className, artworkClassName }: Content & {
  category: string;
  artwork: ReactNode;
  status?: string;
  footer?: ReactNode;
  className?: string;
  artworkClassName?: string;
}) {
  return (
    <Card className={cn("h-full pt-0", className)}>
      <div className={cn("relative aspect-[2/1] overflow-hidden border-b bg-secondary", artworkClassName)}>{artwork}</div>
      <CardHeader>
        {status ? (
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{category}</Badge>
            <Badge variant="secondary">{status}</Badge>
          </div>
        ) : <Badge variant="outline">{category}</Badge>}
        <h3 className="font-semibold">{title}</h3>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {footer && <CardFooter className="mt-auto">{footer}</CardFooter>}
    </Card>
  );
}

export function PricingCard({ title, description, price, features, action, secondaryAction, featured = false }: Content & {
  price?: string;
  features: readonly string[];
  action: Action;
  secondaryAction?: Action;
  featured?: boolean;
}) {
  return (
    <Card className={cn("h-full", featured && "shadow-glow ring-signal/45")}>
      <CardHeader>
        <h3 className="font-semibold">{title}</h3>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {price && <p className="mb-3 text-xl font-semibold tracking-tight">{price}</p>}
        <ul className="space-y-2 text-xs text-muted-foreground">
          {features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check size={14} className="shrink-0 text-signal" aria-hidden />{feature}</li>)}
        </ul>
      </CardContent>
      <CardFooter className={cn("mt-auto", secondaryAction && "flex-wrap gap-2")}>
        <Link href={action.href} className={buttonVariants({ variant: featured ? "default" : "outline" })}>{action.label}<ArrowUpRight /></Link>
        {secondaryAction && (
          <Link href={secondaryAction.href} aria-label={`${secondaryAction.label} para ${title}`}
            className={buttonVariants({ variant: "ghost" })}>{secondaryAction.label}</Link>
        )}
      </CardFooter>
    </Card>
  );
}
