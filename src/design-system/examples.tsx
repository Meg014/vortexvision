"use client";

import { ArrowUpRight, CircleCheck, Plus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const disciplines = [{ value: "design", label: "Design" }, { value: "engenharia", label: "Engenharia" }];

export function ButtonExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Primário <ArrowUpRight /></Button>
      <Button variant="secondary">Secundário</Button>
      <Button variant="outline">Contorno</Button>
      <Button variant="ghost">Discreto</Button>
      <Button variant="destructive">Remover</Button>
      <Button variant="link">Link</Button>
      <Button size="icon" aria-label="Adicionar"><Plus /></Button>
      <Button disabled>Desabilitado</Button>
    </div>
  );
}

export function BadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge><CircleCheck aria-hidden /> Ativo</Badge>
      <Badge variant="secondary">Em análise</Badge>
      <Badge variant="outline">Rascunho</Badge>
      <Badge variant="destructive">Erro</Badge>
    </div>
  );
}

export function CardExample() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Card><CardHeader><CardTitle>Padrão</CardTitle><CardDescription>Superfície, título e descrição.</CardDescription></CardHeader><CardContent>Área de conteúdo</CardContent></Card>
      <Card size="sm"><CardHeader><CardTitle>Compacto</CardTitle><CardDescription>Menor espaçamento interno.</CardDescription></CardHeader><CardContent>Área de conteúdo</CardContent></Card>
    </div>
  );
}

export function FieldExample() {
  return (
    <div className="grid gap-4 text-sm sm:grid-cols-2">
      <div className="grid content-start gap-2"><label htmlFor="example-name">Nome</label><Input id="example-name" placeholder="Seu nome" /></div>
      <div className="grid content-start gap-2">
        <label id="example-discipline">Disciplina</label>
        <Select items={disciplines}>
          <SelectTrigger aria-labelledby="example-discipline" className="w-full"><SelectValue placeholder="Selecione" /></SelectTrigger>
          <SelectContent>{disciplines.map(({ value, label }) => <SelectItem value={value} key={value}>{label}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <div className="grid content-start gap-2"><label htmlFor="example-brief">Mensagem</label><Textarea id="example-brief" placeholder="Descreva a ideia" /></div>
      <div className="grid content-start gap-2"><label htmlFor="example-email">E-mail</label><Input id="example-email" type="email" defaultValue="vortex" aria-invalid="true" aria-describedby="example-email-error" /><p id="example-email-error" className="text-xs text-destructive">Digite um e-mail válido.</p></div>
    </div>
  );
}

export function InteractionExample() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Tabs defaultValue="overview">
        <TabsList variant="line" aria-label="Informações do projeto">
          <TabsTrigger value="overview">Visão geral</TabsTrigger><TabsTrigger value="details">Detalhes</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="py-3 text-sm text-muted-foreground">Visão geral de um projeto digital.</TabsContent>
        <TabsContent value="details" className="py-3 text-sm text-muted-foreground">Escopo, cronograma e entregas.</TabsContent>
      </Tabs>
      <Accordion>
        <AccordionItem value="scope"><AccordionTrigger>O que está incluído?</AccordionTrigger><AccordionContent>Pesquisa visual, protótipo e especificação dos componentes.</AccordionContent></AccordionItem>
        <AccordionItem value="delivery"><AccordionTrigger>Como são as entregas?</AccordionTrigger><AccordionContent>As entregas acontecem em etapas, com revisão a cada ciclo.</AccordionContent></AccordionItem>
      </Accordion>
      <Dialog>
        <DialogTrigger render={<Button variant="outline" className="justify-self-start" />}>Abrir diálogo</DialogTrigger>
        <DialogContent>
          <DialogHeader><DialogTitle>Revisar projeto</DialogTitle><DialogDescription>Confira os detalhes do protótipo antes de apresentar.</DialogDescription></DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
