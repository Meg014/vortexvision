"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InteractiveNetworkBackground } from "./interactive-network-background";
import { ParticleField } from "./particle-field";

export function HeroMotion({ networkClassName, artClassName }: { networkClassName: string; artClassName: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <InteractiveNetworkBackground className={networkClassName} paused={paused} />
      <div className={artClassName}>
        <ParticleField background paused={paused} />
        <Button
          variant="outline"
          size="icon"
          className="absolute right-5 bottom-5 z-10 size-10 rounded-full bg-background/85 text-muted-foreground motion-reduce:hidden md:right-9 md:bottom-7"
          aria-label={paused ? "Reproduzir animações do Hero" : "Pausar animações do Hero"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </Button>
      </div>
    </>
  );
}
