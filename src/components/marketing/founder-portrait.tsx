import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";
import styles from "./founder-portrait.module.css";

export function FounderPortrait({ member, compact = false }: { member: TeamMember; compact?: boolean }) {
  const original = member.image.sources
    .find((path) => existsSync(join(process.cwd(), "public", path)));

  return (
    <figure className={cn(styles.portrait, compact && styles.compact)}>
      <div className={styles.frame}>
        {original ? (
          <Image src={original} alt={member.image.alt} fill
            sizes={compact ? "(max-width: 640px) 75vw, 260px" : "(max-width: 1023px) 85vw, 430px"}
            loading={compact ? "lazy" : "eager"}
          />
        ) : (
          <div className="grid h-full place-content-center justify-items-center gap-3 px-4 text-center text-sm text-muted-foreground">
            <ImageOff size={24} aria-hidden="true" />
            Retrato indisponível
          </div>
        )}
      </div>
    </figure>
  );
}
