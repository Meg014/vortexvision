import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Globe, ImageOff } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { PortfolioProject } from "@/data/projects";
import { ProjectCard } from "./compositions";

const accents = {
  lime: "bg-[#141b10] text-[#c6f56d]",
  red: "bg-[#241216] text-[#ff9b9e]",
};

export function ProjectShowcase({ projects }: { projects: readonly PortfolioProject[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {projects.map((project) => {
        const hasCapture = existsSync(join(process.cwd(), "public", project.image.src));
        const hostname = new URL(project.url).hostname;
        return (
          <ProjectCard key={project.slug}
            title={project.title}
            description={project.description}
            category={project.category}
            status={project.status}
            artworkClassName="aspect-[16/11]"
            className="transition-[transform,box-shadow] duration-(--duration-standard) focus-within:shadow-glow motion-safe:[@media(hover:hover)]:hover:-translate-y-1 motion-safe:[@media(hover:hover)]:hover:shadow-glow"
            artwork={(
              <div className="absolute inset-0 flex flex-col gap-0 overflow-hidden bg-background">
                <div className="flex min-w-0 items-center gap-3 border-b bg-card px-3 py-2.5 sm:px-4">
                  <span aria-hidden="true" className="flex shrink-0 gap-1.5 text-muted-foreground/55">
                    <span className="size-1.5 rounded-full bg-current" />
                    <span className="size-1.5 rounded-full bg-current" />
                    <span className="size-1.5 rounded-full bg-current" />
                  </span>
                  <span className="truncate rounded-md bg-background/75 px-2 py-0.5 text-xs text-muted-foreground">{hostname}</span>
                </div>
                <div className={`relative grid flex-1 place-items-center ${accents[project.theme]}`}>
                  {hasCapture ? (
                    <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 767px) 90vw, (max-width: 1280px) 45vw, 600px" className="object-cover object-top" />
                  ) : (
                    <span className="flex items-center gap-2 px-3 text-center text-sm">
                      <ImageOff size={16} aria-hidden="true" className="shrink-0" /> Captura indisponível
                    </span>
                  )}
                </div>
              </div>
            )}
            footer={(
              <div className="flex w-full flex-wrap items-center justify-between gap-3">
                {project.technologies?.length ? <p className="text-xs text-muted-foreground">{project.technologies.join(" · ")}</p> : null}
                <a href={project.url} target="_blank" rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline" })}
                  aria-label={`Abrir demonstração de ${project.title} em nova aba`}>
                  <Globe aria-hidden="true" /> Abrir demonstração
                </a>
              </div>
            )}
          />
        );
      })}
    </div>
  );
}
