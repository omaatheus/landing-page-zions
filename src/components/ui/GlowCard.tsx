"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Card com brilho que acompanha o cursor (padrão "spotlight card" do 21st.dev).
 * Sem cantoneiras nem linhas internas: profundidade vem do vidro + luz.
 */
export function GlowCard({
  children,
  className,
  as: Tag = "div",
  ...props
}: React.HTMLAttributes<HTMLElement> & { as?: React.ElementType }) {
  const ref = useRef<HTMLElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={handleMove}
      className={cn(
        "group/card relative isolate overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.015] transition-[border-color,transform] duration-500 hover:border-brand-400/30",
        className,
      )}
      {...props}
    >
      {/* Luz que segue o cursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--color-brand-500) 16%, transparent), transparent 65%)",
        }}
      />
      {children}
    </Tag>
  );
}
