import React from "react";
import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";

const partners = [
  { name: "LG", logo: "lg.webp" },
  { name: "Delphos Segurança, Facilities e Tecnologia", logo: "delphos.webp" },
  { name: "Hyundai", logo: "hyundai.webp" },
  { name: "Asguard Monitoramento Estratégico", logo: "asguard.webp" },
  { name: "PUC Campinas", logo: "puc.webp" },
  { name: "D&S Sistemas Eletrônicos", logo: "ds-sistemas.webp" },
  { name: "TIP Brasil", logo: "tip.webp" },
  { name: "NxTV", logo: "nxtv.webp" },
  { name: "Letmein", logo: "letmein.webp" },
  { name: "Papo Segurança", logo: "papo-seguranca.webp" },
  { name: "Avatar Segurança", logo: "avatar.webp" },
  { name: "Infotronicc Seg", logo: "infotronicc.webp" },
  { name: "Pro Security", logo: "prosecurity.webp" },
  { name: "Loomy", logo: "loomy.webp" },
];

export const Partners: React.FC = () => {
  return (
    <section aria-labelledby="partners-title" className="relative w-full py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p id="partners-title" className="mb-12 text-center text-base text-slate-300 md:text-lg">
          Parceiros estratégicos que confiam em nossa tecnologia
        </p>
      </div>
      {/* Faixa em largura total, com as bordas esmaecidas pelo Marquee */}
      <div className="w-full px-0 md:px-6">
        <Marquee duration={50} gap="4.5rem">
          {partners.map((p) => (
            <Image
              key={p.name}
              src={`/assets/images/partners/${p.logo}`}
              alt={p.name}
              width={194}
              height={72}
              className="h-14 w-auto opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 md:h-[4.5rem]"
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
};
