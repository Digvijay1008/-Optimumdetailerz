import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '../ui/Container';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { ArrowRight } from 'lucide-react';

const STUDIO_STANDARDS = [
  {
    value: '5000K',
    label: 'CRI 95+ Inspection Lighting',
    detail: 'Reveals true clearcoat defects before a polisher touches paint.',
  },
  {
    value: 'Micron',
    label: 'Ultrasonic Depth Mapping',
    detail: 'Every metal and composite panel measured before compounding.',
  },
  {
    value: 'Filtered',
    label: 'Dust-Controlled Install Bay',
    detail: 'Positive-pressure workspace built for clean, tucked film edges.',
  },
  {
    value: 'Verified',
    label: 'BASF RODIM & SiO₂ Chemistry',
    detail: 'Batch-tracked films and coatings with zero invented warranties.',
  },
];

export function TruthSection() {
  return (
    <section className="relative w-full bg-[#F0EEE8] text-[#090A0B] overflow-hidden border-t border-black/10">
      {/* Architectural Light Break: Asymmetric Editorial Split */}
      <div className="flex flex-col lg:flex-row w-full min-h-[680px]">
        {/* Left Studio Photo (Porsche crest framed cleanly) */}
        <div className="w-full lg:w-[46%] min-h-[380px] sm:min-h-[440px] lg:min-h-full relative bg-[#090A0B] shrink-0 overflow-hidden">
          <Image
            src="/assets/cars/Porsche in hand/Porsche_in_hand_1.jpg"
            alt="Porsche crest removed cleanly during paint protection film installation at Optimum Detailerz Chembur"
            fill
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover object-[center_35%]"
          />
        </div>

        {/* Right Warm Ivory Editorial Content */}
        <ScrollReveal className="w-full lg:w-[54%] flex flex-col justify-center py-14 lg:py-22 px-6 sm:px-10 md:px-14 lg:px-16 xl:px-20 bg-[#F0EEE8] text-[#090A0B]">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#BD762D] mb-4">
            The Detailer’s Truth
          </span>

          <h2 className="font-display font-medium text-[#090A0B] leading-[1.06] mb-5 text-[34px] sm:text-[44px] lg:text-[54px] tracking-tight max-w-[580px] text-balance">
            We’d rather lose a sale than sell you a lie.
          </h2>

          <p className="text-[15px] md:text-[16px] text-[#151719]/80 font-normal leading-[1.7] max-w-[520px] mb-9">
            Not every car needs full-body PPF. Ceramic coating does not stop highway stone chips. And no coating eliminates the need for proper washing technique.
          </p>

          {/* Clean Hairline Rules */}
          <div className="flex flex-col divide-y divide-black/15 border-y border-black/15 mb-9 max-w-[540px]">
            {[
              {
                num: '01',
                title: 'No invented warranties.',
                desc: 'Manufacturer-backed terms explained honestly without hidden maintenance traps.',
              },
              {
                num: '02',
                title: 'No unnecessary package upselling.',
                desc: 'High-impact zones get PPF; vertical panels get ceramic. Built around your commute.',
              },
              {
                num: '03',
                title: 'Physical limits stated upfront.',
                desc: 'Clear guidance on what resists acid rain and UV versus what stops gravel impact.',
              },
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-5 py-4.5 py-5">
                <span className="font-mono text-[12px] font-bold text-[#D99036] pt-1 shrink-0">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-display text-[16px] font-semibold text-[#090A0B] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#151719]/75 leading-[1.6]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/transparency"
            className="group inline-flex items-center gap-3 px-7 h-[46px] rounded-full border border-[#090A0B]/35 text-[#090A0B] hover:bg-[#090A0B] hover:text-[#F0EEE8] hover:border-[#090A0B] text-[11px] font-bold uppercase tracking-[0.15em] transition-colors w-fit"
          >
            Read the full transparency guide
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </ScrollReveal>
      </div>

      {/* Clean Studio Standards Row */}
      <div className="w-full bg-[#E8E5DD] border-t border-black/10 py-10 md:py-12">
        <Container className="px-6 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-black/10">
            {STUDIO_STANDARDS.map((spec, idx) => (
              <div
                key={spec.label}
                className={`flex flex-col ${idx !== 0 ? 'lg:pl-8' : ''} ${
                  idx !== STUDIO_STANDARDS.length - 1 ? 'lg:pr-8' : ''
                }`}
              >
                <span className="font-display text-[24px] font-semibold text-[#090A0B] tracking-tight mb-1">
                  {spec.value}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#BD762D] mb-2">
                  {spec.label}
                </span>
                <p className="text-[13px] text-[#151719]/75 leading-relaxed">
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
