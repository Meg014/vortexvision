import Link from "next/link";
import { Activity, ArrowDown, ArrowUpRight, Box, Code2, Layers3, LayoutGrid, Monitor, Palette, Smartphone, Workflow } from "lucide-react";
import type { ReactNode } from "react";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { Footer, Header } from "@/components/layout/site-chrome";
import { CTASection, PricingCard, ProjectCard, ServiceCard } from "@/components/marketing/compositions";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { palette } from "@/data/design-system";
import { BadgeExample, ButtonExample, CardExample, FieldExample, InteractionExample } from "./examples";

const navigation = [
  { href: "#fundamentos", label: "Fundamentos", icon: Palette },
  { href: "#componentes", label: "Componentes", icon: Box },
  { href: "#composicoes", label: "Composições", icon: Layers3 },
  { href: "#layouts", label: "Layouts", icon: LayoutGrid },
  { href: "/design-system/motion", label: "Motion", icon: Activity },
];

function Example({ title, children, code }: { title: string; children: ReactNode; code: string }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl bg-card [border:var(--line)]">
      <h3 className="border-b px-5 py-3 text-sm font-semibold">{title}</h3>
      <div className="p-5">{children}</div>
      <details className="border-t bg-background/60 px-5 py-3 text-xs text-muted-foreground">
        <summary className="w-fit cursor-pointer hover:text-foreground">Ver código</summary>
        <pre className="mt-3 overflow-x-auto pb-1 text-accent-foreground"><code>{code}</code></pre>
      </details>
    </div>
  );
}

