import type { Metadata } from "next";
import Link from "next/link";
import { EditorialArt } from "./editorial-art";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { ServiceCard } from "@/components/marketing/compositions";
import { HeroMotion } from "@/components/motion/hero-motion";
import { buttonVariants } from "@/components/ui/button";
import { ProjectBrief } from "@/components/marketing/project-brief";
import { ProjectShowcase } from "@/components/marketing/project-showcase";
import { FounderPortrait } from "@/components/marketing/founder-portrait";
import { projects } from "@/data/projects";
import { founder } from "@/data/team";
import { briefServices, planNames, serviceHref, services } from "@/data/services";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: { absolute: "VortexVision | Design e desenvolvimento digital" },
  description: "A VortexVision cria sites, interfaces e sistemas digitais com identidade, clareza e presença.",
};

const navigation = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#processo", label: "Processo" },
];

const steps = [
  { title: "Entender", description: "Alinhamos contexto, público e objetivos para definir o que o projeto precisa resolver." },
  { title: "Desenhar", description: "Traduzimos a estratégia em direção visual, estrutura de conteúdo e protótipos." },
  { title: "Construir", description: "Implementamos, testamos em diferentes telas e refinamos a experiência para a entrega." },
];

export default function Home() {
  return (
    <div id="inicio" className={styles.home}>
      <a className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-card focus:p-3" href="#conteudo">Pular para o conteúdo</a>
      <header className={styles.header}>
        <Container>
          <div className={styles.headerInner}>
            <a href="#inicio" className={styles.wordmark} aria-label="VortexVision, início">Vortex<span>Vision</span></a>
            <nav aria-label="Navegação principal" className="order-last flex w-full justify-between gap-4 text-sm text-muted-foreground sm:order-none sm:w-auto sm:justify-start sm:gap-8">
              {navigation.map(({ href, label }) => <a key={href} href={href} className="transition-colors hover:text-foreground">{label}</a>)}
            </nav>
            <Link href="/contato" className={buttonVariants({ variant: "outline", className: "rounded-full" })}>Contato</Link>
          </div>
        </Container>
      </header>

      <main id="conteudo">
        <section className={styles.hero} aria-labelledby="hero-title">
          <Container className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Design e desenvolvimento digital</p>
              <h1 id="hero-title" className={styles.headline}>Do conceito&nbsp;à <span>experiência digital.</span></h1>
              <p className={styles.lead}>Criamos sites, interfaces e sistemas digitais com identidade, clareza e presença.</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href="#contato" className={buttonVariants({ size: "lg", className: "px-5" })}>Falar sobre meu projeto</a>
                <a href="#servicos" className={buttonVariants({ variant: "outline", size: "lg", className: styles.secondaryAction })}>Conhecer serviços</a>
              </div>
            </div>
          </Container>
          <HeroMotion networkClassName={styles.network} artClassName={styles.heroArt} />
        </section>

        <Section id="servicos" className="border-y bg-card/65">
          <Container>
            <SectionHeading eyebrow="Serviços" title="O que podemos criar juntos" description="Da primeira página a um produto digital completo, design e engenharia trabalham na mesma direção." />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {services.map(({ slug, title, description, icon }) => <ServiceCard key={slug} title={title} description={description} icon={icon} href={serviceHref(slug)} />)}
            </div>
          </Container>
        </Section>

        <Section id="sobre">
          <Container className="grid items-center gap-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading eyebrow="Sobre a VortexVision" title="Identidade que se sustenta em cada tela" />
              <p className="max-w-xl leading-relaxed text-muted-foreground">Uma experiência digital começa pela forma como as pessoas encontram, entendem e usam o que você oferece. Unimos direção visual, estrutura e tecnologia para levar essa intenção do primeiro contato aos detalhes da interface.</p>
            </div>
            <EditorialArt />
          </Container>
        </Section>

        <Section id="portfolio" className="border-t bg-card/35">
          <Container>
            <div className="mb-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
              <SectionHeading title="Projetos em destaque" />
              <Link href="/portfolio" className={buttonVariants({ variant: "outline" })}>Ver portfólio completo</Link>
            </div>
            <ProjectShowcase projects={projects} />
          </Container>
        </Section>

        <Section id="processo" className="border-y bg-card/45">
          <Container>
            <SectionHeading eyebrow="Processo" title="Como o projeto ganha forma" />
            <ol className={styles.steps}>
              {steps.map(({ title, description }, index) => (
                <li key={title}>
                  <span aria-hidden="true" className={styles.stepIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mb-2 text-xl font-medium">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{description}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        <Section id="equipe">
          <Container>
            <div className="vx-intro relative grid items-center gap-7 rounded-2xl border p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,16.25rem)] sm:p-8 lg:gap-12 lg:p-10">
              <div aria-hidden="true" className="vx-grid absolute inset-0 -z-10" />
              <div>
                <SectionHeading eyebrow="Nossa equipe" title="Quem está por trás da VortexVision" />
                <p className="max-w-xl leading-relaxed text-muted-foreground">{founder.biography}</p>
                <Link href="/equipe" className={buttonVariants({ variant: "outline", className: "mt-5" })}>Conhecer a fundadora</Link>
              </div>
              <FounderPortrait member={founder} compact />
            </div>
          </Container>
        </Section>

        <Section id="contato">
          <Container>
            <div className={styles.contact}>
              <div>
                <SectionHeading eyebrow="Contato" title="Conte o que você quer construir" />
                <p className="max-w-md leading-relaxed text-muted-foreground">Compartilhe o contexto, o desafio e o que você gostaria de alcançar. Esses detalhes ajudam a definir o primeiro passo.</p>
              </div>
              <ProjectBrief services={briefServices} plans={planNames} />
            </div>
          </Container>
        </Section>
      </main>

      <footer className="border-t">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-6">
          <a href="#inicio" className={styles.wordmark}>Vortex<span>Vision</span></a>
          <a href="#inicio" className="text-sm text-muted-foreground hover:text-foreground">Voltar ao início</a>
        </Container>
      </footer>
    </div>
  );
}
