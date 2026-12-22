"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { NAV_LINKS, SITE, SOLUTIONS } from "@/constants/site";
import { cn } from "@/lib/utils";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o dropdown ao clicar fora ou pressionar Esc
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setSolutionsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Trava a rolagem com o menu mobile aberto
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const linkClass =
    "rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 md:px-5",
          scrolled || mobileOpen
            ? "border-white/[0.08] bg-navy-950/70 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.6)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <Link href="/" aria-label="Zions Vision, página inicial" className="flex shrink-0 items-center rounded-lg">
          <Image src="/assets/images/zions-logo.png" alt="Zions Vision" width={112} height={50} loading="eager" />
        </Link>

        {/* Navegação desktop */}
        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              className={cn(linkClass, "flex cursor-pointer items-center gap-1.5", solutionsOpen && "bg-white/[0.06] text-white")}
              aria-expanded={solutionsOpen}
              aria-haspopup="true"
              onClick={() => setSolutionsOpen((v) => !v)}
            >
              Soluções
              <ChevronDown className={cn("size-4 transition-transform duration-300", solutionsOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
              {solutionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3"
                >
                  <div className="rounded-3xl border border-white/[0.08] bg-navy-900/90 p-2 shadow-2xl backdrop-blur-xl">
                    {SOLUTIONS.map((item) =>
                      item.href ? (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setSolutionsOpen(false)}
                          className="group flex items-start justify-between gap-3 rounded-2xl p-4 transition-colors hover:bg-white/[0.05]"
                        >
                          <span className="flex flex-col gap-1">
                            <span className="text-sm font-semibold text-white">{item.name}</span>
                            <span className="text-sm text-slate-400">{item.description}</span>
                          </span>
                          <ArrowUpRight className="size-4 shrink-0 text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-300" />
                        </Link>
                      ) : (
                        <div key={item.name} className="flex items-start justify-between gap-3 rounded-2xl p-4 opacity-70">
                          <span className="flex flex-col gap-1">
                            <span className="text-sm font-semibold text-white">{item.name}</span>
                            <span className="text-sm text-slate-400">{item.description}</span>
                          </span>
                          <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-xs text-slate-300">Em breve</span>
                        </div>
                      ),
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href={SITE.demoUrl} size="sm">
            Agendar demo
          </ButtonLink>
        </div>

        <button
          type="button"
          className="grid size-10 cursor-pointer place-items-center rounded-full text-slate-200 transition-colors hover:bg-white/[0.08] lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/[0.08] bg-navy-900/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <p className="px-4 pb-1 pt-3 text-xs font-medium text-slate-500">Soluções</p>
            {SOLUTIONS.map((item) =>
              item.href ? (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-col rounded-2xl px-4 py-3 transition-colors hover:bg-white/[0.05]"
                >
                  <span className="font-medium text-white">{item.name}</span>
                  <span className="text-sm text-slate-400">{item.description}</span>
                </Link>
              ) : (
                <div key={item.name} className="flex items-center justify-between rounded-2xl px-4 py-3 opacity-70">
                  <span className="font-medium text-white">{item.name}</span>
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-xs text-slate-300">Em breve</span>
                </div>
              ),
            )}

            <div className="my-2 h-px bg-white/[0.06]" />

            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-2xl px-4 py-3 font-medium text-slate-200 transition-colors hover:bg-white/[0.05]"
              >
                {link.label}
              </Link>
            ))}

            <div className="p-2 pt-3">
              <ButtonLink href={SITE.demoUrl} fullWidth>
                Agendar demonstração
              </ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
