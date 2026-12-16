import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/layout/primitives";
import { ParticleField } from "@/components/motion/particle-field";

export const metadata: Metadata = { title: "Vortex Particle Field" };

export default function MotionPage() {
  return (
    <main className="py-12 md:py-20">
      <Container>
        <Link href="/design-system" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft size={16} /> VORTEX UI
        </Link>
        <SectionHeading as="h1" eyebrow="Motion" title="Vortex Particle Field" description="Estudo de profundidade, fluxo e luz para a identidade em movimento da VortexVision." />
        <ParticleField />
      </Container>
    </main>
  );
}
