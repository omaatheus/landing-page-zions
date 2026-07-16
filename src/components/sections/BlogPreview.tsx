'use client';

import React, { useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { THEME } from '@/constants/theme';

interface BlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  imageUrl?: string;
}

export const BlogPreview: React.FC = () => {
  const posts: BlogPost[] = [
    {
      id: 'revolucao-visao-computacional',
      title: 'A Revolução da Visão Computacional na Segurança Privada',
      date: '24 MAI 2026',
      excerpt: 'Como algoritmos de IA estão transformando câmeras passivas em sensores inteligentes capazes de predizer e prevenir invasões de forma autônoma.',
      imageUrl: '/images/fallback-analytic.jpg',
    },
    {
      id: 'reducao-perdas-varejo',
      title: 'Como a Inteligência Artificial auxilia na redução de perdas no Varejo',
      date: '12 JUN 2026',
      excerpt: 'Descubra como o monitoramento inteligente ajuda a identificar desvios, furtos e otimizar a reposição de produtos em gôndolas em tempo real.',
      imageUrl: '/images/fallback-analytic.jpg',
    },
    {
      id: 'integracao-sensores-radar',
      title: 'Por que integrar sensores de Radar aos seus analíticos de vídeo?',
      date: '18 JUN 2026',
      excerpt: 'A união da detecção de imagem com a telemetria do radar físico eleva a precisão do rastreamento de alvos e coordenadas tridimensionais.',
      imageUrl: '/images/fallback-analytic.jpg',
    },
    {
      id: 'auditoria-automatica-epis',
      title: 'O uso de IA para Auditoria Automática de Conformidade de EPIs',
      date: '22 JUN 2026',
      excerpt: 'Como indústrias reduzem acidentes de trabalho graves através da identificação automática de capacetes, coletes e botas em áreas industriais críticas.',
      imageUrl: '/images/fallback-analytic.jpg',
    },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      slidesToScroll: 1, 
      loop: true,
      align: 'start',
    },
    [Autoplay({ delay: 6000, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="conteudo" className="relative w-full bg-zionsDark py-24 border-t border-zionsBlue select-text">
      {/* HUD Backdrop */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 240, 255, 0.01) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 240, 255, 0.01) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            {/* Badge Tag */}
            <div className="mb-4 flex items-center gap-3">
              <span className="px-3.5 py-1.5 font-mono text-[10px] font-black tracking-[0.2em] bg-zionsYellow text-zionsDark inline-block uppercase shadow-yellow-glow">
                Notícias e Artigos
              </span>
              <div className="h-[1px] w-12 bg-zionsCyan/40" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
              Conteúdo, Pesquisa e Tecnologia em <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zionsCyan">Visão Computacional</span>
            </h2>
            <p className="text-slate-400 font-sans font-light leading-relaxed text-base">
              Explore nossos últimos artigos e acompanhe as inovações no mercado global de inteligência de vídeo, segurança eletrônica e análise de dados industriais.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-2">
            <button 
              onClick={scrollPrev}
              className="bg-zionsBlue border border-zionsBlue hover:border-zionsCyan/50 hover:bg-zionsCyan hover:text-zionsDark text-zionsCyan transition-all duration-300 w-10 h-10 flex items-center justify-center rounded-none select-none cursor-pointer"
              aria-label="Artigo Anterior"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={scrollNext}
              className="bg-zionsBlue border border-zionsBlue hover:border-zionsCyan/50 hover:bg-zionsCyan hover:text-zionsDark text-zionsCyan transition-all duration-300 w-10 h-10 flex items-center justify-center rounded-none select-none cursor-pointer"
              aria-label="Próximo Artigo"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* EMBLA SLIDER CONTROLLER */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -mx-4">
            {posts.map((post) => (
              <div 
                key={post.id}
                className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333333%] px-4 min-w-0"
              >
                <article className="group flex flex-col bg-zionsBlue/20 border border-zionsBlue hover:border-zionsCyan/35 transition-all duration-300 h-full p-6">
                  {/* Article Thumbnail Viewport */}
                  <div className="relative w-full aspect-[16/10] bg-zionsDark border border-zionsBlue mb-5 overflow-hidden">
                    <Image
                      src={post.imageUrl || '/images/fallback-analytic.jpg'}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-90"
                    />
                    
                    {/* Viewport corner markers */}
                    <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 border-t border-l border-zionsCyan/30 z-10" />
                    <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 border-t border-r border-zionsCyan/30 z-10" />
                    <div className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 border-b border-l border-zionsCyan/30 z-10" />
                    <div className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 border-b border-r border-zionsCyan/30 z-10" />
                  </div>

                  {/* Metadata Date */}
                  <div className="mb-2.5 flex items-center gap-2">
                    <span className="w-1 h-1 bg-zionsCyan rounded-full" />
                    <time className="font-mono text-xs font-bold tracking-wider text-zionsCyan/80">
                      {post.date}
                    </time>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold font-sans text-white leading-snug mb-3 group-hover:text-zionsCyan transition-colors duration-300">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-slate-400 text-xs font-sans font-light leading-relaxed mb-6 flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Read Article Trigger link */}
                  <Link 
                    href={`/conteudo/${post.id}`}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-zionsCyan group-hover:text-zionsYellow transition-colors duration-300 mt-auto uppercase"
                  >
                    Ler artigo completo
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">➔</span>
                  </Link>
                </article>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