function Foundations() {
  return (
    <Section id="fundamentos">
      <SectionHeading eyebrow="Identidade" title="Fundamentos" description="Tokens de marca e de interface para manter consistência entre componentes, layouts e interações." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-6">
        {palette.map(({ name, token, hex }) => (
          <div key={token} className="overflow-hidden rounded-lg border bg-card">
            <div className="h-20 border-b" style={{ backgroundColor: `var(${token})` }} />
            <div className="space-y-0.5 px-3 py-2.5">
              <p className="text-sm font-medium">{name}</p>
              <p className="font-mono text-xs text-muted-foreground">{hex}</p>
              <p className="break-all font-mono text-[.65rem] text-muted-foreground">{token}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <p className="vx-label text-signal">Tipografia</p>
          <p className="vx-heading my-3">Precisão em cada detalhe</p>
          <p className="text-sm text-muted-foreground">Sans para leitura. Mono para códigos, medidas e rótulos técnicos.</p>
        </div>
        <dl className="grid grid-cols-2 gap-4 rounded-xl border bg-card p-5 text-sm">
          {[
            ["Espaçamento", "--space-unit · --gutter · --section-space"],
            ["Raio", "--radius · 12px"],
            ["Borda", "--line · 1px"],
            ["Sombras", "--elevation · --focus-glow"],
            ["Motion", "--duration-fast · 160ms"],
            ["Curva", "--ease-standard"],
          ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd className="mt-1 break-words font-mono text-[.68rem] text-muted-foreground">{value}</dd></div>)}
        </dl>
      </div>
    </Section>
  );
}

const previewLinks = [{ href: "#fundamentos", label: "Fundamentos" }, { href: "#componentes", label: "Componentes" }];

function LayoutPreview({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={`vx-layout-example @container mx-auto w-full overflow-hidden rounded-lg border bg-background ${mobile ? "max-w-[360px]" : "min-w-[32rem]"}`}>
      <Header homeHref="#topo" links={previewLinks} action={{ href: "#composicoes", label: "Explorar" }} />
      <Section className="py-5 @2xl:py-8">
        <Container className="px-4">
          <SectionHeading as="h3" title="Blocos de conteúdo" description="Uma seção com grade que responde à largura disponível." />
          <div className="vx-layout-cards">
            <ServiceCard title="Design" description="Identidade e interface." icon={Palette} />
            <ServiceCard title="Código" description="Implementação web." icon={Code2} />
            <ServiceCard title="Motion" description="Interações e movimento." icon={Activity} />
          </div>
        </Container>
      </Section>
      <Footer links={[{ href: "/design-system/motion", label: "Motion" }]} />
    </div>
  );
}

export function DesignSystem() {
  return (
    <div id="topo">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-card focus:p-3">Pular para o conteúdo</a>
      <header className="sticky top-0 z-20 flex min-h-16 flex-wrap items-center justify-between gap-x-4 border-b bg-background/95 px-5 backdrop-blur-md md:px-8">
        <Link href="/design-system" className="text-base font-semibold tracking-tight">Vortex<span className="text-signal">Vision</span></Link>
        <span className="hidden text-xs text-muted-foreground sm:inline">Biblioteca de design</span>
        <Link href="/design-system/motion" className={buttonVariants({ variant: "outline", size: "sm" })}>Motion lab <ArrowUpRight /></Link>
        <nav aria-label="Seções do catálogo" className="flex w-full flex-wrap gap-x-4 gap-y-2 py-2 text-xs text-muted-foreground md:hidden">
          {navigation.slice(0, -1).map(({ href, label }) => <a key={href} href={href} className="hover:text-foreground">{label}</a>)}
        </nav>
      </header>
      <div className="mx-auto grid max-w-[1600px] md:grid-cols-[198px_minmax(0,1fr)] lg:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="hidden border-r md:block">
          <nav aria-label="Seções do catálogo" className="sticky top-16 space-y-1 px-4 py-8">
            <a href="#topo" className="mb-5 flex items-center gap-2 rounded-md border bg-secondary px-3 py-2 text-sm font-semibold"><Layers3 size={15} className="text-signal" /> VORTEX UI</a>
            {navigation.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className="flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"><Icon size={16} />{label}</Link>
            ))}
          </nav>
        </aside>
        <main id="conteudo" className="min-w-0 px-5 pt-5 md:px-8 md:pt-8 xl:px-12">
          <div className="vx-intro relative rounded-2xl border px-5 py-10 sm:px-10 sm:py-14 lg:py-20">
            <div aria-hidden className="vx-grid pointer-events-none absolute inset-0 -z-10" />
            <div aria-hidden className="vx-orbit pointer-events-none absolute -right-[10%] top-1/2 -z-10 aspect-square w-[70%] -translate-y-1/2 opacity-70 sm:w-[62%]" />
            <p className="vx-label mb-4 text-signal">Design system da VortexVision</p>
            <h1 className="vx-display">VORTEX <span className="text-signal">UI</span></h1>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">Fundamentos, componentes e movimento para as experiências digitais da VortexVision.</p>
            <div className="mt-7 flex flex-wrap gap-2">
              <a href="#componentes" className={buttonVariants({ size: "lg" })}>Explorar componentes <ArrowDown /></a>
              <Link href="/design-system/motion" className={buttonVariants({ variant: "outline", size: "lg" })}>Ver protótipo <ArrowUpRight /></Link>
            </div>
          </div>
          <Foundations />
          <Section id="componentes" className="border-t">
            <SectionHeading eyebrow="Biblioteca" title="Componentes" description="Interaja com os componentes e abra os exemplos para consultar a marcação." />
            <div className="grid gap-4 xl:grid-cols-2">
              <Example title="Button" code={'<Button variant="outline">Ver detalhes</Button>'}><ButtonExample /></Example>
              <Example title="Badge" code={'<Badge variant="outline">Rascunho</Badge>'}><BadgeExample /></Example>
              <Example title="Card" code={'<Card size="sm">\n  <CardHeader><CardTitle>Projeto</CardTitle></CardHeader>\n</Card>'}><CardExample /></Example>
              <Example title="Input, Textarea e Select" code={'<label htmlFor="nome">Nome</label>\n<Input id="nome" />\n<Textarea aria-label="Mensagem" />\n<Select>\n  <SelectTrigger aria-label="Disciplina">\n    <SelectValue placeholder="Selecione" />\n  </SelectTrigger>\n  <SelectContent>\n    <SelectItem value="design">Design</SelectItem>\n  </SelectContent>\n</Select>'}><FieldExample /></Example>
              <Example title="Tabs, Accordion e Dialog" code={'<Tabs defaultValue="visao">\n  <TabsList aria-label="Projeto"><TabsTrigger value="visao">Visão</TabsTrigger></TabsList>\n  <TabsContent value="visao">Resumo</TabsContent>\n</Tabs>\n\n<Accordion>\n  <AccordionItem value="escopo">\n    <AccordionTrigger>Escopo</AccordionTrigger>\n    <AccordionContent>Pesquisa e protótipo.</AccordionContent>\n  </AccordionItem>\n</Accordion>\n\n<Dialog>\n  <DialogTrigger render={<Button />}>Abrir</DialogTrigger>\n  <DialogContent>\n    <DialogTitle>Revisar</DialogTitle>\n    <DialogDescription>Confira o protótipo.</DialogDescription>\n  </DialogContent>\n</Dialog>'}><InteractionExample /></Example>
            </div>
          </Section>
          <Section id="composicoes" className="border-t">
            <SectionHeading eyebrow="Padrões" title="Composições" description="Exemplos de serviço, projeto, plano e chamada para ação montados com os componentes do sistema." />
            <div className="mb-5 grid gap-4 lg:grid-cols-3">
              <ServiceCard title="Engenharia digital" description="Interfaces acessíveis e rápidas para experiências web." icon={Workflow} />
              <ProjectCard title="Projeto Atlas" description="Estudo conceitual de interface." category="Produto digital" artwork={<div aria-hidden className="vx-grid absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--violet),transparent_68%)]"><div className="vx-orbit absolute inset-0" /></div>} />
              <PricingCard title="Studio" description="Plano de exemplo" price="Sob consulta" features={["Direção de arte", "Biblioteca de componentes"]} action={{ href: "#layouts", label: "Ver layout" }} featured />
            </div>
            <CTASection title="Explore a identidade em movimento" description="Veja o fluxo de partículas e compare o modo animado com o estático." action={{ href: "/design-system/motion", label: "Abrir protótipo" }} />
          </Section>
          <Section id="layouts" className="border-t">
            <SectionHeading eyebrow="Responsividade" title="Layouts desktop e mobile" description="Header, Container, Section, SectionHeading e Footer em duas larguras. A grade responde ao espaço de cada prévia." />
            <div className="grid gap-5 2xl:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <p id="desktop-preview" className="vx-label mb-3 flex items-center gap-2 text-muted-foreground"><Monitor size={16} /> Desktop</p>
                <div role="region" aria-labelledby="desktop-preview" tabIndex={0} className="overflow-x-auto rounded-lg"><LayoutPreview /></div>
              </div>
              <div className="min-w-0"><p className="vx-label mb-3 flex items-center gap-2 text-muted-foreground"><Smartphone size={16} /> Mobile</p><LayoutPreview mobile /></div>
            </div>
          </Section>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t py-5 text-xs text-muted-foreground">
            <Badge variant="outline">VORTEX UI</Badge><a href="#topo" className="hover:text-foreground">Voltar ao topo</a>
          </div>
        </main>
      </div>
    </div>
  );
}
