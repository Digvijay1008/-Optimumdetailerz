"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/ui/Container";
import {
  Gauge,
  Sparkles,
  Orbit,
  ShieldCheck,
  Flame,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PROTOCOL_STEPS = [
  {
    num: "01",
    title: "Paint & Panel Inspection",
    phase: "Inspection",
    desc: "Every vehicle starts with a full walkaround under inspection lights to check swirl marks, repainted panels, and clearcoat depth before any machine touches the paint.",
    icon: Gauge,
    specs: "Clearcoat Depth Check · Swirl Mapping · Honest Assessment",
    image: "/assets/cars/porsche audi ferrari/porsche_audi_ferrari_1.jpg",
    imageAlt: "Close-up paint defect and swirl inspection under studio light",
    imageLabel: "Inspecting Swirls Before Machine Work",
    imagePos: "object-center",
  },
  {
    num: "02",
    title: "Wash & Decontamination",
    phase: "Preparation",
    desc: "Thorough snow-foam wash, iron and tar removal, and clay treatment—plus careful trim or bumper prep where needed so film wraps cleanly behind edges.",
    icon: Sparkles,
    specs: "Safe Two-Bucket Wash · Clay Bar · Clean Trim & Edge Prep",
    image:
      "/assets/cars/lamborghini mercedesbenz exoticcars/lamborghini_mercedesbenz_exoticcars_10.jpg",
    imageAlt: "Front bumper disassembly inside the Optimum Detailerz Chembur bay",
    imageLabel: "Careful Trim & Bumper Preparation",
    imagePos: "object-center",
  },
  {
    num: "03",
    title: "Paint Correction",
    phase: "Correction",
    desc: "Multi-stage machine polishing to permanently level swirls, wash marring, and dullness—never hiding defects under temporary fillers or glazes.",
    icon: Orbit,
    specs: "Multi-Stage Polishing · Zero Masking Fillers · True Clarity",
    image: "/images/feature-3.png",
    imageAlt: "Dual-action polisher on glossy black paint inside detailing bay",
    imageLabel: "Multi-Stage Machine Polishing",
    imagePos: "object-center",
  },
  {
    num: "04",
    title: "PPF or Ceramic Application",
    phase: "Protection",
    desc: "BASF RODIM R3 Pro / R-Star TPU film applied with wrapped panel edges, or DE+ Graphene+ / ONYX ceramic coating leveled inside our enclosed Chembur bay.",
    icon: ShieldCheck,
    specs: "BASF RODIM PPF · DE+ Graphene+ & ONYX · Enclosed Bay",
    image: "/images/feature-1.png",
    imageAlt: "Clear protective TPU film laid smoothly across a dark hood in a controlled bay",
    imageLabel: "Clean Film & Coating Application",
    imagePos: "object-center",
  },
  {
    num: "05",
    title: "Curing & Edge Check",
    phase: "Finishing",
    desc: "Proper curing time followed by a close check of every wrapped corner, badge area, and reflection under bright light before the car moves.",
    icon: Flame,
    specs: "Controlled Cure · Edge Tuck Check · 360° Light Inspection",
    image: "/images/feature-4.png",
    imageAlt: "Gloved detailer leveling finish with microfiber under studio bay lighting",
    imageLabel: "Final Wipe & Edge Inspection",
    imagePos: "object-center",
  },
  {
    num: "06",
    title: "Handover & Wash Guide",
    phase: "Delivery",
    desc: "We walk you around the finished car, share the real manufacturer warranty terms without gimmicks, and explain simple aftercare so the finish lasts.",
    icon: ClipboardCheck,
    specs: "Manufacturer Terms · No Fake Warranties · Safe Wash Guidance",
    image:
      "/assets/cars/Range Rover Autobiography/Range_Rover_Autobiography_10.jpg",
    imageAlt:
      "Finished black Range Rover Autobiography ready for handover at Optimum Detailerz",
    imageLabel: "Final Walkaround & Handover",
    imagePos: "object-[center_45%]",
  },
];

export function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeProtocol = PROTOCOL_STEPS[selectedStep];

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  // Auto-advance every 3 seconds unless explicitly paused or reduced-motion
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setSelectedStep((prev) => (prev + 1) % PROTOCOL_STEPS.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isPaused, selectedStep]);

  const goPrev = () =>
    setSelectedStep((prev) =>
      prev === 0 ? PROTOCOL_STEPS.length - 1 : prev - 1
    );

  const goNext = () =>
    setSelectedStep((prev) => (prev + 1) % PROTOCOL_STEPS.length);

  // Subtle one-time ScrollTrigger entrance
  useEffect(() => {
    const el = sectionRef.current;
    const header = headerRef.current;
    if (!el || !header) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: gsap.Context | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        ctx = gsap.context(() => {
          gsap.fromTo(
            header,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }, el);
      },
      { rootMargin: "120px 0px", threshold: 0.05 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      ctx?.revert();
    };
  }, []);

  // Bidirectional stage crossfade + subtle photo opacity/scale reveal on user selection
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { opacity: 0.35, scale: 1.04 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.52,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedStep]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="w-full bg-[#090A0B] overflow-hidden relative border-t border-white/10 py-16 md:py-24 lg:py-[clamp(88px,8vw,136px)]"
    >
      <Container className="px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10 mb-10 md:mb-14"
        >
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D99036] block mb-3">
              Bay Protocol
            </span>
            <h2 className="font-display text-[32px] sm:text-[42px] md:text-[52px] lg:text-[58px] font-normal text-[#F7F7F5] leading-[1.06] tracking-tight text-balance">
              Precision from intake
              <br />
              to final inspection.
            </h2>
          </div>

          <p className="text-[14px] md:text-[15px] text-[#A7A7A7] font-light leading-[1.7] max-w-md">
            Every vehicle follows our 6-stage bay protocol — measured under 5000K lighting, never rushed.
          </p>
        </div>

        {/* Protocol Pipeline Selector (Mobile Snap-Scroll, Desktop 6-Col) */}
        <div
          role="tablist"
          aria-label="Six-stage detailing protocol"
          className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 -mx-4 px-4 pb-3 hide-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 lg:grid-cols-6 md:gap-3 mb-6 md:mb-8"
        >
          {PROTOCOL_STEPS.map((step, idx) => {
            const isSelected = selectedStep === idx;
            const Icon = step.icon;

            return (
              <button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedStep(idx)}
                className={`flex flex-col items-start p-4 lg:p-5 w-[172px] shrink-0 snap-start md:w-auto rounded-[2px] border text-left transition-[background-color,border-color,color] duration-300 relative group cursor-pointer ${
                  isSelected
                    ? "bg-[#151719] border-[#D99036]/80"
                    : "bg-[#151719]/35 border-white/10 hover:bg-[#151719]/80 hover:border-white/20"
                }`}
              >
                {/* Top active indicator */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] bg-[#D99036] transition-transform duration-300 origin-left ${
                    isSelected ? "scale-x-100" : "scale-x-0"
                  }`}
                />

                <div className="flex items-center justify-between w-full mb-3.5">
                  <span
                    className={`font-mono text-[11px] font-bold tracking-[0.18em] transition-colors duration-300 ${
                      isSelected
                        ? "text-[#D99036]"
                        : "text-[#A7A7A7]/65 group-hover:text-[#A7A7A7]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <Icon
                    className={`w-4 h-4 transition-colors duration-300 ${
                      isSelected
                        ? "text-[#D99036]"
                        : "text-[#A7A7A7]/65 group-hover:text-[#F7F7F5]"
                    }`}
                    strokeWidth={1.6}
                  />
                </div>

                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#A7A7A7]/70 mb-1">
                  {step.phase}
                </span>
                <span
                  className={`text-[13px] font-semibold tracking-tight leading-snug transition-colors duration-300 ${
                    isSelected ? "text-[#F7F7F5]" : "text-[#A7A7A7]"
                  }`}
                >
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detailed Focal Stage View */}
        <div className="w-full bg-[#151719] border border-white/10 rounded-[2px] p-5 sm:p-8 lg:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left: Stage Overview + Hairline Benchmarks */}
            <div
              ref={copyRef}
              className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-[#D99036] bg-[#D99036]/10 border border-[#D99036]/35 rounded-[2px]">
                  Stage {activeProtocol.num} of 06 · {activeProtocol.phase}
                </span>

                {/* Manual Left / Pause / Right Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous stage"
                    className="w-11 h-11 rounded-full border border-white/15 bg-[#090A0B] text-[#F7F7F5] hover:border-[#D99036] hover:text-[#D99036] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
                    className="w-11 h-11 rounded-full border border-white/15 bg-[#090A0B] text-[#A7A7A7] hover:border-[#D99036] hover:text-[#D99036] flex items-center justify-center transition-colors"
                  >
                    {isPaused ? (
                      <Play className="w-3.5 h-3.5" />
                    ) : (
                      <Pause className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next stage"
                    className="w-11 h-11 rounded-full border border-white/15 bg-[#090A0B] text-[#F7F7F5] hover:border-[#D99036] hover:text-[#D99036] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="font-display text-[26px] sm:text-[30px] lg:text-[36px] text-[#F7F7F5] font-medium tracking-tight leading-[1.1] mb-4 text-balance">
                {activeProtocol.title}
              </h3>

              <p className="text-[14px] sm:text-[15px] text-[#A7A7A7] font-light leading-[1.7] mb-6 max-w-xl">
                {activeProtocol.desc}
              </p>

              <div className="flex items-center gap-3 px-4 py-3 bg-[#090A0B] border border-white/10 rounded-[2px] w-fit mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D99036] shrink-0" />
                <span className="text-[11px] sm:text-[12px] font-mono text-[#F7F7F5] tracking-wide">
                  {activeProtocol.specs}
                </span>
              </div>

              {/* Verified Studio Standards */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 border-t border-white/10 pt-5 text-[12px]">
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#A7A7A7]/75 mb-0.5">
                    Inspection
                  </span>
                  <span className="font-mono text-[#F7F7F5]">5000K Bay Lighting</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#A7A7A7]/75 mb-0.5">
                    PPF Systems
                  </span>
                  <span className="font-mono text-[#F7F7F5]">BASF RODIM R3 Pro / R-Star</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#A7A7A7]/75 mb-0.5">
                    Coatings
                  </span>
                  <span className="font-mono text-[#F7F7F5]">DE+ Graphene+ &amp; ONYX</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#A7A7A7]/75 mb-0.5">
                    Studio
                  </span>
                  <span className="font-mono text-[#D99036]">Chembur East, Mumbai</span>
                </div>
              </div>
            </div>

            {/* Right: Workshop Photography Frame */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-white/10 bg-[#090A0B]">
                <div
                  ref={photoRef}
                  className="relative w-full h-full will-change-transform"
                >
                  <Image
                    key={activeProtocol.image}
                    src={activeProtocol.image}
                    alt={activeProtocol.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className={`object-cover ${activeProtocol.imagePos}`}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-[#F7F7F5]/90">
                    {activeProtocol.imageLabel}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#D99036] shrink-0">
                    Stage {activeProtocol.num}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
