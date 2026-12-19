'use client';

import React from 'react';
import { Container } from '../ui/Container';
import { Instagram, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

const INSTAGRAM_POSTS = [
  {
    id: 'DZaD8rACbRa',
    vehicle: 'BMW M340i',
    service: 'PPF INSTALLATION',
    url: 'https://www.instagram.com/p/DZaD8rACbRa/',
    thumbnailUrl: 'https://www.instagram.com/p/DZaD8rACbRa/media/?size=l',
  },
  {
    id: 'Dap2zxSIzoE',
    vehicle: 'Skoda Kylaq',
    service: 'PPF + CERAMIC',
    url: 'https://www.instagram.com/p/Dap2zxSIzoE/',
    thumbnailUrl: 'https://www.instagram.com/p/Dap2zxSIzoE/media/?size=l',
  },
  {
    id: 'Dac8sV0i1ai',
    vehicle: 'Lexus RX 350h',
    service: 'INSIDE-OUT DETAIL',
    url: 'https://www.instagram.com/p/Dac8sV0i1ai/',
    thumbnailUrl: 'https://www.instagram.com/p/Dac8sV0i1ai/media/?size=l',
  },
  {
    id: 'Da5mKAiofmq',
    vehicle: 'Volvo S90',
    service: 'INSIDE-OUT DETAIL',
    url: 'https://www.instagram.com/p/Da5mKAiofmq/',
    thumbnailUrl: 'https://www.instagram.com/p/Da5mKAiofmq/media/?size=l',
  },
];

const MARQUES = [
  'BMW M340I', 'LEXUS RX 350H', 'VOLVO S90', 'AUDI A6', 'TOYOTA INNOVA HYCROSS',
  'TATA HARRIER', 'VW VIRTUS GT', 'JEEP COMPASS', 'MAHINDRA SCORPIO-N', 'TOYOTA FORTUNER',
  'MERCEDES E220D', 'KIA SELTOS', 'BMW 740I', 'PORSCHE 911', 'SKODA KYLAQ',
  'BMW M340I', 'LEXUS RX 350H', 'VOLVO S90', 'AUDI A6', 'TOYOTA INNOVA HYCROSS',
  'TATA HARRIER', 'VW VIRTUS GT', 'JEEP COMPASS', 'MAHINDRA SCORPIO-N', 'TOYOTA FORTUNER',
  'MERCEDES E220D', 'KIA SELTOS', 'BMW 740I', 'PORSCHE 911', 'SKODA KYLAQ',
];

export function InsideOptimumSection() {
  return (
    <section
      id="inside-optimum"
      className="relative w-full bg-[#090A0B] pt-16 md:pt-24 lg:pt-[clamp(88px,8vw,136px)] overflow-hidden border-t border-white/10"
    >
      <Container className="px-4 sm:px-6 md:px-8">
        {/* Headline Reveal */}
        <ScrollReveal className="flex flex-col items-center text-center mb-10 md:mb-14">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D99036] mb-3">
            Studio Reels · @optimum_detailerz
          </span>
          <h2 className="font-display font-normal text-[#F7F7F5] leading-[1.08] mb-4 text-[34px] sm:text-[46px] md:text-[58px] tracking-tight text-balance">
            See the work.
            <br />
            <span className="text-[#D99036]">Not the marketing.</span>
          </h2>
          <p className="text-[15px] md:text-[16px] text-[#A7A7A7] font-light leading-[1.7] max-w-[460px]">
            Real cars. Real work. Straight from our Chembur bay to Instagram.
          </p>
        </ScrollReveal>

        {/* Mobile Scroll Cue */}
        <div className="flex items-center justify-between lg:hidden mb-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A7A7A7]">
            Swipe studio reels →
          </span>
          <span className="text-[10px] font-mono text-[#A7A7A7]/60">4 REELS</span>
        </div>

        {/* 4 Instagram Reel Cards (9:16 Reels Proportions, Mobile Horizontal Snap-Scroll) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-4 hide-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-4 lg:gap-5 w-auto lg:w-full mb-12 md:mb-16">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden relative z-10 hover:z-20 w-[70vw] sm:w-[260px] lg:w-auto shrink-0 snap-center aspect-[9/16] bg-[#151719] rounded-[2px] border border-white/10 hover:border-[#D99036]/80 lg:hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.85)] transition-[transform,border-color,box-shadow] duration-300 ease-luxury active:scale-[0.99]"
            >
              {/* Instagram Post Thumbnail */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.thumbnailUrl}
                alt={`${post.vehicle} — ${post.service} at Optimum Detailerz Instagram`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-[transform,opacity] duration-500 ease-luxury will-change-transform"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/20 to-transparent opacity-90 pointer-events-none" />

              {/* Hover Watch Reel Pill */}
              <div className="absolute top-4 left-4 z-10 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-luxury">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#090A0B]/85 backdrop-blur-sm border border-[#D99036]/50 text-[10px] font-mono uppercase tracking-[0.16em] text-[#D99036]">
                  Watch Reel
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>

              {/* Instagram Icon Interaction */}
              <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-[2px] bg-[#090A0B]/75 backdrop-blur-sm border border-white/15 group-hover:border-[#D99036]/60 group-hover:bg-[#090A0B]/90 flex items-center justify-center transition-colors duration-300">
                <Instagram className="w-4 h-4 text-[#F7F7F5]/85 group-hover:text-[#D99036] group-hover:scale-110 transition-all duration-300" />
              </div>

              {/* Vehicle & Caption */}
              <div className="relative z-10 mt-auto p-5 md:p-6 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[16px] md:text-[18px] font-display font-semibold tracking-tight text-[#F7F7F5] mb-1">
                    {post.vehicle}
                  </h3>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#D99036]">
                    {post.service}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A7A7A7] group-hover:text-[#F7F7F5] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>

        {/* Instagram Follow CTA */}
        <div className="flex justify-center mb-14 md:mb-20">
          <a
            href="https://www.instagram.com/optimum_detailerz/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 min-h-[48px] rounded-full border border-[#F7F7F5]/25 bg-transparent hover:border-[#D99036] hover:bg-[#D99036] text-[#F7F7F5] hover:text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 active:scale-[0.98]"
          >
            <Instagram className="w-4 h-4 text-[#D99036] group-hover:text-[#090A0B] transition-colors" />
            Follow @optimum_detailerz
            <ArrowRight className="w-3.5 h-3.5 text-[#A7A7A7] group-hover:text-[#090A0B] group-hover:translate-x-1 transition-all duration-300" />
          </a>
        </div>
      </Container>

      {/* Marquee Ticker */}
      <div className="w-full border-t border-white/10 bg-[#151719] py-4 overflow-hidden">
        <div className="flex w-max animate-marquee gap-10">
          {MARQUES.map((brand, i) => (
            <span
              key={i}
              className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#A7A7A7]/80 whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
