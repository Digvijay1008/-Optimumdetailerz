'use client';

import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { useConsultation } from '@/components/providers/ConsultationProvider';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function ServicesHero() {
  const { openConsultation } = useConsultation();

  return (
    <section className="relative w-full min-h-[72vh] flex items-center overflow-hidden bg-[#090A0B] pt-28 md:pt-36 pb-16 md:pb-24">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/images/feature-3.png')] bg-cover bg-center opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/55 to-[#090A0B]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B] via-[#090A0B]/80 to-transparent md:to-[#090A0B]/20" />
      </div>

      <Container className="relative z-10 px-6 md:px-8">
        <div className="max-w-3xl flex flex-col items-start">
          
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D99036]">
              Our Expertise · Chembur Studio
            </span>
          </div>

          {/* Headline */}
          <h1 
            className="font-display text-hero-editorial text-[#F7F7F5] mb-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '250ms', animationFillMode: 'forwards' }}
          >
            Protection isn&apos;t<br />
            <span className="text-[#D99036]">one-size-fits-all.</span>
          </h1>

          {/* Supporting Copy */}
          <p 
            className="text-[16px] md:text-[18px] text-[#A7A7A7] font-light leading-relaxed mb-10 max-w-xl opacity-0 animate-fade-in-up"
            style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}
          >
            Every finish, every car, and every owner has different needs. We start with the vehicle — then recommend what actually makes sense.
          </p>

          <div 
            className="flex flex-col sm:flex-row items-start sm:items-center gap-5 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '550ms', animationFillMode: 'forwards' }}
          >
            <Button
              variant="consultation"
              className="bg-[#D99036] hover:bg-[#BD762D] text-[#090A0B] rounded-full"
            >
              Book Your Consultation
            </Button>
            <Button variant="text" href="#index">
              Explore Services
            </Button>
          </div>

        </div>
      </Container>
    </section>
  );
}
