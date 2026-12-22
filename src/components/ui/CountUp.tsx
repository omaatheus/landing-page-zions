"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const fmt = new Intl.NumberFormat("pt-BR");

/**
 * Número que conta de 0 até `value` quando entra na tela.
 * O HTML do servidor já traz o valor final (bom para SEO e sem JavaScript).
 */
export function CountUp({ value, duration = 1.6 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const armed = useRef(false);

  // Antes da primeira pintura: zera para animar, se ainda não estiver visível
  useLayoutEffect(() => {
    if (reduce || armed.current) return;
    armed.current = true;
    setDisplay(0);
  }, [reduce]);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {fmt.format(reduce ? value : display)}
    </span>
  );
}
