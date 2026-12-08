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
  return (
    <section id="index" className="w-full bg-obsidian py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-12">
          
          <div className="md:w-1/3">
            <h2 className="text-[14px] font-bold uppercase tracking-[0.2em] text-silver mb-4">
              Core Services
            </h2>
            <p className="text-[13px] text-muted-silver max-w-[280px] leading-relaxed">
              Our verified systems designed for uncompromising surface protection and preservation.
            </p>
          </div>

          <div className="md:w-2/3 flex flex-col gap-6">
            {SERVICES_INDEX.map((service, idx) => (
              <a 
                key={service.id}
                href={`#${service.anchor}`}
                className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-orange-brand/50 transition-colors"
              >
                <div className="flex items-center gap-6 md:gap-12">
                  <span className="text-[12px] font-mono tracking-[0.2em] text-muted-silver group-hover:text-gold-brand transition-colors">
                    {service.id}
                  </span>
                  <span className="text-[16px] md:text-[20px] font-bold tracking-[0.15em] text-soft-white group-hover:text-orange-brand transition-colors">
                    {service.title}
                  </span>
                </div>
                <ArrowDown className="w-5 h-5 text-silver group-hover:text-orange-brand transition-colors" />
              </a>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}
