'use client';

import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { useConsultation } from '@/components/providers/ConsultationProvider';
import { Container } from '@/components/ui/Container';

export function CoatingsHero() {
  const { openConsultation } = useConsultation();

  return (
    <section className="relative w-full min-h-[65vh] md:min-h-[75vh] flex items-center overflow-hidden bg-obsidian pt-24">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_4.jpg')] bg-cover bg-center opacity-40 scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent md:to-obsidian/20" />
      </div>

      <Container className="relative z-10 px-6 md:px-8">
        <div className="max-w-3xl flex flex-col items-start pt-12 md:pt-0">
          
          <div className="flex items-center gap-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
            <div className="w-8 h-[1px] bg-orange-brand" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-brand">
              Ceramic & Graphene Protection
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
            A semi-permanent molecular bond that amplifies your factory paint, delivering extreme gloss, intense hydrophobicity, and resistance to environmental contamination.
          </p>

          <div 
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '700ms', animationFillMode: 'forwards' }}
          >
            <button 
              onClick={() => openConsultation('Ceramic')}
              className="group flex items-center justify-center gap-3 bg-orange-brand text-soft-white px-8 h-[52px] rounded-[4px] text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-[#ff6a1a] transition-all duration-300 shadow-sm"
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
