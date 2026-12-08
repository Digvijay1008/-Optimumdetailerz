import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '../ui/Container';
import { ArrowRight } from 'lucide-react';

const FEATURED_PROJECTS = [
  {
    title: 'Rolls-Royce Ghost',
    service: 'Ceramic Coating & Paint Correction',
    image: '/assets/cars/Rolls Royce to/Rolls_Royce_to_1.jpg',
    href: '/showroom',
    offset: false,
  },
  {
    title: 'BMW M Series',
    service: 'BASF RODIM PPF Installation',
    image: '/assets/cars/BMW bmwgram bmwm/BMW_bmwgram_bmwm_11.jpg',
    href: '/showroom',
    offset: true,
  },
  {
    title: 'Mercedes-Benz E220d',
    service: 'Multi-Stage Correction & Coating',
    image: '/assets/cars/Mercedes Benz E220d/Mercedes_Benz_E220d_1.jpg',
    href: '/showroom',
    offset: false,
  },
  {
    title: 'Audi Q8',
    service: 'Full-Body Self-Healing Film',
    image: '/assets/cars/Audi Q8/Audi_Q8_1.webp',
    href: '/showroom',
    offset: true,
  },
];

export function ResultsSection() {
  return (
    <section className="relative w-full bg-obsidian pt-[clamp(80px,6vw,120px)] pb-[clamp(120px,10vw,180px)] overflow-hidden border-t border-white/5">
      <Container className="px-4 sm:px-6 md:px-8">
        
        <div className="flex flex-col gap-16 md:gap-24 w-full">
          
          {/* Block A: Editorial Hero Intro with Real Workshop Photography */}
          <div className="flex flex-col xl:flex-row w-full items-center gap-12 xl:gap-20">
            
            {/* Left Intro — 42% */}
            <div className="w-full xl:w-[42%] flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <div className="w-8 h-[1px] bg-orange-brand" />
                <span className="text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-orange-brand">
                  Verified Portfolio
                </span>
              </div>
              
              <h2 className="font-display font-normal text-soft-white leading-[1.08] mb-6 md:mb-8 text-[clamp(40px,4.8vw,68px)] tracking-tight text-balance">
                Surface clarity<br />
                revealed under<br />
                <span className="text-gold-brand">inspection light.</span>
              </h2>
              
              <p className="text-[15px] md:text-[16px] text-silver font-light leading-[1.75] max-w-[460px]">
                No camera filters or temporary silicone glaze. Every vehicle leaves our Chembur studio with permanent paint correction, sealed edges, and true optical clarity.
              </p>
            </div>

            {/* Right Focal Showcase — 58% */}
            <div className="w-full xl:w-[58%] aspect-[16/9] xl:aspect-[21/9] relative bg-carbon/50 overflow-hidden rounded-[2px] border border-white/10">
              <Image 
                src="/assets/cars/Audi Q8/Audi_Q8_2.webp" 
                alt="Audi Q8 paint finish reflection at Optimum Detailerz Mumbai studio"
                fill
                sizes="(max-width: 1280px) 100vw, 58vw"
                className="object-cover object-center opacity-90 hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/30 to-transparent w-full xl:w-1/3 z-10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent h-1/2 bottom-0 z-10 xl:hidden pointer-events-none" />
            </div>
          </div>

          {/* Block B: Mobile Horizontal Snap Track + Desktop Staggered Grid */}
          <div className="flex items-center justify-between md:hidden -mb-10">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-silver">
              Swipe studio deliveries →
            </span>
            <Link
              href="/showroom"
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-brand"
            >
              View All
            </Link>
          </div>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 hide-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:overflow-visible w-auto md:w-full">
            {FEATURED_PROJECTS.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className={`group flex flex-col overflow-hidden relative w-[78vw] sm:w-[46vw] md:w-auto shrink-0 snap-center aspect-[4/5] bg-carbon/40 rounded-[2px] cursor-pointer border border-white/8 hover:border-orange-brand/40 transition-colors duration-300 ${
                  item.offset ? 'lg:translate-y-8' : ''
                }`}
              >
                {/* Responsive Next.js Image */}
                <Image
                  src={item.image}
                  alt={`${item.title} — ${item.service} at Optimum Detailerz`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-100"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Specular Top Hairline */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Card Meta Content */}
                <div className="relative z-10 mt-auto p-6 md:p-7 flex flex-col translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-1.5">
                    {item.title}
                  </span>
                  <h3 className="text-[14px] md:text-[15px] font-medium text-soft-white leading-snug">
                    {item.service}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Clean Editorial Action */}
          <div className="w-full flex justify-center pt-8">
            <Link 
              href="/showroom" 
              className="group inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.15em] text-soft-white hover:text-orange-brand transition-colors w-fit border-b border-white/10 hover:border-orange-brand pb-2"
            >
              Browse All Studio Deliveries
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
            </Link>
          </div>

        </div>
      </Container>
    </section>
  );
}
