import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '../ui/Container';
import { ArrowRight, Gauge, SunMedium, ShieldAlert, Sparkles } from 'lucide-react';

export function TruthSection() {
  return (
    <section className="relative w-full bg-obsidian overflow-hidden border-t border-white/5">
      
      {/* Block A: Asymmetric Editorial Split */}
      <div className="flex flex-col lg:flex-row w-full min-h-[750px]">
        
        {/* Left Image — Authentic studio inspection visual */}
        <div className="w-full lg:w-[48%] min-h-[380px] lg:min-h-full relative bg-[#101011] shrink-0 overflow-hidden">
          <Image
            src="/assets/cars/Porsche in hand/Porsche_in_hand_1.jpg"
            alt="Optimum Detailerz Porsche paint correction and inspection in Chembur studio"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover object-center opacity-85 hover:scale-[1.02] transition-transform duration-700 ease-out"
          />
          {/* Subtle gradient edges to blend seamlessly into canvas */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-obsidian/30 to-obsidian hidden lg:block pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent lg:hidden pointer-events-none" />
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-[52%] flex flex-col justify-center py-16 lg:py-24 px-6 sm:px-10 md:px-14 lg:px-16 xl:px-20 bg-obsidian relative z-10">
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-[1px] bg-orange-brand" />
            <span className="text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-orange-brand">
              The Detailer's Truth
            </span>
          </div>

          <h2 className="font-display font-normal text-soft-white leading-[1.1] mb-8 text-[clamp(40px,4.5vw,62px)] tracking-tight max-w-[600px] text-balance">
            We'd rather lose a sale<br />
            than sell you <span className="text-gold-brand">a lie.</span>
          </h2>

          <div className="flex flex-col gap-5 mb-12">
            <p className="text-[15px] md:text-[16px] text-silver font-light leading-[1.8] max-w-[500px]">
              Not every car needs full-body PPF. Ceramic coating does not make paint scratch-proof. And no product on earth eliminates the need for proper washing technique.
            </p>
            <p className="text-[15px] md:text-[16px] text-silver font-light leading-[1.8] max-w-[500px]">
              We assess vehicle usage, factory paint hardness, and parking environment before recommending a single square inch of protection.
            </p>
          </div>

          {/* Numbered Truth Pillars */}
          <div className="flex flex-col mb-12 w-full max-w-[520px]">
            
            {/* Item 01 */}
            <div className="flex items-start gap-6 py-5 border-b border-white/8">
              <span className="font-display text-2xl md:text-3xl text-orange-brand leading-none pt-1">
                01
              </span>
              <div className="flex flex-col">
                <h3 className="text-[14px] md:text-[15px] font-semibold text-soft-white mb-1.5 tracking-wide">
                  No invented warranties.
                </h3>
                <p className="text-[13px] text-silver/80 font-light leading-[1.6]">
                  Transparent manufacturer warranty terms without impossible maintenance clauses or hidden exclusions.
                </p>
              </div>
            </div>

            {/* Item 02 */}
            <div className="flex items-start gap-6 py-5 border-b border-white/8">
              <span className="font-display text-2xl md:text-3xl text-orange-brand leading-none pt-1">
                02
              </span>
              <div className="flex flex-col">
                <h3 className="text-[14px] md:text-[15px] font-semibold text-soft-white mb-1.5 tracking-wide">
                  No unnecessary package upselling.
                </h3>
                <p className="text-[13px] text-silver/80 font-light leading-[1.6]">
                  High-impact zones get PPF; vertical panels receive ceramic coatings. We build packages around your actual commute and parking reality.
                </p>
              </div>
            </div>

            {/* Item 03 */}
            <div className="flex items-start gap-6 py-5 border-b border-white/8">
              <span className="font-display text-2xl md:text-3xl text-orange-brand leading-none pt-1">
                03
              </span>
              <div className="flex flex-col">
                <h3 className="text-[14px] md:text-[15px] font-semibold text-soft-white mb-1.5 tracking-wide">
                  Physical limits stated upfront.
                </h3>
                <p className="text-[13px] text-silver/80 font-light leading-[1.6]">
                  Clear guidance on what ceramic coatings resist (bird lime, UV, acid rain) versus what they cannot stop (highway stone chips).
                </p>
              </div>
            </div>

          </div>

          <Link 
            href="/transparency" 
            className="group inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.15em] text-soft-white hover:text-orange-brand transition-colors w-fit border-b border-white/10 hover:border-orange-brand pb-2"
          >
            Read The Full Truth Report
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
          </Link>

        </div>

      </div>

      {/* Block B: Studio Standards Telemetry Strip (Replaces generic icon clichés) */}
      <div className="w-full bg-[#101012] border-t border-white/5 py-12">
        <Container className="px-6 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 divide-y sm:divide-y-0 lg:divide-x divide-white/5">
            
            {/* Standard 1 */}
            <div className="flex items-start gap-4 lg:px-4 pt-6 sm:pt-0">
              <div className="w-10 h-10 rounded-[2px] border border-white/10 flex items-center justify-center bg-obsidian shrink-0 mt-0.5">
                <SunMedium className="w-4 h-4 text-orange-brand" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-soft-white mb-1">
                  5000K CRI 95+ Inspection
                </span>
                <span className="text-[12px] text-silver/80 font-light leading-relaxed">
                  Daylight-calibrated array reveals every micro-swirl before handover.
                </span>
              </div>
            </div>

            {/* Standard 2 */}
            <div className="flex items-start gap-4 lg:px-4 pt-6 sm:pt-0">
              <div className="w-10 h-10 rounded-[2px] border border-white/10 flex items-center justify-center bg-obsidian shrink-0 mt-0.5">
                <Gauge className="w-4 h-4 text-orange-brand" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-soft-white mb-1">
                  Ultrasonic Depth Gauge
                </span>
                <span className="text-[12px] text-silver/80 font-light leading-relaxed">
                  Clear-coat thickness measured in microns prior to machine correction.
                </span>
              </div>
            </div>

            {/* Standard 3 */}
            <div className="flex items-start gap-4 lg:px-4 pt-6 sm:pt-0">
              <div className="w-10 h-10 rounded-[2px] border border-white/10 flex items-center justify-center bg-obsidian shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4 text-orange-brand" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-soft-white mb-1">
                  Dust-Controlled Bay
                </span>
                <span className="text-[12px] text-silver/80 font-light leading-relaxed">
                  Enclosed application environment for optical-grade TPU adhesion.
                </span>
              </div>
            </div>

            {/* Standard 4 */}
            <div className="flex items-start gap-4 lg:px-4 pt-6 sm:pt-0">
              <div className="w-10 h-10 rounded-[2px] border border-white/10 flex items-center justify-center bg-obsidian shrink-0 mt-0.5">
                <ShieldAlert className="w-4 h-4 text-gold-brand" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-soft-white mb-1">
                  Verified Chemistry Only
                </span>
                <span className="text-[12px] text-silver/80 font-light leading-relaxed">
                  Genuine BASF RODIM & ONYX coatings sourced directly with batch tracking.
                </span>
              </div>
            </div>

          </div>
        </Container>
      </div>

    </section>
  );
}
