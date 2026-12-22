"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SendHorizontal, X } from "lucide-react";
import { SITE, whatsappLink } from "@/constants/site";

const { name, role, photo } = SITE.salesContact;
const firstName = name.split(" ")[0];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.42 9.42 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.88.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.47A11.28 11.28 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.3l5.72-1.5a11.33 11.33 0 0 0 5.72 1.46h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.31-8.02z" />
    </svg>
  );
}

/**
 * Botão flutuante de WhatsApp (canto inferior direito).
 * Ao passar o mouse (ou tocar, no mobile) abre uma janela de conversa;
 * a mensagem digitada é enviada ao comercial via wa.me.
 */
export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelId = useId();
  const reduce = useReducedMotion();

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const show = () => {
    cancelClose();
    setOpen(true);
  };
  // Fecha com um pequeno atraso para o cursor conseguir ir do botão até a janela.
  // Não fecha se o visitante já começou a digitar.
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      if (document.activeElement !== inputRef.current && !message.trim()) setOpen(false);
    }, 350);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      cancelClose();
    };
  }, []);

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = message.trim();
    if (!text) {
      inputRef.current?.focus();
      return;
    }
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setMessage("");
    setOpen(false);
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-4 md:bottom-8 md:right-8"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      // Hover só com mouse: no toque, o clique no botão controla a janela
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && scheduleClose()}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="dialog"
            aria-label={`Conversar com ${name} no WhatsApp`}
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
            style={{ transformOrigin: "bottom right" }}
            className="w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-3xl border border-white/10 bg-navy-900 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]"
          >
            {/* Cabeçalho */}
            <div className="flex items-center gap-3 bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-4">
              <span className="relative size-12 shrink-0 rounded-full ring-2 ring-white/30">
                <Image src={photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                <span className="absolute bottom-0 right-0 size-3 rounded-full bg-[#25D366] ring-2 ring-brand-600" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-white">{name}</p>
                <p className="truncate text-xs text-white/75">{role}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar conversa"
                className="grid size-8 cursor-pointer place-items-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Conversa */}
            <div className="flex flex-col gap-3 bg-navy-950/60 px-4 py-5">
              <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white/[0.07] px-4 py-3 text-sm leading-relaxed text-slate-200">
                Olá! Sou o {firstName}, da Zions Vision. 👋
                <br />
                Como posso ajudar a sua operação de segurança?
              </div>
              {message.trim() && (
                <div className="max-w-[85%] self-end whitespace-pre-wrap break-words rounded-2xl rounded-tr-md bg-brand-500 px-4 py-3 text-sm leading-relaxed text-white">
                  {message}
                </div>
              )}
            </div>

            {/* Campo de mensagem */}
            <form onSubmit={send} className="flex items-end gap-2 border-t border-white/[0.06] p-3">
              <label htmlFor={`${panelId}-msg`} className="sr-only">
                Sua mensagem
              </label>
              <textarea
                id={`${panelId}-msg`}
                ref={inputRef}
                rows={1}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) send(e);
                }}
                placeholder="Digite sua mensagem…"
                className="max-h-32 min-h-11 flex-1 resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-400 focus:outline-none [field-sizing:content]"
              />
              <button
                type="submit"
                aria-label="Enviar pelo WhatsApp"
                disabled={!message.trim()}
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-[#25D366] text-navy-950 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SendHorizontal className="size-5" />
              </button>
            </form>
            <p className="pb-3 text-center text-xs text-slate-500">A conversa continua no WhatsApp</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => (open ? setOpen(false) : show())}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Fechar conversa no WhatsApp" : `Falar com ${name} no WhatsApp`}
        className="relative grid size-14 cursor-pointer place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.6)] transition-transform duration-300 hover:scale-105 md:size-16"
      >
        <WhatsAppIcon className="size-7 md:size-8" />
      </button>
    </div>
  );
}
