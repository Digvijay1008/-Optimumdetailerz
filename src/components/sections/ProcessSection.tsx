"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Gauge, Sparkles, Orbit, ShieldCheck, Flame, ClipboardCheck } from "lucide-react";

const PROTOCOL_STEPS = [
  {
    num: "01",
    title: "Substrate & Micron Audit",
    phase: "Diagnostics",
    desc: "Ultrasonic clear-coat depth mapping across all metal and composite panels to verify safe compound thresholds before machine work begins.",
    icon: Gauge,
    specs: "Ultrasonic Gauging · Defect Mapping · Edge Hardness Check",
  },
  {
    num: "02",
    title: "Decontamination & Strip",
    phase: "Preparation",
    desc: "pH-neutral snow foam, dedicated iron fallout dissolution, and synthetic clay bar treatment to remove embedded brake dust and road tar.",
    icon: Sparkles,
    specs: "2-Bucket Method · Iron-X Dissolution · Trim Masking",
  },
  {
    num: "03",
    title: "Multi-Stage Correction",
    phase: "Restoration",
    desc: "Sequential rotary and dual-action machine compounding under 5000K daylight-balanced illumination to eliminate swirls, holograms, and oxidation.",
    icon: Orbit,
    specs: "Rupes Dual-Action · Micro-Abrasive Compounds · Zero Fillers",
  },
  {
    num: "04",
    title: "Dust-Controlled Install",
    phase: "Application",
    desc: "BASF RODIM TPU film wrapped seamlessly past panel edges, or ONYX 9H ceramic coating hand-leveled in our climate-regulated studio bay.",
    icon: ShieldCheck,
    specs: "Full Edge-Tuck · Air-Filtered Bay · Zero Stretching Distortion",
  },
  {
    num: "05",
    title: "Infrared Curing & Inspection",
    phase: "Curing",
    desc: "Shortwave infrared lamps accelerate molecular cross-linking, followed by a 360° optical inspection to verify edge tucks and uniform gloss depth.",
    icon: Flame,
    specs: "IR Thermal Curing · 360° Light Check · Zero Micro-Bubbles",
  },
  {
    num: "06",
    title: "Certification & Handover",
    phase: "Delivery",
    desc: "Digital warranty registration with the film or coating manufacturer, accompanied by an inspection report and an aftercare maintenance schedule.",
    icon: ClipboardCheck,
    specs: "Manufacturer Warranty · Micron Report · Washing Protocol Kit",
  },
];

export function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState(0);
  const activeProtocol = PROTOCOL_STEPS[selectedStep];

  return (
    <section className="w-full bg-obsidian overflow-hidden relative border-t border-white/5 py-[clamp(80px,8vw,140px)]">
      <Container className="px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-8 h-[1px] bg-orange-brand" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-brand">
                Studio Protocol
              </span>
            </div>
            
            <h2 className="font-display text-[38px] md:text-[54px] lg:text-[64px] font-normal text-soft-white leading-[1.08] tracking-tight text-balance">
              Precision from intake<br />
              to final inspection.
            </h2>
          </div>

          <p className="text-[15px] text-silver font-light leading-[1.75] max-w-md">
            No rushed jobs, no shortcuts, and no cosmetic silicone fillers. Every vehicle follows our non-negotiable 6-stage engineering process.
          </p>
        </div>

        {/* Protocol Pipeline Selector (Horizontal Scroll Stepper on Mobile, Grid on Desktop) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 -mx-6 px-6 pb-3 hide-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 lg:grid-cols-6 md:gap-3 mb-8 md:mb-12">
          {PROTOCOL_STEPS.map((step, idx) => {
            const isSelected = selectedStep === idx;
            const Icon = step.icon;

            return (
              <button
                key={step.num}
                onClick={() => setSelectedStep(idx)}
                className={`flex flex-col items-start p-4 md:p-5 w-[170px] shrink-0 snap-start md:w-auto rounded-[2px] border text-left transition-all duration-300 relative group cursor-pointer ${
                  isSelected
                    ? "bg-[#18181c] border-orange-brand shadow-[0_0_30px_-5px_rgba(255,92,0,0.2)]"
                    : "bg-carbon/40 border-white/8 hover:bg-carbon hover:border-white/20"
                }`}
              >
                {/* Active indicator top bar */}
                {isSelected && (
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-orange-brand" />
                )}

                <div className="flex items-center justify-between w-full mb-4">
                  <span
                    className={`font-mono text-[12px] font-bold tracking-widest ${
                      isSelected ? "text-orange-brand" : "text-muted-silver group-hover:text-silver"
                    }`}
                  >
                    {step.num}
                  </span>
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isSelected ? "text-orange-brand" : "text-muted-silver group-hover:text-soft-white"
                    }`}
                  />
                </div>

                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-silver mb-1">
                  {step.phase}
                </span>
                <span
                  className={`text-[13px] font-semibold tracking-wide leading-tight ${
                    isSelected ? "text-soft-white" : "text-silver"
                  }`}
                >
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detailed Focal Stage View */}
        <div className="w-full bg-[#121215] border border-white/10 rounded-[2px] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-brand/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            
            {/* Left: Stage Overview */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-orange-brand bg-orange-brand/10 border border-orange-brand/30 rounded-[2px]">
                  Stage {activeProtocol.num} of 06 · {activeProtocol.phase}
                </span>
              </div>

              <h3 className="font-display text-[26px] md:text-[34px] text-soft-white font-medium tracking-tight mb-4 text-balance">
                {activeProtocol.title}
              </h3>

              <p className="text-[15px] md:text-[16px] text-silver font-light leading-[1.8] mb-8 max-w-xl">
                {activeProtocol.desc}
              </p>

              <div className="flex items-center gap-3 p-4 bg-obsidian/70 border border-white/8 rounded-[2px] w-fit">
                <div className="w-2 h-2 rounded-full bg-orange-brand" />
                <span className="text-[12px] font-mono text-soft-white tracking-wide">
                  {activeProtocol.specs}
                </span>
              </div>
            </div>

            {/* Right: Technical Benchmark Stat Card */}
            <div className="lg:col-span-5 flex flex-col gap-4 bg-obsidian p-6 md:p-8 border border-white/8 rounded-[2px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand">
                Optimum Quality Assurance
              </span>
              
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between py-2 border-b border-white/5 text-[12px]">
                  <span className="text-muted-silver">Studio Lighting Standard</span>
                  <span className="font-mono text-soft-white">5000K CRI 95+</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/5 text-[12px]">
                  <span className="text-muted-silver">Paint Gauge Tolerance</span>
                  <span className="font-mono text-soft-white">±1.0 Micron Accuracy</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/5 text-[12px]">
                  <span className="text-muted-silver">Installation Environment</span>
                  <span className="font-mono text-soft-white">Positive Pressure Air Bay</span>
                </div>
                <div className="flex items-center justify-between py-2 text-[12px]">
                  <span className="text-muted-silver">Lead Detailer Oversight</span>
                  <span className="font-mono text-orange-brand">Direct Master Handover</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </Container>
    </section>
  );
}
