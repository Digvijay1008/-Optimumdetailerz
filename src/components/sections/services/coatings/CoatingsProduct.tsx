import React from 'react';
import { Container } from '@/components/ui/Container';

export function CoatingsProduct() {
  return (
    <section className="w-full bg-[#0a0a0b] py-24 md:py-32 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-4">
            The Systems We Trust
          </span>
          <h2 className="font-display text-[32px] md:text-[48px] text-soft-white leading-[1.1] mb-6 tracking-tight">
            DE+ Graphene+ & ONYX
          </h2>
          <p className="text-[15px] text-silver leading-relaxed">
            We do not use unverified coatings or exaggerate durability. We exclusively apply professional-grade systems from DE+ and ONYX, selected for their verified chemical resistance, real-world longevity, and intense visual clarity.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-4xl aspect-[2/1] bg-carbon/20 border border-white/5 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-obsidian via-carbon to-obsidian opacity-80" />
            <div className="relative z-10 flex flex-col items-center gap-2">
              <span className="text-[18px] md:text-[24px] font-bold tracking-[0.2em] text-white/90 uppercase">
                Professional Systems
              </span>
              <span className="text-[12px] font-mono tracking-[0.1em] text-gold-brand">
                Strictly applied by certified detailers
              </span>
            </div>
          </div>
        </div>

      </Container>
    </section>
  );
}
