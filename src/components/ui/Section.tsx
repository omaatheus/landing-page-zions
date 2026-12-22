import React from "react";
import { cn } from "@/lib/utils";

/** Container padrão de seção: largura máxima, respiro vertical e âncora. */
export function Section({
  id,
  className,
  containerClassName,
  children,
}: {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("relative w-full py-20 md:py-24", className)}>
      <div className={cn("relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  description,
  align = "center",
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-14 flex max-w-3xl flex-col gap-5 md:mb-16",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">{title}</h2>
      {description && <p className="text-base leading-relaxed text-slate-400 md:text-lg">{description}</p>}
    </div>
  );
}

/** Texto com destaque em degradê da marca (azul royal → azul claro). */
export function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-brand-500 bg-clip-text text-transparent">
      {children}
    </span>
  );
}
