import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { Footer } from "@/components/layout/site-chrome";
import { ContactBrief, ProjectBrief } from "@/components/marketing/project-brief";
import { buttonVariants } from "@/components/ui/button";
import { briefServices, planNames } from "@/data/services";

const description = "Conte o que você quer construir e prepare sua solicitação de orçamento para a VortexVision pelo WhatsApp.";
export const metadata: Metadata = {
  title: "Orçamento e contato",
  description,
  openGraph: { title: "Orçamento e contato | VortexVision", description, locale: "pt_BR", type: "website" },
};

export default function ContactPage() {
  const options = { services: briefServices, plans: planNames };

  return (
    <>
      <header className="border-b">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4">
          <Link href="/" className="font-semibold tracking-tight">Vortex<span className="text-signal">Vision</span></Link>
          <Link href="/#servicos" className={buttonVariants({ variant: "outline" })}>Explorar serviços</Link>
        </Container>
      </header>
      <main>
        <Section className="vx-intro relative border-b">
          <div aria-hidden="true" className="vx-grid absolute inset-0 -z-10" />
          <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="lg:pt-7">
              <p className="vx-label mb-5 text-signal">Contato</p>
              <h1 className="vx-display max-w-[12ch] text-balance">Vamos falar sobre seu projeto?</h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                Conte o que você quer construir e qual problema precisa resolver. A VortexVision usa esse contexto para alinhar o escopo da proposta.
              </p>
            </div>
            <div className="min-w-0 rounded-2xl border bg-card p-5 shadow-elevation sm:p-8">
              <SectionHeading title="Solicitar orçamento" description="Todos os campos são obrigatórios. Inclua apenas os dados de contato que deseja compartilhar." />
              <Suspense fallback={<ProjectBrief {...options} />}>
                <ContactBrief {...options} />
              </Suspense>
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
