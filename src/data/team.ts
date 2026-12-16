export type TeamMember = {
  name: string | null;
  role: string;
  biography: string;
  image: { sources: readonly string[]; alt: string };
};

export const team: readonly [TeamMember, ...TeamMember[]] = [
  {
    name: null,
    role: "Fundadora da VortexVision",
    biography: "À frente da VortexVision, a fundadora reúne direção visual e desenvolvimento para criar sites, interfaces e sistemas que façam sentido para quem vai usá-los.",
    image: {
      sources: ["/equipe/fundadora.webp", "/equipe/fundadora", "/equipe/fundadora.jpeg"],
      alt: "Retrato da fundadora da VortexVision",
    },
  },
];

export const founder = team[0];
