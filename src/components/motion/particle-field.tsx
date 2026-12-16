"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ParticleField({ background = false, paused }: { background?: boolean; paused?: boolean }) {
  const staticCanvas = useRef<HTMLCanvasElement>(null);
  const animatedCanvas = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const animated = !reducedMotion && !unavailable && (paused === undefined ? playing : !paused);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let disposed = false;
    import("./vortex-scene").then(({ animateVortex, drawStaticVortex }) => {
      if (disposed) return;
      if (animated && animatedCanvas.current) {
        stop = animateVortex(animatedCanvas.current, () => setUnavailable(true));
      } else if (staticCanvas.current) {
        stop = drawStaticVortex(staticCanvas.current);
      }
    }).catch(() => { if (!disposed) setUnavailable(true); });
    return () => {
      disposed = true;
      stop?.();
    };
  }, [animated]);

  const artwork = (
    <>
      <div aria-hidden className="vx-orbit absolute inset-x-[10%] inset-y-[4%] -z-10 opacity-25" />
      {animated ? (
        <canvas key="animated" ref={animatedCanvas} aria-hidden className="absolute inset-0 size-full" />
      ) : (
        <canvas key="static" ref={staticCanvas} aria-hidden className="absolute inset-0 size-full" />
      )}
    </>
  );

  if (background) {
    return (
      <>
        <div aria-hidden className="pointer-events-none absolute inset-0 isolate overflow-hidden">{artwork}</div>
        {paused === undefined && !reducedMotion && !unavailable && (
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 bottom-4 z-10 rounded-full bg-background/80 md:right-8 md:bottom-8"
            aria-label={playing ? "Pausar animação de fundo" : "Reproduzir animação de fundo"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
        )}
      </>
    );
  }

  return (
    <figure className="overflow-hidden rounded-2xl border bg-card shadow-elevation">
      <div role="img" aria-label="Vórtice com núcleo aberto e filamentos de partículas em azul e ciano" className="vx-field relative isolate h-[clamp(19rem,52vw,38rem)] overflow-hidden">
        {artwork}
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t p-4">
        <span className="text-sm text-muted-foreground">
          {reducedMotion ? "Visual estático · movimento reduzido" : unavailable ? "Visual estático · WebGL indisponível" : animated ? "Campo de partículas · tempo real" : "Visual estático · animação pausada"}
        </span>
        {!reducedMotion && !unavailable && (
          <Button variant="outline" onClick={() => setPlaying(!playing)}>
            {playing ? <><Pause /> Pausar</> : <><Play /> Animar</>}
          </Button>
        )}
      </figcaption>
    </figure>
  );
}
