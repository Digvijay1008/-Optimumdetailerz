import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Shield, Flame, Eye } from 'lucide-react';

export function PpfBenefits() {
  return (
    <section id="benefits" className="w-full bg-[#0d0d0e] py-20 md:py-28 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        {/* Header with High-Legibility Contrast */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-orange-brand" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-brand">
                Physical Shield Architecture
              </span>
            </div>
            <h2 className="font-display text-[32px] md:text-[44px] text-soft-white leading-[1.1] tracking-tight text-balance">
              The physics of thermoplastic paint defense.
            </h2>
          </div>
          <p className="text-[14px] text-silver/80 font-light leading-relaxed max-w-md">
            Coatings deflect chemicals; only Paint Protection Film (PPF) stops physical mass. It is a 200-micron sacrificial shield installed with wrapped, invisible edges.
          </p>
        </div>

        {/* Asymmetrical Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left: 3 Precision Technical Pillars (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
            
            {/* Mechanism 1 */}
            <div className="p-6 bg-carbon/40 border border-white/5 hover:border-orange-brand/30 transition-colors rounded-[2px]">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-4 h-4 text-orange-brand" />
                <h3 className="text-[13px] font-bold uppercase tracking-[0.15em] text-soft-white">
                  Kinetic Energy Absorption
                </h3>
              </div>
              <p className="text-[13px] text-silver font-light leading-relaxed">
                The elastomeric TPU core dampens and disperses the impact of highway stone gravel and Mumbai road debris, preventing paint chipping and primer exposure.
              </p>
            </div>

            {/* Mechanism 2 */}
            <div className="p-6 bg-carbon/40 border border-white/5 hover:border-orange-brand/30 transition-colors rounded-[2px]">
              <div className="flex items-center gap-3 mb-3">
                <Flame className="w-4 h-4 text-orange-brand" />
                <h3 className="text-[13px] font-bold uppercase tracking-[0.15em] text-soft-white">
                  Heat-Activated Self-Healing
                </h3>
              </div>
              <p className="text-[13px] text-silver font-light leading-relaxed">
                Micro-scratches and wash swirls in the top clear coat automatically reflow and vanish under sunlight or warm engine bay temperatures above 50°C.
              </p>
            </div>

            {/* Mechanism 3 */}
            <div className="p-6 bg-carbon/40 border border-white/5 hover:border-orange-brand/30 transition-colors rounded-[2px]">
              <div className="flex items-center gap-3 mb-3">
                <Eye className="w-4 h-4 text-orange-brand" />
                <h3 className="text-[13px] font-bold uppercase tracking-[0.15em] text-soft-white">
                  Optical Purity & Non-Yellowing
                </h3>
              </div>
              <p className="text-[13px] text-silver font-light leading-relaxed">
                German BASF aliphatic polymers resist oxidation and UV yellowing, maintaining true factory paint flake depth with zero added orange peel distortion.
              </p>
            </div>

          </div>

          {/* Right: Studio Installation Showcase with Telemetry (7 cols) */}
          <div className="lg:col-span-7 relative aspect-[16/10] bg-carbon rounded-[2px] overflow-hidden border border-white/10 group order-1 lg:order-2">
            <Image
              src="/assets/cars/Toyota Fortuner/Toyota_Fortuner_3.jpg"
              alt="Toyota Fortuner PPF installation and edge tucking at Optimum Detailerz Mumbai"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

            {/* Specular Top Line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

            {/* Bottom Telemetry Bar */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 p-4 bg-obsidian/85 backdrop-blur-md border border-white/10 rounded-[2px]">
              <div>
                <span className="block text-[9px] font-mono tracking-[0.2em] uppercase text-muted-silver">Film Thickness</span>
                <span className="text-[13px] font-semibold text-soft-white">195 – 215 Microns</span>
              </div>
              <div className="w-px h-8 bg-white/10 hidden sm:block" />
              <div>
                <span className="block text-[9px] font-mono tracking-[0.2em] uppercase text-muted-silver">Polymer Base</span>
                <span className="text-[13px] font-semibold text-soft-white">BASF RODIM TPU</span>
              </div>
              <div className="w-px h-8 bg-white/10 hidden sm:block" />
              <div>
                <span className="block text-[9px] font-mono tracking-[0.2em] uppercase text-muted-silver">Installation</span>
                <span className="text-[13px] font-semibold text-orange-brand">Full Edge-Tuck Wrap</span>
              </div>
            </div>
          </div>

        </div>

      </Container>
    </section>
  );
}
