'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowDown } from 'lucide-react';

const SERVICES_INDEX = [
  { id: '01', title: 'PAINT PROTECTION FILM', anchor: 'ppf' },
  { id: '02', title: 'CERAMIC / GRAPHENE PROTECTION', anchor: 'coatings' },
  { id: '03', title: 'PAINT CORRECTION', anchor: 'paint-correction' },
  { id: '04', title: 'DETAILING / RESTORATION', anchor: 'detailing' },
];

export function ServiceIndex() {
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    anchor: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(anchor);
    if (!target) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });

    window.history.replaceState(null, '', `#${anchor}`);
  };

  return (
    <section id="index" className="w-full bg-[#090A0B] py-20 md:py-24 border-t border-white/10">
      <Container className="px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-12">
          
          <div className="md:w-1/3">
            <h2 className="text-[12px] font-mono font-bold uppercase tracking-[0.2em] text-[#D99036] mb-4">
              Core Services
            </h2>
            <p className="text-[14px] text-[#A7A7A7] max-w-[280px] leading-relaxed">
              Four core services performed in our Chembur studio—click any discipline below to see what it covers and what it does not.
            </p>
          </div>

          <div className="md:w-2/3 flex flex-col">
            {SERVICES_INDEX.map((service) => (
              <a 
                key={service.id}
                href={`#${service.anchor}`}
                onClick={(e) => handleSmoothScroll(e, service.anchor)}
                className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-[#D99036]/60 transition-colors"
              >
                <div className="flex items-center gap-6 md:gap-12">
                  <span className="text-[12px] font-mono tracking-[0.2em] text-[#A7A7A7] group-hover:text-[#D99036] transition-colors">
                    {service.id}
                  </span>
                  <span className="text-[16px] md:text-[20px] font-display font-medium tracking-[0.06em] text-[#F7F7F5] group-hover:text-[#D99036] transition-colors">
                    {service.title}
                  </span>
                </div>
                <ArrowDown className="w-5 h-5 text-[#A7A7A7] group-hover:text-[#D99036] group-hover:translate-y-1 transition-all" />
              </a>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}
