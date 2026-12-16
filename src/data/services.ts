import { AppWindow, PanelsTopLeft, Workflow, Wrench, type LucideIcon } from "lucide-react";
import { whatsappHref } from "@/lib/whatsapp";

export const planNames = ["START", "PRIME", "ULTRA"] as const;
type PlanName = (typeof planNames)[number];
type PlanValues = readonly [start: string, prime: string, ultra: string];

export type CommercialService = {
  slug: string;
  title: string;
  description: string;
  introduction: string;
  icon: LucideIcon;
  benefits: readonly [string, string, string];
  summaries: PlanValues;
  comparison: readonly { label: string; values: PlanValues }[];
  scope: readonly { title: string; description: string }[];
  faq: readonly { question: string; answer: string }[];
  monthly?: boolean;
};

export const services: readonly CommercialService[] = [
  {
    slug: "landing-pages",
    title: "Landing pages",
    description: "Páginas focadas em uma ação, com mensagem clara e uma experiência que acompanha sua campanha.",
    introduction: "Para apresentar uma oferta, captar contatos ou divulgar um lançamento. Organizamos o conteúdo ao redor de uma ação principal, da primeira seção à chamada final.",
    icon: AppWindow,
    benefits: ["Percurso focado em uma ação", "Estrutura para campanhas e lançamentos", "Experiência adaptada a desktop e mobile"],
    summaries: ["Para validar uma oferta ou iniciar uma campanha.", "Para campanhas com mais páginas ou variações.", "Para uma operação com mais páginas e rodadas de revisão."],
    comparison: [
      { label: "Landing pages", values: ["Até 2", "Até 4", "Até 6"] },
      { label: "Seções por página", values: ["Até 5", "Até 7", "Até 9"] },
      { label: "Reuniões", values: ["1", "2", "3"] },
      { label: "Alterações", values: ["3", "6", "15"] },
    ],
    scope: [
      { title: "Entregáveis", description: "Estrutura, design responsivo e desenvolvimento das páginas e seções acordadas." },
      { title: "Itens a definir", description: "Produção de conteúdo, formulários, rastreamento, integrações, domínio e hospedagem são definidos na proposta." },
    ],
    faq: [
      { question: "Posso contratar páginas para campanhas diferentes?", answer: "Sim. Definimos os objetivos e a quantidade de páginas na proposta, respeitando o limite do plano escolhido." },
      { question: "O que conta como uma seção?", answer: "Uma seção é um bloco de conteúdo com finalidade própria, como apresentação da oferta, benefícios ou perguntas frequentes. A estrutura de cada página é confirmada na proposta." },
    ],
  },
  {
    slug: "sites-institucionais",
    title: "Sites institucionais",
    description: "Uma presença digital para apresentar sua empresa, organizar seus serviços e facilitar o contato.",
    introduction: "Estruturamos um site que ajuda o público a entender quem você é, o que oferece e como entrar em contato. A navegação e a linguagem visual seguem a identidade do negócio.",
    icon: PanelsTopLeft,
    benefits: ["Informações institucionais fáceis de encontrar", "Coerência visual entre as páginas", "Navegação adaptada a diferentes dispositivos"],
    summaries: ["Para apresentar o essencial da empresa.", "Para organizar serviços e informações com mais detalhe.", "Para uma presença institucional com mais páginas e revisão ampliada."],
    comparison: [
      { label: "Páginas", values: ["Até 3", "Até 6", "Até 12"] },
      { label: "Reuniões", values: ["1", "2", "4"] },
      { label: "Alterações", values: ["10", "20", "50"] },
    ],
    scope: [
      { title: "Entregáveis", description: "Mapa das páginas, navegação, design responsivo e desenvolvimento das páginas previstas na proposta." },
      { title: "Itens a definir", description: "Redação, mídia, área administrativa, integrações, domínio e hospedagem dependem do escopo acordado." },
    ],
    faq: [
      { question: "Posso aproveitar conteúdo de um site existente?", answer: "Sim. Avaliamos o material e definimos na proposta quais conteúdos serão reaproveitados ou migrados." },
      { question: "Como é definida a quantidade de páginas?", answer: "A proposta identifica as páginas previstas na navegação e no conteúdo do projeto. Novas páginas são avaliadas separadamente." },
    ],
  },
  {
    slug: "sistemas-web",
    title: "Sistemas web",
    description: "Aplicações que organizam rotinas, dão visibilidade aos dados e concentram tarefas em um só lugar.",
    introduction: "Desenhamos o sistema a partir dos fluxos que precisam funcionar, das pessoas que os executam e dos dados envolvidos. A proposta descreve as operações e as permissões de cada perfil.",
    icon: Workflow,
    benefits: ["Rotinas organizadas em fluxos claros", "Acesso adequado às responsabilidades da equipe", "Visibilidade dos dados conforme o escopo"],
    summaries: ["Para digitalizar um fluxo principal.", "Para operações com módulos, relatórios e perfis de acesso.", "Para operações com automações, auditoria e integrações planejadas."],
    comparison: [
      { label: "Estrutura", values: ["Um fluxo principal", "Módulos definidos em escopo", "Solução modular avançada"] },
      { label: "Dados e acesso", values: ["CRUD, login simples e até 2 perfis", "Perfis de acesso, dashboards e relatórios", "Acessos e recursos definidos em proposta"] },
      { label: "Automação e auditoria", values: ["Não incluso neste plano", "Não incluso neste plano", "Automações e auditoria sob proposta"] },
      { label: "Integrações", values: ["Não incluso neste plano", "Até 1 simples, mediante definição de escopo", "Integrações sob proposta"] },
    ],
    scope: [
      { title: "Entregáveis", description: "Interface, fluxos, módulos e permissões descritos na proposta, conforme o plano escolhido." },
      { title: "Limites técnicos", description: "Migração, infraestrutura, custos de terceiros e integrações dependem de avaliação. Cada integração aprovada é delimitada na proposta." },
    ],
    faq: [
      { question: "O que significa CRUD?", answer: "São as operações de cadastrar, consultar, atualizar e excluir registros do fluxo definido no projeto." },
      { question: "Como as integrações são dimensionadas?", answer: "Avaliamos a documentação, as credenciais, os dados, as regras e os custos do serviço externo. A proposta identifica as integrações contratadas e seus limites." },
    ],
  },
  {
    slug: "suporte-evolucao",
    title: "Suporte & Evolução",
    description: "Acompanhamento mensal para cuidar do seu projeto e planejar melhorias conforme ele evolui.",
    introduction: "Para projetos no ar que exigem manutenção e melhorias recorrentes. O plano mensal organiza o que pode ser atendido, os limites e a forma de priorização.",
    icon: Wrench,
    monthly: true,
    benefits: ["Manutenção organizada por mês", "Limites claros para solicitar alterações", "Espaço para evolução conforme o plano"],
    summaries: ["Para manutenção básica de um projeto publicado.", "Para combinar manutenção com pequenas evoluções.", "Para um volume maior de alterações e prioridade contratual."],
    comparison: [
      { label: "Operação", values: ["Hospedagem, monitoramento básico e correções", "Hospedagem e backups", "Infraestrutura e condições sob proposta"] },
      { label: "Alterações pequenas por mês", values: ["Até 2", "Até 5", "Até 10"] },
      { label: "Evolução por mês", values: ["Não incluso neste plano", "2 horas", "5 horas"] },
      { label: "Atendimento", values: ["Conforme proposta", "Conforme proposta", "Prioridade conforme condições contratuais"] },
    ],
    scope: [
      { title: "Entregáveis", description: "Atividades mensais de operação, manutenção e evolução previstas para o plano contratado." },
      { title: "Condições contratuais", description: "SLAs, infraestrutura, custos externos e limites de atendimento são definidos na proposta." },
    ],
    faq: [
      { question: "O que conta como uma alteração pequena?", answer: "Ajustes pontuais, como trocar um texto ou uma imagem em uma estrutura existente. O limite e os critérios são definidos na proposta." },
      { question: "Como usar as horas de evolução?", answer: "As horas previstas são usadas em melhorias avaliadas e priorizadas com a equipe. Recursos que excedam as horas ou o escopo são orçados separadamente." },
    ],
  },
];

export const briefServices = services.map(({ slug, title }) => ({ value: slug, label: title }));

export function serviceHref(slug: string) {
  return `/servicos/${slug}`;
}

export function quoteHref(service: CommercialService, plan: PlanName) {
  const message = `Olá, VortexVision! Gostaria de solicitar um orçamento para ${service.title}, plano ${plan}.`;
  return whatsappHref(message);
}

export function briefHref(service: CommercialService, plan: PlanName) {
  return `/contato?${new URLSearchParams({ servico: service.slug, plano: plan })}`;
}
