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
    <section className="w-full bg-[#090A0B] py-20 md:py-28 border-t border-white/10">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col items-center text-center mb-14">
          <h2 className="font-display text-[34px] md:text-[46px] text-[#F7F7F5] leading-[1.1] mb-4 tracking-tight">
            Not sure what your car needs?
          </h2>
          <p className="text-[15px] text-[#A7A7A7] font-light max-w-lg">
            Find the scenario that best describes what you&apos;re trying to achieve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {SCENARIOS.map((scenario, idx) => (
            <div 
              key={idx}
              className="flex flex-col bg-[#151719] border border-white/10 rounded-[2px] p-7 hover:border-[#D99036]/50 transition-all duration-300"
            >
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#D99036] mb-5 block">
                {scenario.title}
              </span>
              <p className="text-[16px] md:text-[17px] font-display text-[#F7F7F5] leading-relaxed mb-8 italic">
                {scenario.quote}
              </p>
              
              <div className="mt-auto">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.15em] text-[#A7A7A7] block mb-3">
                  Likely Match
                </span>
                <button
                  onClick={() => openConsultation(scenario.serviceId)}
                  className="group flex items-center justify-between w-full text-left bg-[#090A0B] px-5 py-3 rounded-full border border-white/15 hover:border-[#D99036] transition-colors"
                >
                  <span className="text-[11px] font-bold tracking-[0.08em] text-[#F7F7F5] uppercase">
                    {scenario.recommendation}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#D99036] group-hover:translate-x-1 transition-transform shrink-0" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}
