'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '../ui/Container';
import { ArrowRight, Calendar } from 'lucide-react';
import { useConsultation } from '../providers/ConsultationProvider';

const SERVICES = [
  {
    id: '01',
    shortName: 'PPF Film',
    name: 'Paint Protection Film',
    consultKey: 'Paint Protection Film (PPF)',
    outcome: 'Protect the finish.\nPreserve the character.',
    benefits: [
      'Physical impact & scratch defense',
      'High-grade optical clarity',
      'BASF RODIM R3 Pro & R-Star systems',
    ],
    specBadge: '195–215 Microns · Self-Healing TPU',
    image: '/assets/cars/Toyota%20Fortuner/Toyota_Fortuner_3.jpg',
    link: '/services/ppf',
  },
  {
    id: '02',
    shortName: 'Ceramic',
    name: 'Ceramic Coatings',
    consultKey: 'Ceramic Coating',
    outcome: 'Unmatched gloss.\nSuperior maintenance.',
    benefits: [
      'Intense, mirror-like depth',
      'Chemical & UV resistance',
      'DE+ Graphene+ & ONYX systems',
    ],
    specBadge: 'SiO₂ Covalent Bond · Coastal Humidity Shield',
    image: '/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_4.jpg',
    link: '/services/ceramic-coating',
  },
  {
    id: '03',
    shortName: 'Correction',
    name: 'Paint Correction',
    consultKey: 'Paint Correction',
    outcome: 'Restore clarity before\nyou protect it.',
    benefits: [
      'Multi-stage defect removal',
      'Swirl mark & oxidation elimination',
      'Flawless surface preparation',
    ],
    specBadge: '5000K CRI 95+ Inspection · Zero Fillers',
    image: '/assets/cars/Audi%20Q8/Audi_Q8_1.webp',
    link: '/services#paint-correction',
  },
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { openConsultation } = useConsultation();
  const activeService = SERVICES[activeIndex];

  return (
    <section
      id="services"
      className="relative w-full bg-[#0d0d0e] py-16 md:py-[clamp(96px,8vw,144px)] border-t border-white/5"
    >
      <Container className="px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
          <div className="flex flex-col items-start text-left">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-orange-brand" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-orange-brand">
                Our Expertise
              </span>
            </div>
            <h2 className="font-display font-normal text-soft-white leading-[1.1] mb-3 text-[32px] sm:text-h3 md:text-h2 tracking-tight">
              Protection engineered<br className="hidden md:block" /> around your car.
            </h2>
            <p className="text-[14px] md:text-[15px] text-silver font-light">
              Not packages built around a sales target.
            </p>
          </div>

          <Link
            href="/services"
            className="hidden md:inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-silver hover:text-orange-brand transition-colors border-b border-white/10 hover:border-orange-brand pb-2 w-fit"
          >
            Compare All Services
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Interactive Service Selector Tabs (Compact on Mobile, Clean Bar on Desktop) */}
        <div
          role="tablist"
          aria-label="Core studio services"
          className="grid grid-cols-3 gap-2 md:gap-4 mb-8 md:mb-12"
        >
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={service.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 p-3 sm:p-5 rounded-[4px] border text-left transition-all duration-300 min-h-[52px] ${
                  isActive
                    ? 'bg-elevated border-orange-brand/70 text-soft-white'
                    : 'bg-carbon/40 border-white/8 text-silver hover:bg-carbon hover:border-white/20'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-x-0 top-0 h-[2px] bg-orange-brand" />
                )}
                <div className="flex items-center gap-2 sm:gap-3">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isActive ? 'text-orange-brand' : 'text-muted-silver'
                    }`}
                  >
                    {service.id}
                  </span>
                  <span className="text-[12px] sm:text-[14px] font-display font-semibold tracking-tight leading-tight">
                    <span className="sm:hidden">{service.shortName}</span>
                    <span className="hidden sm:inline">{service.name}</span>
                  </span>
                </div>
                <ArrowRight
                  className={`hidden md:block w-4 h-4 shrink-0 transition-transform duration-300 ${
                    isActive
                      ? 'text-orange-brand translate-x-0.5'
                      : 'text-muted-silver/50'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Service Stage (All panels rendered in SSR HTML for crawlability) */}
        <div>
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={service.id}
                role="tabpanel"
                aria-hidden={!isActive}
                className={
                  isActive
                    ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center bg-carbon/30 border border-white/8 rounded-[4px] p-5 sm:p-8 lg:p-12'
                    : 'hidden'
                }
              >
                {/* Image Block */}
                <div className="lg:col-span-7 relative overflow-hidden bg-carbon border border-white/10 rounded-[2px] aspect-[16/10] sm:aspect-[16/10]">
                  <Image
                    src={decodeURIComponent(service.image)}
                    alt={`${service.name} at Optimum Detailerz Mumbai`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 bg-obsidian/85 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-[2px]">
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-gold-brand">
                      {service.specBadge}
                    </span>
                  </div>
                </div>

                {/* Copy & Actions */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono text-orange-brand tracking-[0.2em]">
                      {service.id}
                    </span>
                    <div className="h-[1px] w-10 bg-white/15" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-brand">
                      {service.name}
                    </span>
                  </div>

                  <h3 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] text-soft-white leading-[1.1] mb-6 tracking-tight whitespace-pre-line">
                    {service.outcome}
                  </h3>

                  <ul className="flex flex-col gap-3 mb-8 border-l border-white/10 pl-5">
                    {service.benefits.map((benefit, i) => (
                      <li
                        key={i}
                        className="text-[14px] sm:text-[15px] text-silver font-light flex items-center gap-3"
                      >
                        <span className="w-1.5 h-1.5 bg-orange-brand/70 rounded-full shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={service.link}
                      className="group inline-flex items-center justify-center gap-2.5 px-5 h-[44px] rounded-[4px] bg-orange-brand text-obsidian text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-orange-brand/90 transition-colors"
                    >
                      Explore {service.shortName}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => openConsultation(service.consultKey)}
                      className="inline-flex items-center justify-center gap-2 px-5 h-[44px] rounded-[4px] border border-white/15 text-soft-white hover:border-orange-brand/60 text-[11px] font-bold uppercase tracking-[0.15em] transition-colors"
                    >
                      <Calendar className="w-3.5 h-3.5 text-orange-brand" />
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
