import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { PricingCard, ServiceCard } from "@/components/marketing/compositions";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { briefHref, planNames, quoteHref, serviceHref, services, type CommercialService } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function resolveService(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: PageProps<"/servicos/[slug]">): Promise<Metadata> {
  const { title, description } = await resolveService(params);
  return { title, description, openGraph: { title: `${title} | VortexVision`, description, locale: "pt_BR", type: "website" } };
}

const process = [
  { title: "Apresente o contexto", description: "Escolha um plano e envie seu objetivo pelo WhatsApp. Inclua as informações que já tiver sobre o projeto." },
  { title: "Alinhe o escopo", description: "Revisamos as necessidades, os entregáveis e os limites para definir o nível de escopo adequado." },
  { title: "Revise a proposta", description: "A proposta reúne o escopo e as condições comerciais. A contratação começa após o aceite." },
];

function PlanComparison({ service }: { service: CommercialService }) {
  return (
    <Section id="planos" className="border-y bg-card/40">
      <Container>
        <SectionHeading eyebrow="Planos" title="Compare START, PRIME e ULTRA" description={service.monthly
          ? "Os três níveis correspondem a planos mensais. Escopo e condições finais são confirmados em proposta."
          : "START, PRIME e ULTRA são níveis de escopo por projeto. Escopo e condições finais são confirmados em proposta."} />
        <div className="grid gap-4 md:grid-cols-3">
          {planNames.map((plan, index) => (
            <PricingCard key={plan} title={plan} description={service.summaries[index]}
              features={service.comparison.slice(0, 2).map(({ label, values }) => `${label} — ${values[index]}`)}
              action={{ label: `Orçar ${plan} no WhatsApp`, href: quoteHref(service, plan) }}
              secondaryAction={{ label: "Preencher briefing", href: briefHref(service, plan) }} featured={plan === "PRIME"} />
          ))}
        </div>
        <div className="mt-6 overflow-x-auto rounded-xl border bg-background/70" role="region" aria-label="Comparativo de escopo com rolagem horizontal" tabIndex={0}>
          <table className="w-full min-w-[39rem] table-fixed border-collapse text-left text-sm">
            <caption className="sr-only">Entregáveis e limites por plano</caption>
            <thead className="bg-secondary/55 text-foreground">
              <tr>
                <th scope="col" className="px-4 py-3">Escopo</th>
                {planNames.map((plan) => <th key={plan} scope="col" className="px-4 py-3">{plan}</th>)}
              </tr>
            </thead>
            <tbody>
              {service.comparison.map(({ label, values }) => (
                <tr key={label} className="border-t align-top">
                  <th scope="row" className="px-4 py-3 font-medium">{label}</th>
                  {values.map((value, index) => <td key={planNames[index]} className="px-4 py-3 text-muted-foreground">{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </Section>
  );
}

export default async function ServicePage({ params }: PageProps<"/servicos/[slug]">) {
  const service = await resolveService(params);
  const { title, description, icon: Icon } = service;
  const related = services.filter(({ slug }) => slug !== service.slug);

  return (
    <>
      <header className="border-b bg-background">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4">
          <Link href="/" className="font-semibold tracking-tight">Vortex<span className="text-signal">Vision</span></Link>
          <Link href="/#servicos" className={buttonVariants({ variant: "outline" })}>Todos os serviços</Link>
        </Container>
      </header>
      <main>
        <Section className="vx-intro relative border-b">
          <div aria-hidden className="vx-grid absolute inset-0 -z-10" />
          <Container>
            <nav aria-label="Localização no site" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground">Início</Link>
              <ChevronRight size={14} aria-hidden />
              <Link href="/#servicos" className="hover:text-foreground">Serviços</Link>
              <ChevronRight size={14} aria-hidden />
              <span aria-current="page" className="text-foreground">{title}</span>
            </nav>
            <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,25rem)]">
              <div>
                <Badge variant="outline" className="mb-5 text-accent-foreground">{service.monthly ? "Acompanhamento mensal" : "Projetos sob proposta"}</Badge>
                <h1 className="vx-display max-w-[12ch] text-balance">{title}</h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
                <a href="#planos" className={buttonVariants({ size: "lg", className: "mt-7" })}>Comparar planos</a>
              </div>
              <div className="rounded-2xl border bg-background/70 p-5 shadow-elevation sm:p-7">
                <div className="mb-4 grid size-11 place-items-center rounded-lg border bg-accent text-signal"><Icon size={22} aria-hidden /></div>
                <h2 className="mb-2 text-lg font-medium">Como o serviço funciona</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.introduction}</p>
                <ul className="mt-4 space-y-2 border-t pt-4 text-sm">
                  {service.benefits.map((benefit) => <li key={benefit} className="flex items-start gap-2"><Check size={16} aria-hidden className="mt-0.5 shrink-0 text-signal" />{benefit}</li>)}
                </ul>
              </div>
            </div>
          </Container>
        </Section>

        <PlanComparison service={service} />

        <Section>
          <Container className="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-14">
            <SectionHeading eyebrow="Escopo" title="O que entra na proposta" />
            <div className="divide-y rounded-xl border bg-card px-5 sm:px-7">
              {service.scope.map(({ title, description }) => <div className="py-5" key={title}><h3 className="font-medium">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p></div>)}
              <div className="py-5">
                <h3 className="font-medium">Ajustes e novas funcionalidades</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Ajustes refinam o que já foi aprovado e seguem os limites contratados. Novas páginas, fluxos, integrações ou funcionalidades são avaliados à parte quando ampliam o escopo.</p>
              </div>
            </div>
          </Container>
        </Section>

        <Section className="border-y bg-card/40">
          <Container>
            <SectionHeading eyebrow="Contratação" title="Do primeiro contato à proposta" />
            <ol className="grid gap-6 md:grid-cols-3">
              {process.map(({ title, description }, index) => (
                <li key={title} className="border-t pt-4">
                  <span className="vx-label mb-3 block text-signal" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        <Section>
          <Container className="grid gap-5 lg:grid-cols-[.7fr_1.3fr] lg:gap-14">
            <SectionHeading title="Perguntas frequentes" />
            <Accordion className="rounded-xl border bg-card px-5 sm:px-7">
              {[...service.faq, {
                question: "O que acontece depois do contato pelo WhatsApp?",
                answer: "Confirmamos o contexto e os detalhes do serviço para preparar uma proposta. O envio da mensagem não inicia uma contratação.",
              }].map(({ question, answer }) => (
                <AccordionItem key={question} value={question}>
                  <AccordionTrigger>{question}</AccordionTrigger>
                  <AccordionContent>{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Container>
        </Section>

        <Section className="border-t bg-card/35">
          <Container>
            <SectionHeading title="Explore outros serviços" />
            <div className="grid gap-4 md:grid-cols-3">
              {related.map(({ slug, title, description, icon }) => <ServiceCard key={slug} title={title} description={description} icon={icon} href={serviceHref(slug)} />)}
            </div>
          </Container>
        </Section>
      </main>
      <footer className="border-t">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-6">
          <span className="font-semibold">VortexVision</span>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">Voltar à homepage</Link>
        </Container>
      </footer>
    </>
  );
}
