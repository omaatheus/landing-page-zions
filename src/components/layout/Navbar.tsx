'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';
import Image from 'next/image';


// Icon for the logo representing computer vision / scanner
const LogoIcon = () => (
  <Image 
    src="/assets/images/zions-logo.png" 
    alt="Zions Vision Logo" 
    width={120} 
    height={120} 
  />
);

// Chevron Icon for dropdown
const ChevronDownIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg 
    className={className} 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth="2.5"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

// Menu Toggle Hamburger/Close Icon
const MenuIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg 
    className="w-6 h-6" 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth="2"
  >
    {isOpen ? (
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    )}
  </svg>
);

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Monitor scrolling to add solid background and bottom border
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSolutionsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const solutions = [
    { name: 'Heimdall', desc: 'Plataforma de analíticos de IA.', path: '/heimdall' },
    { name: 'Zeus Vision', desc: 'Gravação em nuvem ou local.', path: '/zeus-vision' },
    { name: 'Toque Toque', desc: 'Interfone inteligente.', path: '/toque-toque' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-zionsDark border-b border-zionsBlue py-4' 
          : 'bg-transparent border-b border-zionsCyan/10 py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none">
          <LogoIcon />
          
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link 
            href="/"
            className="font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan transition-colors"
          >
            INÍCIO
          </Link>
          
          {/* Solutions Dropdown Menu */}
          <div 
            ref={dropdownRef}
            className="relative group"
            onMouseEnter={() => setIsSolutionsOpen(true)}
            onMouseLeave={() => setIsSolutionsOpen(false)}
          >
            <button 
              className="flex items-center gap-1 font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan transition-colors focus:outline-none cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setIsSolutionsOpen(!isSolutionsOpen);
              }}
              aria-expanded={isSolutionsOpen}
            >
              SOLUÇÕES
              <ChevronDownIcon className={`w-3.5 h-3.5 transition-transform duration-300 ${isSolutionsOpen ? 'rotate-180 text-zionsCyan' : 'group-hover:rotate-180 group-hover:text-zionsCyan'}`} />
            </button>

            {/* Dropdown Box (Cybernetic style: bg-zionsDark, border-zionsCyan/30, shadow-cyan-glow) */}
            <div 
              className={`absolute left-0 top-full pt-3 w-80 transition-all duration-300 transform opacity-0 invisible translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto ${
                isSolutionsOpen ? '!opacity-100 !visible !translate-y-0 !pointer-events-auto' : ''
              }`}
            >
              <div className="bg-zionsDark border border-zionsCyan/30 shadow-cyan-glow p-4">
                <div className="grid gap-4">
                  {solutions.map((item, idx) => (
                    <Link 
                      key={idx} 
                      href={item.path}
                      className="group/item flex flex-col p-2 hover:bg-zionsCyan/5 border border-transparent hover:border-zionsCyan/20 transition-all"
                    >
                      <span className="font-mono text-xs font-bold text-slate-200 group-hover/item:text-zionsCyan transition-colors">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-slate-500 mt-1">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link 
            href="/areas-atuacao" 
            className="font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan transition-colors"
          >
            ÁREAS DE ATUAÇÃO
          </Link>
          
          <Link 
            href="/sobre-zions" 
            className="font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan transition-colors"
          >
            SOBRE A ZIONS
          </Link>
          
          <Link 
            href="/conteudo" 
            className="font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan transition-colors"
          >
            CONTEÚDO
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button variant="solid" size="sm">
            AGENDAR DEMO
          </Button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button 
          className="lg:hidden text-slate-300 hover:text-zionsCyan focus:outline-none cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <MenuIcon isOpen={isMobileMenuOpen} />
        </button>
      </div>

      {/* Mobile Navigation Drawer (Solid design, no fuzzy glass effects) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-zionsDark border-b border-zionsBlue shadow-2xl py-6 px-8 animate-fade-in">
          <nav className="flex flex-col gap-5">
            <Link 
              href="/"    
              className="font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan py-1 border-b border-zionsBlue/30"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              HOME
            </Link>
            
            <div className="flex flex-col gap-2">
              <button 
                className="flex items-center justify-between font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan py-1 border-b border-zionsBlue/30 text-left"
                onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
              >
                <span>SOLUÇÕES</span>
                <ChevronDownIcon className={`w-3.5 h-3.5 transition-transform ${isSolutionsOpen ? 'rotate-180 text-zionsCyan' : ''}`} />
              </button>
              
              {isSolutionsOpen && (
                <div className="pl-4 flex flex-col gap-3 mt-1 border-l border-zionsBlue">
                  {solutions.map((item, idx) => (
                    <Link
                      key={idx}
                      href={`/solucoes#${idx}`}
                      className="font-mono text-[11px] text-slate-400 hover:text-zionsCyan"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              href="/areas-atuacao" 
              className="font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan py-1 border-b border-zionsBlue/30"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              ÁREAS DE ATUAÇÃO
            </Link >
            
            <Link 
              href="/sobre-zions" 
              className="font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan py-1 border-b border-zionsBlue/30"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              SOBRE A ZIONS
            </Link >
            
            <Link 
              href="/conteudo" 
              className="font-mono text-xs font-semibold tracking-wider text-slate-300 hover:text-zionsCyan py-1 border-b border-zionsBlue/30"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              CONTEÚDO
            </Link >

            <div className="pt-4">
              <Button variant="solid" size="md" fullWidth>
                AGENDAR DEMO
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
