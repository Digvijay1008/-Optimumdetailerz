import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Layers, Droplets, ShieldCheck } from 'lucide-react';

export function CoatingsBenefits() {
  return (
    <section className="w-full bg-[#0d0d0e] py-20 md:py-28 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        {/* Header with Technical Tone */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-gold-brand" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand">
                Chemical Architecture
              </span>
            </div>
            <h2 className="font-display text-[32px] md:text-[44px] text-soft-white leading-[1.1] tracking-tight text-balance">
              What genuine ceramic coating achieves on paint.
            </h2>
          </div>
          <p className="text-[14px] text-silver/80 font-light leading-relaxed max-w-md">
            Not a wax, not a polish, and not an invincible barrier. Ceramic coating is a permanent liquid quartz (SiO₂) polymer that cures into your factory clear coat.
          </p>
        </div>

        {/* Asymmetric 55/45 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left: Macro Studio Showcase with Technical Telemetry Overlay (7 cols) */}
          <div className="lg:col-span-7 relative aspect-[16/10] bg-carbon rounded-[2px] overflow-hidden border border-white/10 group">
            <Image
              src="/assets/cars/Range Rover Autobiography/Range_Rover_Autobiography_4.jpg"
              alt="Range Rover ceramic coating gloss reflection at Optimum Detailerz Mumbai"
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
                <span className="block text-[9px] font-mono tracking-[0.2em] uppercase text-muted-silver">Contact Angle</span>
                <span className="text-[13px] font-semibold text-soft-white">110°+ Hydrophobic</span>
              </div>
              <div className="w-px h-8 bg-white/10 hidden sm:block" />
              <div>
                <span className="block text-[9px] font-mono tracking-[0.2em] uppercase text-muted-silver">Coating Matrix</span>
                <span className="text-[13px] font-semibold text-soft-white">Si-O-Si Covalent Bond</span>
              </div>
              <div className="w-px h-8 bg-white/10 hidden sm:block" />
              <div>
                <span className="block text-[9px] font-mono tracking-[0.2em] uppercase text-muted-silver">Chemical Defense</span>
                <span className="text-[13px] font-semibold text-gold-brand">pH 2 – pH 12 Resistance</span>
              </div>
            </div>
          </div>

          {/* Right: Technical Mechanism Points (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Mechanism 1 */}
            <div className="p-6 bg-carbon/40 border border-white/5 hover:border-gold-brand/30 transition-colors rounded-[2px]">
              <div className="flex items-center gap-3 mb-3">
                <Layers className="w-4 h-4 text-gold-brand" />
                <h3 className="text-[13px] font-bold uppercase tracking-[0.15em] text-soft-white">
                  Bonds Directly to Clearcoat
                </h3>
              </div>
              <p className="text-[13px] text-silver font-light leading-relaxed">
                Liquid ceramic penetrates microscopic pores in factory paint, forming a dense crystalline structure that permanently increases optical depth and specular reflection.
              </p>
            </div>

            {/* Mechanism 2 */}
            <div className="p-6 bg-carbon/40 border border-white/5 hover:border-gold-brand/30 transition-colors rounded-[2px]">
              <div className="flex items-center gap-3 mb-3">
                <Droplets className="w-4 h-4 text-gold-brand" />
                <h3 className="text-[13px] font-bold uppercase tracking-[0.15em] text-soft-white">
                  Self-Clearing Surface Tension
                </h3>
              </div>
              <p className="text-[13px] text-silver font-light leading-relaxed">
                By radically lowering surface energy, rainwater beads into spherical droplets that roll off at highway speeds, carrying road traffic film and airborne dust with them.
              </p>
            </div>

            {/* Mechanism 3 */}
            <div className="p-6 bg-carbon/40 border border-white/5 hover:border-gold-brand/30 transition-colors rounded-[2px]">
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="w-4 h-4 text-gold-brand" />
                <h3 className="text-[13px] font-bold uppercase tracking-[0.15em] text-soft-white">
                  Atmospheric & Chemical Shield
                </h3>
              </div>
              <p className="text-[13px] text-silver font-light leading-relaxed">
                Impervious to intense Mumbai coastal humidity, industrial fallout in the Chembur corridor, bird droppings, and UV-A/UV-B oxidation that dulls unsealed clear coats.
              </p>
            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
