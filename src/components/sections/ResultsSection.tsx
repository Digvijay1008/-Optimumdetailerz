"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../ui/Container";
import { ArrowRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_PROJECTS = [
  {
    vehicle: "Mercedes-Maybach S-Class",
    category: "Chembur Studio Archive",
    image: "/assets/cars/porsche audi ferrari/porsche_audi_ferrari_19.jpg",
    alt: "Black Mercedes-Maybach S-Class front grille and hood gloss at Optimum Detailerz Mumbai",
    href: "/showroom",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[4/5] sm:aspect-[16/10]",
    imgPos: "object-center",
  },
  {
    vehicle: "BMW X5",
    category: "Chembur Bay Archive",
    image: "/assets/cars/BMW X5/BMW_X5_1.jpg",
    alt: "Silver BMW X5 under overhead studio inspection lighting at Optimum Detailerz",
    href: "/showroom",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[4/5] sm:aspect-[4/3] md:aspect-auto md:h-full",
    imgPos: "object-center",
  },
  {
    vehicle: "BMW 3 Series",
    category: "Mumbai Studio Delivery",
    image: "/assets/cars/BMW mumbai luxurycars/BMW_mumbai_luxurycars_4.jpg",
    alt: "Dark blue BMW 3 Series finished at Optimum Detailerz Mumbai",
    href: "/showroom",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[4/5] sm:aspect-[4/3] md:aspect-auto md:h-full",
    imgPos: "object-center",
  },
  {
    vehicle: "Range Rover Autobiography",
    category: "PPF · Ceramic · Sun Control",
    image: "/assets/cars/Range Rover Autobiography/Range_Rover_Autobiography_10.jpg",
    alt: "Santorini Black Range Rover Autobiography rear three-quarter at Optimum Detailerz",
    href: "/showroom",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[4/5] sm:aspect-[16/10]",
    imgPos: "object-[center_45%]",
  },
];

export function ResultsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: gsap.Context | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        ctx = gsap.context(() => {
          const intro = el.querySelector("[data-results-intro]");
          const banner = el.querySelector("[data-results-banner]");
          const cards = el.querySelectorAll("[data-results-card]");

          if (intro) {
            gsap.fromTo(
              intro,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power3.out",
                clearProps: "transform,opacity",
              }
            );
          }

          if (banner) {
            gsap.fromTo(
              banner,
              { clipPath: "inset(6% 0% 0% 0%)", opacity: 0.4 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.7,
                ease: "power3.out",
                clearProps: "clipPath,opacity",
              }
            );
          }

          if (cards.length > 0) {
            gsap.fromTo(
              cards,
              { opacity: 0, y: 22, clipPath: "inset(6% 0% 0% 0%)" },
              {
                opacity: 1,
                y: 0,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform,opacity,clipPath",
                scrollTrigger: {
                  trigger: cards[0],
                  start: "top 88%",
                  once: true,
                },
              }
            );
          }
        }, el);
      },
      { rootMargin: "200px 0px", threshold: 0.05 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="results"
      className="relative w-full bg-[#090A0B] py-16 md:py-24 lg:py-[clamp(88px,8vw,136px)] overflow-hidden border-t border-white/10"
    >
      <Container className="px-4 sm:px-6 md:px-8">
        <div className="flex flex-col gap-12 md:gap-16 w-full">
          {/* Block A: Editorial Hero Intro with Real Workshop Photography */}
          <div className="flex flex-col xl:flex-row w-full items-center gap-10 xl:gap-16">
            {/* Left Intro — 42% */}
            <div
              data-results-intro
              className="w-full xl:w-[42%] flex flex-col justify-center"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D99036] mb-4">
                Verified Portfolio · Chembur Studio
              </span>

              <h2 className="font-display font-normal text-[#F7F7F5] leading-[1.08] mb-5 md:mb-6 text-[clamp(34px,4.6vw,60px)] tracking-tight text-balance">
                Surface clarity
                <br />
                revealed under
                <br />
                <span className="text-[#D99036]">inspection light.</span>
              </h2>

              <p className="text-[15px] md:text-[16px] text-[#A7A7A7] font-light leading-[1.75] max-w-[460px]">
                No camera filters or temporary silicone glaze. Every vehicle leaves our Chembur studio with permanent paint correction, sealed edges, and true optical clarity.
              </p>
            </div>

            {/* Right Focal Showcase — 58% */}
            <div
              data-results-banner
              className="w-full xl:w-[58%] aspect-[16/9] xl:aspect-[21/9] relative bg-[#151719] overflow-hidden rounded-[2px] border border-white/10"
            >
              <Image
                src="/assets/cars/Audi Q8/Audi_Q8_2.webp"
                alt="Audi Q8 paint finish reflection at Optimum Detailerz Mumbai studio"
                fill
                sizes="(max-width: 1280px) 100vw, 58vw"
                className="object-cover object-center opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B] via-[#090A0B]/30 to-transparent w-full xl:w-1/3 z-10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-transparent to-transparent h-1/2 bottom-0 z-10 xl:hidden pointer-events-none" />
              <div className="hidden sm:flex items-center gap-2 absolute bottom-4 right-5 z-20 bg-[#090A0B]/80 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-[2px]">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#D99036]">
                  Audi Q8 · Studio Showcase
                </span>
              </div>
            </div>
          </div>

          {/* Block B: Asymmetric Editorial Gallery (Mobile Snap-Scroll, Desktop 12-Col Asymmetric Grid) */}
          <div className="flex items-center justify-between sm:hidden -mb-7">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A7A7A7]">
              Swipe studio deliveries →
            </span>
            <Link
              href="/showroom"
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D99036]"
            >
              View All
            </Link>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 hide-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 md:grid-cols-12 md:gap-6 sm:overflow-visible">
            {FEATURED_PROJECTS.map((item) => (
              <Link
                key={item.vehicle}
                href={item.href}
                data-results-card
                className={`group relative flex flex-col overflow-hidden w-[80vw] sm:w-auto shrink-0 snap-center bg-[#151719] rounded-[2px] border border-white/10 hover:border-[#D99036]/65 transition-colors duration-300 ${item.spanClass} ${item.aspectClass}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 55vw"
                  className={`object-cover ${item.imgPos} opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-[transform,opacity] duration-500 ease-luxury will-change-transform`}
                />

                {/* Editorial Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/95 via-[#090A0B]/30 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none" />

                {/* Subtle Top-Right Arrow */}
                <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-[2px] bg-[#090A0B]/70 backdrop-blur-sm border border-white/10 group-hover:border-[#D99036]/50 flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A7A7A7] group-hover:text-[#D99036] transition-colors" />
                </div>

                {/* Meta Copy */}
                <div className="relative z-10 mt-auto p-5 sm:p-6 md:p-7 flex flex-col">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#D99036] mb-1.5">
                    {item.category}
                  </span>
                  <h3 className="font-display text-[19px] sm:text-[21px] md:text-[24px] font-medium text-[#F7F7F5] leading-snug tracking-tight">
                    {item.vehicle}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Clear Showroom CTA */}
          <div className="w-full flex justify-center pt-2">
            <Link
              href="/showroom"
              className="group inline-flex items-center gap-3 px-8 h-[48px] rounded-full border border-[#F7F7F5]/25 bg-transparent hover:border-[#D99036] hover:bg-[#D99036] text-[#F7F7F5] hover:text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-300"
            >
              Explore the Complete Showroom
              <ArrowRight className="w-4 h-4 text-[#D99036] group-hover:text-[#090A0B] group-hover:translate-x-1 transition-all duration-200" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
