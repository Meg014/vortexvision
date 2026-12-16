"use client";

import { useId, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { whatsappHref } from "@/lib/whatsapp";

type BriefOptions = {
  services: readonly { value: string; label: string }[];
  plans: readonly string[];
};

const limits = { name: 100, contact: 120, brief: 1200 };
const fields = ["name", "contact", "service", "plan", "brief"] as const;
type Field = (typeof fields)[number];
type Errors = Partial<Record<Field, string>>;

export function ContactBrief(options: BriefOptions) {
  const params = useSearchParams();
  const service = params.get("servico");
  const plan = params.get("plano");
  const initialService = options.services.some(({ value }) => value === service) ? service : null;
  const initialPlan = plan && options.plans.includes(plan) ? plan : null;
  return <ProjectBrief key={`${initialService}:${initialPlan}`} {...options} initialService={initialService} initialPlan={initialPlan} />;
}

export function ProjectBrief({ services, plans, initialService = null, initialPlan = null }: BriefOptions & {
  initialService?: string | null;
  initialPlan?: string | null;
}) {
  const id = useId();
  const [service, setService] = useState(initialService);
  const [plan, setPlan] = useState(initialPlan);
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<string | null>(null);

  const fieldId = (field: Field) => `${id}-${field}`;
  const fieldProps = (field: Field) => ({
    id: fieldId(field),
    "aria-invalid": errors[field] ? true as const : undefined,
    "aria-describedby": [field === "contact" ? `${id}-contact-help` : null, errors[field] ? `${fieldId(field)}-error` : null].filter(Boolean).join(" ") || undefined,
  });

  const errorMessage = (field: Field) => errors[field] && (
    <p id={`${fieldId(field)}-error`} className="text-sm text-destructive">{errors[field]}</p>
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const brief = String(data.get("brief") ?? "").trim();
    const selectedService = services.find(({ value }) => value === service);
    const nextErrors: Errors = {};

    if (!name || name.length > limits.name) nextErrors.name = `Informe seu nome em até ${limits.name} caracteres.`;
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const phone = /^\+?[\d\s().-]+$/.test(contact) && /^\d{8,15}$/.test(contact.replace(/\D/g, ""));
    if ((!email && !phone) || contact.length > limits.contact) nextErrors.contact = "Informe um e-mail ou telefone válido.";
    if (!selectedService) nextErrors.service = "Selecione o serviço.";
    if (!plan || !plans.includes(plan)) nextErrors.plan = "Selecione o plano.";
    if (!brief || brief.length > limits.brief) nextErrors.brief = `Descreva o projeto em até ${limits.brief} caracteres.`;

    setErrors(nextErrors);
    const firstInvalid = fields.find((field) => nextErrors[field]);
    if (firstInvalid || !selectedService || !plan) {
      setDraft(null);
      if (firstInvalid) requestAnimationFrame(() => document.getElementById(fieldId(firstInvalid))?.focus());
      return;
    }

    const message = [
      "Olá, VortexVision! Gostaria de solicitar um orçamento.",
      "",
      `Nome: ${name}`,
      `Contato: ${contact}`,
      `Serviço: ${selectedService.label}`,
      `Plano: ${plan}`,
      "",
      "Descrição do projeto:",
      brief,
    ].join("\n");
    const url = whatsappHref(message);
    setDraft(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form method="post" noValidate onSubmit={submit} onChange={() => setDraft(null)} className="grid min-w-0 gap-4">
      {Object.keys(errors).length > 0 && <p role="alert" className="text-sm text-destructive">Revise os campos indicados antes de continuar.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid min-w-0 content-start gap-2">
          <label htmlFor={fieldId("name")} className="text-sm font-medium">Seu nome</label>
          <Input {...fieldProps("name")} name="name" autoComplete="name" maxLength={limits.name} required />
          {errorMessage("name")}
        </div>
        <div className="grid min-w-0 content-start gap-2">
          <label htmlFor={fieldId("contact")} className="text-sm font-medium">Contato</label>
          <Input {...fieldProps("contact")} name="contact" maxLength={limits.contact} required />
          <p id={`${id}-contact-help`} className="text-sm text-muted-foreground">E-mail ou telefone com DDD.</p>
          {errorMessage("contact")}
        </div>
        <div className="grid min-w-0 content-start gap-2">
          <label id={`${fieldId("service")}-label`} htmlFor={fieldId("service")} className="text-sm font-medium">Serviço</label>
          <Select items={services} value={service} onValueChange={(value) => { setService(value); setDraft(null); }} required>
            <SelectTrigger {...fieldProps("service")} aria-labelledby={`${fieldId("service")}-label`} className="w-full min-w-0">
              <SelectValue placeholder="Selecione o serviço" />
            </SelectTrigger>
            <SelectContent>{services.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent>
          </Select>
          {errorMessage("service")}
        </div>
        <div className="grid min-w-0 content-start gap-2">
          <label id={`${fieldId("plan")}-label`} htmlFor={fieldId("plan")} className="text-sm font-medium">Plano</label>
          <Select items={plans.map((item) => ({ value: item, label: item }))} value={plan}
            onValueChange={(value) => { setPlan(value); setDraft(null); }} required>
            <SelectTrigger {...fieldProps("plan")} aria-labelledby={`${fieldId("plan")}-label`} className="w-full min-w-0">
              <SelectValue placeholder="Selecione o plano" />
            </SelectTrigger>
            <SelectContent>{plans.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
          </Select>
          {errorMessage("plan")}
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor={fieldId("brief")} className="text-sm font-medium">Descrição do projeto</label>
        <Textarea {...fieldProps("brief")} name="brief" className="min-h-28" maxLength={limits.brief} required />
      </div>
      {errorMessage("brief")}
      <p id={`${id}-send-note`} className="text-sm leading-relaxed text-muted-foreground">
        O WhatsApp abrirá em outra aba com uma mensagem preenchida. Você poderá revisá-la e concluir o envio por lá.
      </p>
      <Button type="submit" size="lg" aria-describedby={`${id}-send-note`} className="justify-self-start">
        <MessageCircle aria-hidden="true" /> Continuar no WhatsApp
      </Button>
      {draft && (
        <p role="status" className="text-sm text-muted-foreground">
          Se a nova aba não abriu, <a href={draft} target="_blank" rel="noopener noreferrer" className="text-signal underline underline-offset-4">abra o rascunho no WhatsApp</a>.
        </p>
      )}
    </form>
  );
}
