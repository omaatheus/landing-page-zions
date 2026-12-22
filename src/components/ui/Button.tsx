import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none";

const variants: Record<Variant, string> = {
  // Amarelo: reservado para a ação principal (demo / contato)
  primary:
    "bg-accent text-navy-950 hover:bg-accent-hover hover:shadow-accent hover:-translate-y-0.5",
  // Azul royal: ações secundárias de destaque
  secondary:
    "bg-brand-500 text-white hover:bg-brand-400 hover:shadow-glow hover:-translate-y-0.5",
  // Vidro: ação neutra sobre fundo escuro
  outline:
    "border border-white/15 bg-white/[0.04] text-white backdrop-blur-md hover:border-white/30 hover:bg-white/[0.08]",
  ghost: "text-slate-300 hover:bg-white/[0.06] hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-7 text-base",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: { variant?: Variant; size?: Size; fullWidth?: boolean; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], fullWidth && "w-full", className);
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, fullWidth, className, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={buttonVariants({ variant, size, fullWidth, className })}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

/** Botão com navegação. Links externos (http, wa.me, mailto) abrem como <a> comum. */
export function ButtonLink({ href, variant, size, fullWidth, className, ...props }: ButtonLinkProps) {
  const classes = buttonVariants({ variant, size, fullWidth, className });
  const isExternal = /^(https?:|mailto:|tel:)/.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    );
  }

  return <Link href={href} className={classes} {...props} />;
}
