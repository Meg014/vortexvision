import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

type NavLink = { href: string; label: string };

export function Header({ homeHref, links, action }: {
  homeHref: string;
  links: readonly NavLink[];
  action?: NavLink;
}) {
  return (
    <header className="@container border-b bg-background/90">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-3">
        <Link href={homeHref} className="text-sm font-semibold tracking-tight">Vortex<span className="text-signal">Vision</span></Link>
        <nav aria-label="Navegação principal" className="order-last flex basis-full flex-wrap gap-4 text-xs text-muted-foreground @sm:order-none @sm:basis-auto">
          {links.map(({ href, label }) => <Link className="hover:text-foreground" key={href} href={href}>{label}</Link>)}
        </nav>
        {action && <Link href={action.href} className={buttonVariants({ size: "sm", variant: "outline" })}>{action.label}<ArrowUpRight /></Link>}
      </div>
    </header>
  );
}

export function Footer({ links }: { links: readonly NavLink[] }) {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t bg-background/90 px-4 py-3 text-xs text-muted-foreground">
      <span className="font-semibold text-foreground">VortexVision</span>
      <nav aria-label="Links do rodapé" className="flex flex-wrap gap-4">
        {links.map(({ href, label }) => <Link className="hover:text-foreground" key={href} href={href}>{label}</Link>)}
      </nav>
    </footer>
  );
}
