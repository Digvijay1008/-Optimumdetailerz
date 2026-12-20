'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '../ui/Container';
import { ArrowRight, Calendar } from 'lucide-react';
import { useConsultation } from '../providers/ConsultationProvider';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    id: '01',
    shortName: 'PPF',
    name: 'Paint Protection Film',
    consultKey: 'Paint Protection Film (PPF)',
    outcome: 'Protect the finish.\nPreserve the character.',
    description:
      'Self-healing polyurethane armor cut and tucked around high-impact panels to absorb stone chips, scuffs, and daily Mumbai traffic wear.',
    benefits: [
      'Physical impact & scratch defense',
      'High-grade optical clarity',
      'BASF RODIM R3 Pro & R-Star systems',
    ],
    specBadge: '195–215 Microns · Self-Healing TPU',
    image: '/assets/cars/BMW X5/BMW_X5_1.jpg',
    imageAlt: 'Silver BMW X5 under studio inspection lighting inside Optimum Detailerz Mumbai bay',
    imageCaption: 'High-Impact Film & Edge Tucking',
    link: '/services/ppf',
  },
  {
    id: '02',
    shortName: 'Ceramic',
    name: 'Ceramic Coatings',
    consultKey: 'Ceramic Coating',
    outcome: 'Deep gloss and\neasier routine washing.',
    description:
      'Covalent SiO₂ protection engineered for coastal humidity, acid rain, and UV exposure—making routine washes faster while deepening reflections.',
    benefits: [
      'Deep, reflective clearcoat gloss',
      'Chemical & UV resistance',
      'DE+ Graphene+ & ONYX systems',
    ],
    specBadge: 'SiO₂ Covalent Bond · Coastal Humidity Shield',
    image: '/assets/cars/porsche audi ferrari/porsche_audi_ferrari_19.jpg',
    imageAlt: 'Black Mercedes-Maybach S-Class mirror hood gloss at Optimum Detailerz Mumbai',
    imageCaption: 'Optical Depth & Hydrophobic Gloss',
    link: '/services/ceramic-coating',
  },
  {
    id: '03',
    shortName: 'Correction',
    name: 'Paint Correction',
    consultKey: 'Paint Correction',
    outcome: 'Restore clarity before\nyou protect it.',
    description:
      'Measured multi-stage compounding under 5000K inspection lights to permanently level swirls, wash marring, and haze before any film or coating.',
    benefits: [
      'Multi-stage defect removal',
      'Swirl mark & oxidation elimination',
      'Machine-leveled clearcoat before protection',
    ],
    specBadge: '5000K CRI 95+ Inspection · Zero Fillers',
    image: '/assets/cars/BMW M340i awaiting/BMW_M340i_awaiting_1.jpg',
    imageAlt: 'Red BMW M340i clearcoat clarity inside the Optimum Detailerz detailing bay',
    imageCaption: 'Multi-Stage Bay Correction',
    link: '/services#paint-correction',
  },
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { openConsultation } = useConsultation();
  const desktopStagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = desktopStagesRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let mm: gsap.MatchMedia | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();

        mm = gsap.matchMedia();
        mm.add('(min-width: 1024px)', () => {
          const stages = container.querySelectorAll<HTMLElement>('[data-service-stage]');

          stages.forEach((stage, idx) => {
            ScrollTrigger.create({
              trigger: stage,
              start: 'top 58%',
              end: 'bottom 42%',
              onEnter: () => setActiveIndex(idx),
              onEnterBack: () => setActiveIndex(idx),
            });

            if (prefersReduced) return;

            gsap.fromTo(
              stage,
              { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.35 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                opacity: 1,
                duration: 0.65,
                ease: 'power3.out',
                clearProps: 'clipPath',
                scrollTrigger: {
                  trigger: stage,
                  start: 'top 86%',
                  once: true,
                },
              }
            );

            const media = stage.querySelector<HTMLElement>('[data-service-media]');
            if (media) {
              gsap.fromTo(
                media,
                { scale: 1.05 },
                {
                  scale: 1,
                  duration: 0.7,
                  ease: 'power2.out',
                  clearProps: 'transform',
                  scrollTrigger: {
                    trigger: stage,
                    start: 'top 86%',
                    once: true,
                  },
                }
              );
            }
          });
        });
      },
      { rootMargin: '250px 0px' }
    );

    io.observe(container);

    return () => {
      io.disconnect();
      mm?.revert();
    };
  }, []);

  return (
    <section
      id="services"
      className="relative w-full bg-[#090A0B] py-16 md:py-24 lg:py-[clamp(96px,8vw,144px)] border-t border-white/10"
    >
      <Container className="px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14 lg:mb-16">
          <div className="flex flex-col items-start text-left max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D99036] mb-3">
              Core Disciplines
            </span>
            <h2 className="font-display font-normal text-[#F7F7F5] leading-[1.08] mb-3 text-[32px] sm:text-h3 md:text-h2 tracking-tight text-balance">
              Protection engineered<br className="hidden md:block" /> around your car.
            </h2>
            <p className="text-[14px] md:text-[15px] text-[#A7A7A7] font-light leading-relaxed max-w-xl">
              Three specialized disciplines executed inside our Chembur studio—scroll through each stage to inspect real scope and specifications.
            </p>
          </div>

          <Link
            href="/services"
            className="hidden md:inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#A7A7A7] hover:text-[#BD762D] transition-colors border-b border-white/15 hover:border-[#D99036] pb-2 w-fit shrink-0"
          >
            Compare All Services
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </ScrollReveal>

        {/* DESKTOP (1024px+): Sticky Editorial Split */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left Column: 3 Large Vertically Stacked Image Stages */}
          <div ref={desktopStagesRef} className="lg:col-span-7 flex flex-col gap-12 xl:gap-16">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <figure
                  key={service.id}
                  data-service-stage={idx}
                  className={`relative overflow-hidden bg-[#151719] rounded-[2px] border transition-colors duration-500 ${
                    isActive ? 'border-[#D99036]/55' : 'border-white/10'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <div
                      data-service-media
                      className="relative w-full h-full will-change-transform"
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1280px) 56vw, 760px"
                        className="object-cover object-center"
                      />
                    </div>
                    {/* Subtle editorial scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/85 via-[#090A0B]/10 to-transparent pointer-events-none" />

                    {/* Clean single bottom caption bar */}
                    <figcaption className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-semibold text-[#D99036] tracking-[0.16em]">
                          {service.id}
                        </span>
                        <span className="w-px h-3 bg-white/25" />
                        <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#F7F7F5]/90">
                          {service.imageCaption}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#D99036]">
                        {service.specBadge}
                      </span>
                    </figcaption>
                  </div>
                </figure>
              );
            })}
          </div>

          {/* Right Column: Sticky Editorial Service Information Panel */}
          <div className="lg:col-span-5 sticky top-24 self-start">
            {/* Compact progress indicator (clickable too) */}
            <div className="flex items-center gap-5 border-b border-white/10 pb-3 mb-5">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      const target = desktopStagesRef.current?.querySelector(
                        `[data-service-stage="${idx}"]`
                      );
                      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className={`relative pb-1 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 ${
                      isActive
                        ? 'text-[#D99036]'
                        : 'text-[#A7A7A7]/60 hover:text-[#F7F7F5]'
                    }`}
                  >
                    {service.id} {service.shortName}
                    <span
                      className={`absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#D99036] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Stacked panels stay mounted for smooth cross-fade + SSR SEO */}
            <div className="relative bg-[#151719] border border-white/10 rounded-[2px] p-6 xl:p-8">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={service.id}
                    aria-hidden={!isActive}
                    className={`transition-all duration-500 ease-out ${
                      isActive
                        ? 'opacity-100 translate-y-0 relative z-10 pointer-events-auto'
                        : 'opacity-0 translate-y-2 absolute inset-6 xl:inset-8 z-0 pointer-events-none'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3.5">
                      <span className="font-mono text-[11px] font-semibold text-[#D99036] tracking-[0.2em]">
                        {service.id}
                      </span>
                      <span className="h-px w-8 bg-[#D99036]/50" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D99036]">
                        {service.name}
                      </span>
                    </div>

                    <h3 className="font-display text-[28px] xl:text-[34px] text-[#F7F7F5] leading-[1.08] mb-3.5 tracking-tight whitespace-pre-line">
                      {service.outcome}
                    </h3>

                    <p className="text-[14px] text-[#A7A7A7] font-light leading-[1.6] mb-5">
                      {service.description}
                    </p>

                    <ul className="flex flex-col gap-2.5 mb-5 border-l border-white/10 pl-4">
                      {service.benefits.map((benefit, i) => (
                        <li
                          key={i}
                          className="text-[13px] xl:text-[14px] text-[#F7F7F5]/90 font-light flex items-center gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 bg-[#D99036] rounded-full shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>

                    <div className="border-t border-white/10 pt-4 mb-5">
                      <span className="text-[11px] font-mono text-[#D99036] tracking-[0.06em]">
                        {service.specBadge}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={service.link}
                        className="group inline-flex items-center justify-center gap-2.5 px-6 h-[44px] rounded-full bg-[#D99036] text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-[#BD762D] transition-colors"
                      >
                        Explore {service.shortName}
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => openConsultation(service.consultKey)}
                        className="inline-flex items-center justify-center gap-2 px-6 h-[44px] rounded-full border border-[#F7F7F5]/25 text-[#F7F7F5] hover:border-[#F7F7F5] hover:bg-[#F7F7F5]/5 text-[11px] font-bold uppercase tracking-[0.15em] transition-colors"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#D99036]" />
                        Enquire
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET (< 1024px): Instant Three-Tab Interaction */}
        <div className="lg:hidden">
          <div
            role="tablist"
            aria-label="Core studio services"
            className="grid grid-cols-3 gap-2 sm:gap-3 mb-6 sm:mb-8"
          >
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex flex-col sm:flex-row sm:items-center justify-center sm:justify-between gap-1 sm:gap-2.5 p-3 sm:p-4 rounded-[2px] border text-left transition-colors duration-200 min-h-[52px] ${
                    isActive
                      ? 'bg-[#151719] border-[#D99036]/70 text-[#F7F7F5]'
                      : 'bg-[#151719]/40 border-white/10 text-[#A7A7A7] hover:bg-[#151719]'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-x-0 top-0 h-[2px] bg-[#D99036]" />
                  )}
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isActive ? 'text-[#D99036]' : 'text-[#A7A7A7]/70'
                      }`}
                    >
                      {service.id}
                    </span>
                    <span className="text-[12px] sm:text-[13px] font-display font-semibold tracking-tight leading-tight">
                      <span className="sm:hidden">{service.shortName}</span>
                      <span className="hidden sm:inline">{service.name}</span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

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
                      ? 'grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center bg-[#151719] border border-white/10 rounded-[2px] p-4 sm:p-6 md:p-8'
                      : 'hidden'
                  }
                >
                  <div className="md:col-span-7 relative overflow-hidden bg-[#090A0B] border border-white/10 rounded-[2px] aspect-[16/10] sm:aspect-[4/3]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 58vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3 bg-[#090A0B]/85 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-[2px]">
                      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#D99036]">
                        {service.specBadge}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-5 flex flex-col justify-center">
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="text-xs font-mono text-[#D99036] tracking-[0.2em]">
                        {service.id}
                      </span>
                      <div className="h-px w-8 bg-white/15" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D99036]">
                        {service.name}
                      </span>
                    </div>

                    <h3 className="font-display text-[26px] sm:text-[30px] text-[#F7F7F5] leading-[1.1] mb-3 tracking-tight whitespace-pre-line">
                      {service.outcome}
                    </h3>

                    <p className="text-[14px] text-[#A7A7A7] font-light leading-[1.65] mb-5">
                      {service.description}
                    </p>

                    <ul className="flex flex-col gap-2.5 mb-6 border-l border-white/10 pl-4">
                      {service.benefits.map((benefit, i) => (
                        <li
                          key={i}
                          className="text-[13px] sm:text-[14px] text-[#F7F7F5]/90 font-light flex items-center gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 bg-[#D99036] rounded-full shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>

                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                      <Link
                        href={service.link}
                        className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 h-[44px] rounded-full bg-[#D99036] text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] hover:bg-[#BD762D] transition-colors whitespace-nowrap"
                      >
                        Explore {service.shortName}
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => openConsultation(service.consultKey)}
                        className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 h-[44px] rounded-full border border-[#F7F7F5]/25 text-[#F7F7F5] hover:border-[#F7F7F5] text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] transition-colors whitespace-nowrap"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#D99036] shrink-0" />
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
