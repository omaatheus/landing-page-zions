import React from "react";
import { cn } from "@/lib/utils";

/** Faixa de rolagem infinita com bordas esmaecidas (padrão "logo carousel"). Pausa no hover. */
export function Marquee({
  children,
  className,
  duration = 40,
  gap = "3rem",
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  gap?: string;
}) {
  return (
    <div
      className={cn(
        "group/marquee relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className,
      )}
      style={{ "--marquee-duration": `${duration}s`, "--marquee-gap": gap } as React.CSSProperties}
    >
      <div
        className="flex w-max shrink-0 animate-marquee items-center group-hover/marquee:[animation-play-state:paused]"
        style={{ gap }}
      >
        {children}
        <div aria-hidden className="flex items-center" style={{ gap }}>
          {children}
        </div>
      </div>
    </div>
  );
}
