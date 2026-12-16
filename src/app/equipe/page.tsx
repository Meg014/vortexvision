import type { Metadata } from "next";
import Link from "next/link";
import { AppWindow, Braces, Layers3, MessageCircle, Workflow } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { Footer } from "@/components/layout/site-chrome";
import { FounderPortrait } from "@/components/marketing/founder-portrait";
import { ServiceCard } from "@/components/marketing/compositions";
import { buttonVariants } from "@/components/ui/button";
import { founder } from "@/data/team";
import styles from "./team.module.css";

const description = "Conheça a fundadora, a visão e as especialidades da VortexVision em desenvolvimento web e design de interfaces.";

export const metadata: Metadata = {
  title: "Nossa equipe",
  description,
  openGraph: { title: "Nossa equipe | VortexVision", description, locale: "pt_BR", type: "website" },
};

const whatsapp = "https://wa.me/5561982559528?text=" + encodeURIComponent("Olá, VortexVision! Gostaria de conversar sobre um novo projeto.");

const specialties = [
  { title: "Desenvolvimento web", description: "Sites responsivos com estrutura clara e desenvolvimento alinhado ao conteúdo.", icon: Braces },
  { title: "Sistemas sob medida", description: "Aplicações organizadas em torno dos fluxos, dos dados e das pessoas que os utilizam.", icon: Workflow },
  { title: "Interfaces", description: "Design de telas e componentes para orientar o uso e dar consistência ao produto.", icon: Layers3 },
  { title: "Soluções digitais", description: "Escolha de recursos e integrações a partir das necessidades e do escopo do projeto.", icon: AppWindow },
];

const values = [
  { title: "Clareza", text: "Explicar escolhas, limites e prioridades ao longo do projeto." },
  { title: "Coerência", text: "Tratar identidade, conteúdo e implementação como partes da mesma experiência." },
  { title: "Evolução", text: "Criar uma base que possa ser entendida, mantida e ampliada." },
];

export default function TeamPage() {
  return (
    <>
      <header className="border-b">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4">
          <Link href="/" className="font-semibold tracking-tight">Vortex<span className="text-signal">Vision</span></Link>
          <Link href="/#equipe" className={buttonVariants({ variant: "outline" })}>Voltar à homepage</Link>
        </Container>
      </header>
      <main>
        <Section className={styles.hero} aria-labelledby="team-title">
          <div aria-hidden="true" className={styles.grid} />
          <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
            <div className={styles.enter}>
              <p className="vx-label mb-5 text-signal">Nossa equipe</p>
              <h1 id="team-title" className={styles.title}>Por trás da <span>VortexVision</span></h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{founder.biography}</p>
              <div className="mt-8 border-l border-signal/55 pl-4">
                {founder.name && <p className="mb-1 text-xl font-medium">{founder.name}</p>}
                <p className="text-sm font-medium text-foreground">{founder.role}</p>
              </div>
            </div>
            <div className={styles.portraitEntry}><FounderPortrait member={founder} /></div>
          </Container>
        </Section>

        <Section className="border-y bg-card/40">
          <Container className="grid gap-4 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
            <SectionHeading eyebrow="Trajetória e propósito" title="Da ideia à construção" />
            <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
              <p>A atuação da fundadora na VortexVision passa por entender o problema, organizar a experiência e levar o desenho da interface até a implementação.</p>
              <p>A proposta da VortexVision é aproximar direção visual e engenharia para que cada projeto tenha uma identidade própria e funcione bem no uso diário.</p>
            </div>
          </Container>
        </Section>

        <Section>
          <Container>
            <SectionHeading title="Especialidades" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {specialties.map((specialty) => <ServiceCard key={specialty.title} {...specialty} />)}
            </div>
          </Container>
        </Section>

        <Section className="border-y bg-card/40">
          <Container>
            <SectionHeading eyebrow="Valores e visão" title="Como pensamos o trabalho" description="Nossa visão é criar experiências digitais que sejam claras para quem usa e sustentáveis para quem precisa mantê-las." />
            <dl className="grid gap-6 sm:grid-cols-3">
              {values.map(({ title, text }) => (
                <div key={title} className="border-t pt-4">
                  <dt className="font-semibold text-foreground">{title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>

        <Section>
          <Container>
            <div className="vx-intro rounded-2xl border p-6 sm:p-10">
              <SectionHeading title="Vamos iniciar um projeto?" description="Conte o contexto e o que você gostaria de construir para alinharmos o primeiro passo." />
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "lg" })}>
                <MessageCircle aria-hidden="true" /> Iniciar projeto no WhatsApp<span className="sr-only"> (nova aba)</span>
              </a>
            </div>
          </Container>
        </Section>
      </main>
      <Container>
        <Footer links={[{ href: "/", label: "Homepage" }, { href: "/#servicos", label: "Serviços" }, { href: "/portfolio", label: "Portfólio" }]} />
      </Container>
    </>
  );
}
