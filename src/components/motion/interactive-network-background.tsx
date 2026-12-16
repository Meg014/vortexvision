"use client";

import { useEffect, useRef } from "react";

const colors = ["64, 122, 255", "64, 200, 255", "153, 128, 255"];

type Node = {
  anchorX: number;
  anchorY: number;
  depth: number;
  phase: number;
  tone: number;
  x: number;
  y: number;
  light: number;
  spoke: number;
};

function random(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function createNetwork(width: number, height: number) {
  const compact = width < 700;
  const count = Math.min(compact ? 18 : 47, Math.max(compact ? 12 : 20, Math.round(width * height / 18000)));
  const columns = Math.min(count, Math.ceil(Math.sqrt(count * width / height)));
  const rows = Math.ceil(count / columns);
  const radius = Math.min(235, Math.sqrt(width * height / count) * 1.7);
  const nodes: Node[] = Array.from({ length: count }, (_, i) => {
    const seed = i * 5 + 1;
    const anchorX = ((i % columns + .12 + random(seed) * .76) / columns) * width;
    const anchorY = ((Math.floor(i / columns) + .12 + random(seed + 1) * .76) / rows) * height;
    return {
      anchorX, anchorY, x: anchorX, y: anchorY,
      depth: .3 + random(seed + 2) * .7,
      phase: random(seed + 3) * Math.PI * 2,
      tone: random(seed + 4) < .17 ? 2 : i % 2,
      light: 0,
      spoke: 0,
    };
  });
  const links: { from: number; to: number; distance: number }[] = [];
  for (let from = 0; !compact && from < nodes.length; from++) {
    for (let to = from + 1; to < nodes.length; to++) {
      const a = nodes[from];
      const b = nodes[to];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance < radius) links.push({ from, to, distance });
    }
  }
  // Keep nearby connections stable as nodes drift and cap each node's degree.
  const degrees = new Uint8Array(count);
  const edges = links.sort((a, b) => a.distance - b.distance).filter(({ from, to }) => {
    if (degrees[from] >= 2 || degrees[to] >= 2) return false;
    degrees[from]++;
    degrees[to]++;
    return true;
  });
  return { nodes, edges, radius, compact };
}

