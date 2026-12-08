'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowRight } from 'lucide-react';
import { useConsultation } from '@/components/providers/ConsultationProvider';

const SCENARIOS = [
  {
    title: 'New Car',
    quote: '"I want to preserve the factory finish and avoid rock chips."',
    recommendation: 'Paint Protection Film (PPF)',
    serviceId: 'PPF'
  },
  {
    title: 'Swirls / Dull Paint',
    quote: '"My car has lost its shine. I want the finish restored."',
    recommendation: 'Paint Correction + Ceramic Coating',
    serviceId: 'Correction'
  },
  {
    title: 'Easier Maintenance',
    quote: '"I want deep gloss and easier washing without waxing."',
    recommendation: 'Ceramic / Graphene Coating',
    serviceId: 'Ceramic'
  },
  {
    title: 'Not Sure',
    quote: '"I\'d rather have the car inspected professionally."',
    recommendation: 'Book a Consultation',
    serviceId: 'Not Sure'
  }
];

export function DecisionSection() {
  const { openConsultation } = useConsultation();

  return (
    <section className="w-full bg-obsidian py-24 md:py-32 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-display text-[36px] md:text-[48px] text-soft-white leading-[1.1] mb-6 tracking-tight">
            Not sure what your car needs?
          </h2>
          <p className="text-[15px] text-silver font-light max-w-lg">
            Find the scenario that best describes what you're trying to achieve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {SCENARIOS.map((scenario, idx) => (
            <div 
              key={idx}
              className="flex flex-col bg-carbon/20 border border-white/5 p-8 hover:bg-white/[0.02] hover:border-orange-brand/30 transition-all duration-300"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-6 block">
                {scenario.title}
              </span>
              <p className="text-[16px] md:text-[18px] font-display text-soft-white leading-relaxed mb-8 italic">
                {scenario.quote}
              </p>
              
              <div className="mt-auto">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-silver block mb-3">
                  Likely Match
                </span>
                <button
                  onClick={() => openConsultation(scenario.serviceId)}
                  className="group flex items-center justify-between w-full text-left bg-white/5 px-4 py-3 border border-white/10 hover:border-orange-brand transition-colors"
                >
                  <span className="text-[12px] font-bold tracking-[0.1em] text-soft-white uppercase">
                    {scenario.recommendation}
                  </span>
                  <ArrowRight className="w-4 h-4 text-orange-brand group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}
