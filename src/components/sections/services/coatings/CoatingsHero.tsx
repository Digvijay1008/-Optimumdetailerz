'use client';

import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { useConsultation } from '@/components/providers/ConsultationProvider';
import { Container } from '@/components/ui/Container';

export function CoatingsHero() {
  const { openConsultation } = useConsultation();

  return (
    <section className="relative w-full min-h-[70vh] md:min-h-[78vh] flex items-center overflow-hidden bg-[#090A0B] pt-28 md:pt-36 pb-16 md:pb-24">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_4.jpg')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/70 to-[#090A0B]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B] via-[#090A0B]/80 to-transparent md:to-[#090A0B]/20" />
      </div>

      <Container className="relative z-10 px-6 md:px-8">
        <div className="max-w-3xl flex flex-col items-start">
          
          <div className="flex items-center gap-3 mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D99036]">
              Ceramic &amp; Graphene Protection · Mumbai
            </span>
          </div>

          <h1 
            className="font-display text-[48px] md:text-[64px] lg:text-[76px] text-soft-white leading-[1.05] mb-8 tracking-tight opacity-0 animate-fade-in-up"
            style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
          >
            Depth you can see.<br />
            Protection you can feel.
          </h1>

          <p 
            className="text-[16px] md:text-[18px] text-silver font-light leading-relaxed mb-12 max-w-xl opacity-0 animate-fade-in-up"
            style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
          >
            A durable SiO₂ coating that bonds directly to your clearcoat, deepening paint gloss, repelling Mumbai rain and grime, and making weekly washing noticeably safer.
          </p>

          <div 
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '700ms', animationFillMode: 'forwards' }}
          >
            <button 
              onClick={() => openConsultation('Ceramic')}
              className="group flex items-center justify-center gap-3 bg-[#D99036] text-[#090A0B] px-8 h-[52px] rounded-full text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-[#BD762D] transition-all duration-300 shadow-sm"
            >
              <span>Discuss Coatings</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="#finish" 
              className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.1em] text-soft-white hover:text-silver transition-colors duration-300"
            >
              <span>See the Finish</span>
              <ArrowDown className="w-3.5 h-3.5 text-orange-brand group-hover:translate-y-1 transition-transform duration-300" />
            </a>
          </div>

        </div>
      </Container>
    </section>
  );
}
