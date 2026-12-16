import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { ProjectShowcase } from "@/components/marketing/project-showcase";
import { buttonVariants } from "@/components/ui/button";
import { projects } from "@/data/projects";

const description = "Conheça os projetos demonstrativos da VortexVision e veja como trabalhamos direção visual, estrutura e desenvolvimento web.";

export const metadata: Metadata = {
  title: "Portfólio",
  description,
  openGraph: { title: "Portfólio | VortexVision", description, locale: "pt_BR", type: "website" },
};

export default function PortfolioPage() {
  return (
    <>
      <header className="border-b">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4">
          <Link href="/" className="font-semibold tracking-tight">Vortex<span className="text-signal">Vision</span></Link>
          <Link href="/#portfolio" className={buttonVariants({ variant: "outline" })}>Voltar à homepage</Link>
        </Container>
      </header>
      <main>
        <Section className="vx-intro relative border-b">
          <div aria-hidden="true" className="vx-grid absolute inset-0 -z-10" />
          <Container>
            <div className="grid gap-5 lg:grid-cols-[1fr_.7fr] lg:items-end">
              <div>
                <p className="vx-label mb-4 text-signal">Portfólio VortexVision</p>
                <h1 className="vx-display wrap-anywhere">Projetos<br className="hidden sm:block" /> demonstrativos</h1>
              </div>
              <p className="max-w-md border-l pl-4 text-base leading-relaxed text-muted-foreground md:pl-6 md:text-lg">
                Duas propostas com identidades distintas, da apresentação de uma academia à experiência editorial de um restaurante japonês.
              </p>
            </div>
          </Container>
        </Section>
        <Section>
          <Container>
            <SectionHeading title="Explore as demonstrações" description="Abra cada projeto para ver a experiência em funcionamento." />
            <ProjectShowcase projects={projects} />
          </Container>
        </Section>
        <Section className="border-t bg-card/45">
          <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1">
            <SectionHeading title="Vamos conversar sobre seu projeto?" description="Conte o que você precisa para alinharmos o escopo do orçamento." />
            <Link href="/#contato" className={buttonVariants({ size: "lg" })}>Solicitar orçamento</Link>
          </Container>
        </Section>
      </main>
    </>
  );
}
