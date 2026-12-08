import React from 'react';
import { Container } from '@/components/ui/Container';

export function PpfProduct() {
  return (
    <section className="w-full bg-[#0d0d0e] py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">
          
          <div className="w-full md:w-5/12 flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-4">
              The Film We Trust
            </span>
            <h2 className="text-[28px] md:text-[36px] font-display text-soft-white leading-[1.2] tracking-tight mb-6">
              BASF RODIM
            </h2>
            <p className="text-[15px] text-silver leading-relaxed mb-8">
              We exclusively utilize BASF RODIM R3 Pro and R-Star systems. We select our films based on verified optical clarity, adhesive reliability, and resistance to environmental degradation—not marketing hype.
            </p>
            
            <ul className="flex flex-col gap-4">
              <li className="flex items-center gap-4 border-b border-white/5 pb-4">
                <span className="text-[12px] font-mono tracking-[0.1em] text-orange-brand">01</span>
                <span className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white">High-Grade Optical Clarity</span>
              </li>
              <li className="flex items-center gap-4 border-b border-white/5 pb-4">
                <span className="text-[12px] font-mono tracking-[0.1em] text-orange-brand">02</span>
                <span className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white">Reliable Adhesive System</span>
              </li>
              <li className="flex items-center gap-4 border-b border-white/5 pb-4">
                <span className="text-[12px] font-mono tracking-[0.1em] text-orange-brand">03</span>
                <span className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white">Self-Healing Properties</span>
              </li>
            </ul>
          </div>

          <div className="w-full md:w-7/12">
            {/* Visual Representation rather than a literal product shot if we don't have one */}
            <div className="relative aspect-[4/3] w-full bg-carbon/20 flex items-center justify-center border border-white/5">
              <div className="absolute inset-0 bg-gradient-to-tr from-obsidian via-carbon to-obsidian opacity-80" />
              <div className="relative z-10 flex flex-col items-center text-center p-8">
                <h3 className="font-display text-[32px] md:text-[48px] text-white/90 mb-2">RODIM</h3>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-silver">By BASF</span>
              </div>
            </div>
          </div>

        </div>

      </Container>
    </section>
  );
}
