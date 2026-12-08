'use client';

import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { useConsultation } from '@/components/providers/ConsultationProvider';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function ServicesHero() {
  const { openConsultation } = useConsultation();

  return (
    <section className="relative w-full min-h-[70vh] flex items-center overflow-hidden bg-[#0a0a0b] pt-[var(--nav-offset)]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/assets/cars/Porsche%20in%20hand/Porsche_in_hand_1.jpg')] bg-cover bg-center opacity-40 scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b] via-[#0a0a0b]/80 to-transparent md:to-[#0a0a0b]/20" />
      </div>

      <Container className="relative z-10 px-6 md:px-8">
        <div className="max-w-3xl flex flex-col items-start pt-12 md:pt-0">
          
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
            <div className="w-8 h-[1px] bg-orange-brand" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-brand">
              Our Expertise
            </span>
          </div>

          {/* Headline */}
          <h1 
            className="font-display text-hero-editorial text-soft-white mb-8 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
          >
            Protection isn't<br />
            one-size-fits-all.
          </h1>

          {/* Supporting Copy */}
          <p 
            className="text-[16px] md:text-[18px] text-silver font-light leading-relaxed mb-12 max-w-xl opacity-0 animate-fade-in-up"
            style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
          >
            Every finish, every car, and every owner has different needs. We start with the vehicle — then recommend what actually makes sense.
          </p>

          <div 
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '700ms', animationFillMode: 'forwards' }}
          >
            <Button variant="consultation" />
            <Button variant="text" href="#services-index">
              Explore Services
            </Button>
          </div>

        </div>
      </Container>
    </section>
  );
}