export function InteractiveNetworkBackground({ paused = false, className }: { paused?: boolean; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const syncRef = useRef<((paused: boolean) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    // The containing element receives pointer input while the canvas stays decorative.
    const surface = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !surface || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let network: ReturnType<typeof createNetwork> | undefined;
    let width = 0;
    let height = 0;
    let elapsed = 0;
    let previous = 0;
    let frame = 0;
    let visible = false;
    let stopped = false;
    const cursor = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, lastMove: -Infinity };

    const paint = (easing = 1) => {
      if (!network) return;
      const { nodes, edges, radius, compact } = network;
      context.clearRect(0, 0, width, height);
      const reach = Math.min(280, Math.max(125, width * .18));

      if (cursor.strength > .005) {
        const glow = context.createRadialGradient(cursor.x, cursor.y, 0, cursor.x, cursor.y, reach);
        glow.addColorStop(0, `rgba(53, 151, 255, ${cursor.strength * .09})`);
        glow.addColorStop(.45, `rgba(51, 103, 247, ${cursor.strength * .035})`);
        glow.addColorStop(1, "rgba(37, 99, 235, 0)");
        context.fillStyle = glow;
        context.fillRect(cursor.x - reach, cursor.y - reach, reach * 2, reach * 2);
      }

      for (const node of nodes) {
        const drift = elapsed * (.25 + node.depth * .24) + node.phase;
        const x = node.anchorX + Math.sin(drift) * (2 + node.depth * 5);
        const y = node.anchorY + Math.cos(drift * .81 + node.phase) * (2 + node.depth * 4);
        const dx = cursor.x - x;
        const dy = cursor.y - y;
        const distance = Math.hypot(dx, dy);
        const proximity = Math.max(0, 1 - distance / reach);
        const influence = proximity * proximity * (3 - 2 * proximity) * cursor.strength;
        const deflection = influence * (distance < 46 ? -5 * (1 - distance / 46) : 8 * Math.min(1, (distance - 46) / 64));
        const parallax = influence * node.depth * 5;
        node.x = x + dx / Math.max(distance, 18) * deflection + (cursor.x / width - .5) * parallax;
        node.y = y + dy / Math.max(distance, 18) * deflection + (cursor.y / height - .5) * parallax;
        node.light = influence;
      }

      for (const [index, { from, to }] of edges.entries()) {
        const a = nodes[from];
        const b = nodes[to];
        const fade = Math.max(0, 1 - Math.hypot(a.x - b.x, a.y - b.y) / (radius * 1.14));
        const ambient = index === 4 || index === 12 ? .05 : 0;
        const opacity = fade * (ambient + Math.min(a.light, b.light) * .34);
        if (opacity < .006) continue;
        context.strokeStyle = `rgba(${colors[a.tone]}, ${opacity})`;
        context.lineWidth = .48 + (a.depth + b.depth) * .08;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }

      const nearby = compact || cursor.strength < .005
        ? []
        : nodes.filter((node) => node.light > .075).sort((a, b) => b.light - a.light).slice(0, 3);
      for (const node of nodes) {
        const target = nearby.includes(node) ? node.light : 0;
        node.spoke += (target - node.spoke) * easing;
        if (node.spoke > .015) {
          context.strokeStyle = `rgba(${colors[1]}, ${node.spoke * .2})`;
          context.lineWidth = .55;
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(cursor.x, cursor.y);
          context.stroke();
        }

        const size = .62 + node.depth * .61 + node.light * .42;
        const tone = colors[node.tone];
        if (node.depth > .84 || node.light > .32) {
          context.fillStyle = `rgba(${tone}, ${.075 + node.light * .11})`;
          context.beginPath();
          context.arc(node.x, node.y, size * 2.85, 0, Math.PI * 2);
          context.fill();
        }
        context.fillStyle = `rgba(${tone}, ${.16 + node.depth * .24 + node.light * .24})`;
        context.beginPath();
        context.arc(node.x, node.y, size, 0, Math.PI * 2);
        context.fill();
      }
    };

    const tick = (now: number) => {
      const delta = previous ? Math.min((now - previous) / 1000, .05) : 1 / 60;
      previous = now;
      elapsed += delta;
      const easing = 1 - Math.exp(-delta * 8);
      cursor.x += (cursor.targetX - cursor.x) * easing;
      cursor.y += (cursor.targetY - cursor.y) * easing;
      const active = now - cursor.lastMove < 160 ? 1 : 0;
      cursor.strength += (active - cursor.strength) * easing;
      paint(easing);
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      if (visible && !document.hidden && !reduced.matches && !stopped) {
        if (!frame) frame = requestAnimationFrame(tick);
        return;
      }
      cancelAnimationFrame(frame);
      frame = previous = 0;
      cursor.strength = 0;
      cursor.lastMove = -Infinity;
      if (reduced.matches) elapsed = 0;
      if (visible && !document.hidden) paint();
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.25 : 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      network = createNetwork(width, height);
      if (network.compact) {
        cursor.strength = 0;
        cursor.lastMove = -Infinity;
      }
      paint();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !network || network.compact || stopped || reduced.matches) return;
      const bounds = canvas.getBoundingClientRect();
      cursor.targetX = event.clientX - bounds.left;
      cursor.targetY = event.clientY - bounds.top;
      if (cursor.strength < .01) {
        cursor.x = cursor.targetX;
        cursor.y = cursor.targetY;
      }
      cursor.lastMove = performance.now();
    };

    const clearPointer = () => { cursor.lastMove = -Infinity; };
    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    syncRef.current = (value) => { stopped = value; sync(); };
    resize();
    sizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    surface.addEventListener("pointermove", onPointerMove, { passive: true });
    surface.addEventListener("pointerleave", clearPointer);
    surface.addEventListener("pointercancel", clearPointer);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      surface.removeEventListener("pointermove", onPointerMove);
      surface.removeEventListener("pointerleave", clearPointer);
      surface.removeEventListener("pointercancel", clearPointer);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      syncRef.current = null;
    };
  }, []);

  useEffect(() => { syncRef.current?.(paused); }, [paused]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
