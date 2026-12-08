import React from 'react';
import { Container } from '../ui/Container';
import { ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    id: '01',
    name: 'Paint Protection Film',
    outcome: 'Protect the finish.\nPreserve the character.',
    benefits: [
      'Physical impact & scratch defense',
      'High-grade optical clarity',
      'BASF RODIM R3 Pro & R-Star systems',
    ],
    image: '/assets/cars/Toyota%20Fortuner/Toyota_Fortuner_3.jpg',
    align: 'left',
    link: '/services/ppf',
  },
  {
    id: '02',
    name: 'Ceramic Coatings',
    outcome: 'Unmatched gloss.\nSuperior maintenance.',
    benefits: [
      'Intense, mirror-like depth',
      'Chemical & UV resistance',
      'DE+ Graphene+ & ONYX systems',
    ],
    image: '/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_4.jpg',
    align: 'right',
    link: '/services/ceramic-coating',
  },
  {
    id: '03',
    name: 'Paint Correction',
    outcome: 'Restore clarity before\nyou protect it.',
    benefits: [
      'Multi-stage defect removal',
      'Swirl mark & oxidation elimination',
      'Flawless surface preparation',
    ],
    image: '/assets/cars/Audi%20Q8/Audi_Q8_1.webp',
    align: 'left',
    link: '/services#paint-correction',
  }
];

export function ServicesSection() {
  return (
    <section className="relative w-full bg-[#0d0d0e] py-[clamp(100px,8vw,160px)] border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left mb-16 md:mb-24">
          <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
            <div className="w-8 h-[1px] bg-orange-brand" />
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-orange-brand">
              Our Expertise
            </span>
          </div>
          <h2 className="font-display font-normal text-soft-white leading-[1.1] mb-6 text-h3 md:text-h2 tracking-tight">
            Protection engineered<br className="hidden md:block" /> around your car.
          </h2>
          <p className="text-[14px] md:text-[15px] text-silver font-light">
            Not packages built around a sales target.
          </p>
        </div>

        {/* Services Showcase */}
        <div className="flex flex-col gap-24 md:gap-32">
          {SERVICES.map((service, index) => {
            const isTextLeft = service.align === 'left';

            return (
              <div 
                key={service.id} 
                className={`flex flex-col ${isTextLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-20`}
              >
                
                {/* Text Content */}
                <div className="w-full md:w-[45%] flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-sm font-mono text-muted-silver tracking-[0.2em]">{service.id}</span>
                    <div className="h-[1px] w-12 bg-white/10" />
                    <h3 className="text-[12px] font-bold uppercase tracking-[0.15em] text-gold-brand">
                      {service.name}
                    </h3>
                  </div>
                  
                  <h4 className="font-display text-[32px] md:text-[44px] lg:text-[52px] text-soft-white leading-[1.1] mb-8 tracking-tight whitespace-pre-line">
                    {service.outcome}
                  </h4>

                  <ul className="flex flex-col gap-4 mb-12 border-l border-white/5 pl-6">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="text-[15px] md:text-[16px] text-silver font-light flex items-center gap-3">
                        <span className="w-1 h-1 bg-white/20 rounded-full shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <a 
                    href={service.link}
                    className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-muted-silver hover:text-soft-white transition-colors duration-300 w-fit"
                  >
                    Explore Service
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:text-orange-brand transition-all duration-300" />
                  </a>
                </div>

                {/* Image Block */}
                <div className="w-full md:w-[55%] relative group overflow-hidden bg-carbon/50 border border-white/5 aspect-[4/3] md:aspect-[16/11]">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent pointer-events-none" />
                </div>

              </div>
            );
          })}
        </div>

      </Container>
    </section>
  );
}
