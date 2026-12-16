"use client";

import { useState } from "react";
import { ScanLine } from "lucide-react";
import styles from "./home.module.css";

const layers = ["Camada superior", "Camada central", "Camada inferior"];

export function EditorialArt() {
  const [preview, setPreview] = useState<{ layer: number; source: "mouse" | "focus" } | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const active = preview?.layer ?? selected;

  return (
    <div className={styles.editorialArt} role="group" aria-label="Camadas da ilustração" data-engaged={active !== null}>
      {layers.map((label, layer) => (
        <button
          key={label}
          type="button"
          className={styles.artPlane}
          aria-label={label}
          aria-pressed={selected === layer}
          data-active={active === layer}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setPreview({ layer, source: "mouse" });
          }}
          onPointerLeave={() => {
            setPreview((current) => current?.layer === layer && current.source === "mouse" ? null : current);
          }}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) setPreview({ layer, source: "focus" });
          }}
          onBlur={() => {
            setPreview((current) => current?.layer === layer && current.source === "focus" ? null : current);
          }}
          onClick={(event) => {
            if (event.nativeEvent instanceof PointerEvent && event.nativeEvent.pointerType === "mouse") return;
            setSelected((current) => current === layer ? null : layer);
          }}
        />
      ))}
      <ScanLine size={42} className={styles.artIcon} aria-hidden="true" />
    </div>
  );
}
