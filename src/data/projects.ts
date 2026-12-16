export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: { src: string; alt: string };
  technologies?: readonly string[];
  status: "Projeto demonstrativo";
  url: string;
  theme: "lime" | "red";
};

export const projects: readonly PortfolioProject[] = [
  {
    slug: "pulso-training-club",
    title: "PULSO Training Club",
    category: "Landing Page / Academia",
    description: "Landing page conceitual para uma academia, com contraste entre preto e verde-lima e uma apresentação focada na proposta de treino.",
    image: { src: "/portfolio/pulso-training-club.webp", alt: "Captura da landing page PULSO Training Club" },
    status: "Projeto demonstrativo",
    url: "https://pulso-training-demo.pages.dev/",
    theme: "lime",
  },
  {
    slug: "oromake-japanese-kitchen",
    title: "OROMAKE Japanese Kitchen",
    category: "Site / Restaurante japonês",
    description: "Site conceitual para um restaurante japonês, com composição editorial e identidade em vermelho, branco e preto.",
    image: { src: "/portfolio/oromake-japanese-kitchen.webp", alt: "Captura do site OROMAKE Japanese Kitchen" },
    status: "Projeto demonstrativo",
    url: "https://oromake-demo.pages.dev/",
    theme: "red",
  },
];
