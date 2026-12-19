'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { useConsultation } from '@/components/providers/ConsultationProvider';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { siteConfig } from '@/data/site';

gsap.registerPlugin(ScrollTrigger);

const CLAIMS_VS_REALITY = [
  {
    claim: '"10-Year Permanent Protection."',
    reality:
      'No film or coating is permanent. UV exposure, road fallout, and wash habits age every surface over time — yellowing, bubbling, or cracking can still happen even with premium films.',
    check:
      'Ask what the warranty actually covers (yellowing, cracking, peeling, labour) and what regular maintenance is required to keep it valid.',
  },
  {
    claim: '"A big brand name guarantees a hassle-free warranty."',
    reality:
      'When film fails early, some distributors offer cheaper replacement lines or reject claims outright to protect margins. Whether a claim is honoured properly depends heavily on your installer.',
    check:
      'Ask your studio which film tier is being installed, ask to see the box/roll code, and confirm they handle warranty replacements directly.',
  },
  {
    claim: '"Ceramic coating hides swirl marks and scratches."',
    reality:
      'Ceramic and graphene coatings are thin sacrificial layers. They add gloss and chemical resistance, but they lock in whatever paint defects are underneath if the clear coat is not corrected first.',
    check:
      'Inspect your paint under 5000K lighting with the detailer before any coating goes on, and ask what stage of paint correction is included.',
  },
];

const RECOMMENDATION_STEPS = [
  {
    step: '01',
    title: 'Your Car',
    detail: 'Make, clear-coat hardness, colour, and whether panels have been repainted.',
  },
  {
    step: '02',
    title: 'Current Paint Condition',
    detail: 'Swirl marks, deep scratches, water etching, and panel-by-panel paint thickness.',
  },
  {
    step: '03',
    title: 'How You Use It',
    detail: 'Daily Mumbai traffic, open vs. covered parking, highway trips, and how it is washed.',
  },
  {
    step: '04',
    title: 'What You Expect',
    detail: 'Whether your priority is rock-chip defense, easy washing, gloss, or budget.',
  },
  {
    step: '05',
    title: 'Our Recommendation',
    detail: 'Only the protection that fits those four answers — nothing padded onto the invoice.',
    highlight: true,
  },
];

const COMMITMENTS = [
  'If paint correction is unnecessary, we will tell you.',
  'If a ceramic coating is enough for how you drive, we will tell you.',
  'If PPF makes sense for your car, we will explain which panels actually need it.',
  'If a product cannot meet your expectations, we will tell you before you book.',
];

export function TransparencyView() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { openConsultation } = useConsultation();

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const heroImg = rootRef.current?.querySelector('[data-hero-parallax]');
      if (heroImg) {
        gsap.to(heroImg, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroImg.closest('section'),
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 1.03 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.phoneRaw}?text=${encodeURIComponent(
    "Hi Optimum Detailerz, I read The Detailer's Truth and would like honest advice on protecting my car."
  )}`;

  return (
    <div ref={rootRef} className="bg-[#090A0B] text-[#F7F7F5]">
      {/* A — HERO */}
      <section className="relative w-full min-h-[78vh] flex items-end overflow-hidden pt-[var(--nav-offset)] pb-16 md:pb-24 border-b border-white/10">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div data-hero-parallax className="relative w-full h-[112%] -top-[6%]">
            <Image
              src="/assets/cars/volkswagen rangerover/volkswagen_rangerover_2.jpg"
              alt="Optimum Detailerz technicians machine-polishing a Land Rover Defender hood in the Chembur studio"
              fill
              sizes="100vw"
              quality={82}
              priority
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/70 to-[#090A0B]/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B]/85 via-[#090A0B]/40 to-transparent" />
        </div>

        <Container className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-[#D99036]" />
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036]">
              The Detailer&apos;s Truth
            </span>
          </div>

          <h1 className="font-display font-medium text-hero-editorial tracking-tight text-[#F7F7F5] max-w-4xl mb-6">
            Before you protect your car,
            <span className="block text-[#F0EEE8]/65 mt-1">
              know what you&apos;re paying for.
            </span>
          </h1>

          <p className="text-[16px] md:text-[18px] text-[#A7A7A7] font-light leading-[1.7] max-w-xl border-l-2 border-[#D99036] pl-5">
            No jargon or inflated promises. Just what we believe every car owner in Mumbai should know before choosing PPF, ceramic coating, or paint correction.
          </p>
        </Container>
      </section>

      {/* B — BRAND PHILOSOPHY (WARM IVORY) */}
      <section className="bg-[#F0EEE8] text-[#090A0B] py-20 md:py-28 border-b border-[#090A0B]/10">
        <Container>
          <div data-reveal className="max-w-4xl mx-auto text-center space-y-7">
            <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#BD762D]">
              Studio Philosophy
            </p>
            <h2 className="font-display font-medium text-[clamp(28px,3.6vw,50px)] leading-[1.12] tracking-tight text-[#090A0B]">
              &ldquo;A luxury workshop without integrity is just an expensive showroom for deception.&rdquo;
            </h2>
            <div className="w-14 h-[1px] bg-[#D99036] mx-auto" />
            <p className="text-[16px] md:text-[19px] text-[#151719]/85 font-light leading-[1.75] max-w-2xl mx-auto">
              Our customers&apos; cars are not test beds for unverified products or guesswork. You should never have to chase an installer for honest answers — transparency and accountability are the baseline of how we work.
            </p>
          </div>
        </Container>
      </section>

      {/* C — THREE TRANSPARENCY PRINCIPLES (VARIED EDITORIAL RHYTHM) */}
      <section className="bg-[#090A0B] py-20 md:py-28 border-b border-white/10">
        <Container className="space-y-24 md:space-y-32">
          {/* Principle 01 — Image left, text right */}
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div data-image-reveal className="lg:col-span-5 relative aspect-[4/3] overflow-hidden rounded-[2px] border border-white/10 bg-[#151719] order-2 lg:order-1">
              <Image
                src="/assets/cars/porsche audi ferrari/porsche_audi_ferrari_19.jpg"
                alt="Black Mercedes-Maybach S-Class at Optimum Detailerz Chembur studio"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold tracking-[0.25em] text-[#D99036]">01</span>
                <div className="w-8 h-[1px] bg-[#D99036]/50" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A7A7A7]">
                  Warranty Reality
                </span>
              </div>
              <h3 className="font-display font-medium text-[28px] md:text-[38px] leading-[1.15] tracking-tight text-[#F7F7F5]">
                A warranty is only as good as who honours it.
              </h3>
              <p className="text-[15px] md:text-[17px] text-[#A7A7A7] font-light leading-[1.75] max-w-2xl">
                A printed 10-year warranty certificate means nothing if a manufacturer rejects valid claims when film yellows, cracks, or delaminates. We have seen premium brands deny proper inspection and prioritise sales numbers over standing behind their film. When something goes wrong, you need an installer who will advocate for you directly.
              </p>
            </div>
          </div>

          <div className="h-[1px] bg-white/10" />

          {/* Principle 02 — Text left, studio photo right */}
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold tracking-[0.25em] text-[#D99036]">02</span>
                <div className="w-8 h-[1px] bg-[#D99036]/50" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A7A7A7]">
                  Craft Over Labels
                </span>
              </div>
              <h3 className="font-display font-medium text-[28px] md:text-[38px] leading-[1.15] tracking-tight text-[#F7F7F5]">
                The product matters. The installer matters more.
              </h3>
              <p className="text-[15px] md:text-[17px] text-[#A7A7A7] font-light leading-[1.75] max-w-2xl">
                A global brand name does not guarantee a clean installation. Surface preparation, bay cleanliness, edge wrapping, and the willingness to reject a bad roll of film all sit with the detailer. We have stopped carrying well-known niche brands simply because their local leadership lacked the accountability we expect for our customers.
              </p>
            </div>

            <div data-image-reveal className="lg:col-span-5 relative aspect-[4/3] overflow-hidden rounded-[2px] border border-white/10 bg-[#151719]">
              <Image
                src="/assets/vendor/audi-a4-01.jpg"
                alt="Daytona Grey Audi A4 40 TFSI finished at the Optimum Detailerz Chembur studio"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="h-[1px] bg-white/10" />

          {/* Principle 03 — Swirl inspection macro left, narrative right */}
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div data-image-reveal className="lg:col-span-5 relative aspect-[4/3] overflow-hidden rounded-[2px] border border-white/10 bg-[#151719] order-2 lg:order-1">
              <Image
                src="/assets/cars/porsche audi ferrari/porsche_audi_ferrari_3.jpg"
                alt="Close-up of a Maybach emblem on mirror-corrected deep black clear coat"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold tracking-[0.25em] text-[#D99036]">03</span>
                <div className="w-8 h-[1px] bg-[#D99036]/50" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A7A7A7]">
                  Preparation First
                </span>
              </div>
              <h3 className="font-display font-medium text-[28px] md:text-[38px] leading-[1.15] tracking-tight text-[#F7F7F5]">
                A coating doesn&apos;t fix bad paint.
              </h3>
              <p className="text-[15px] md:text-[17px] text-[#A7A7A7] font-light leading-[1.75] max-w-2xl">
                Ceramic and graphene coatings are sacrificial protective layers. They improve gloss, make washing easier, and shield against environmental fallout — they do not fill deep scratches or erase swirl marks. Applying a coating without proper paint correction first only seals defects under a shiny layer.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* D — CLAIM VS REALITY (GRAPHITE) */}
      <section className="bg-[#151719] py-20 md:py-28 border-b border-white/10">
        <Container>
          <div data-reveal className="max-w-2xl mb-12 md:mb-16">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-[#D99036]" />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036]">
                Claim vs. Reality
              </span>
            </div>
            <h2 className="font-display font-medium text-[32px] md:text-[44px] leading-[1.12] tracking-tight text-[#F7F7F5]">
              What you&apos;re told, and what to actually check.
            </h2>
          </div>

          <div className="space-y-6">
            {CLAIMS_VS_REALITY.map((item, idx) => (
              <div
                key={idx}
                data-reveal
                className="bg-[#090A0B] border border-white/10 rounded-[2px] p-6 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-[#A7A7A7]">
                    <ShieldAlert className="w-4 h-4 text-[#D99036]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                      What Is Claimed
                    </span>
                  </div>
                  <h3 className="font-display font-medium text-[20px] md:text-[22px] text-[#F7F7F5] leading-snug">
                    {item.claim}
                  </h3>
                </div>

                <div className="lg:col-span-4 space-y-2.5 border-t lg:border-t-0 lg:border-l border-white/10 pt-5 lg:pt-0 lg:pl-8">
                  <div className="flex items-center gap-2 text-[#D99036]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                      What It Actually Means
                    </span>
                  </div>
                  <p className="text-[14px] md:text-[15px] text-[#A7A7A7] font-light leading-[1.7]">
                    {item.reality}
                  </p>
                </div>

                <div className="lg:col-span-4 space-y-2.5 border-t lg:border-t-0 lg:border-l border-white/10 pt-5 lg:pt-0 lg:pl-8">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0EEE8]/75">
                    What You Should Check
                  </span>
                  <p className="text-[14px] md:text-[15px] text-[#F0EEE8]/90 font-light leading-[1.7]">
                    {item.check}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* E — FROM EXPERIENCE / DOCUMENTED CASES (WARM IVORY) */}
      <section className="bg-[#F0EEE8] text-[#090A0B] py-20 md:py-28 border-b border-[#090A0B]/10">
        <Container>
          <div data-reveal className="max-w-2xl mb-14 md:mb-16">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-[#BD762D]" />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#BD762D]">
                From Experience
              </span>
            </div>
            <h2 className="font-display font-medium text-[32px] md:text-[44px] leading-[1.12] tracking-tight text-[#090A0B] mb-4">
              Two real cases that shaped our standards.
            </h2>
            <p className="text-[15px] md:text-[17px] text-[#151719]/80 font-light leading-[1.7]">
              Actual warranty situations we handled directly — and why we are strict about the brands we keep on our shelves.
            </p>
          </div>

          <div className="space-y-12">
            {/* Case 01 */}
            <article
              data-reveal
              className="bg-white/60 border border-[#090A0B]/10 rounded-[2px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div data-image-reveal className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#151719]">
                <Image
                  src="/assets/cars/BMW M340i awaiting/BMW_M340i_awaiting_1.jpg"
                  alt="Red BMW M340i and technician finishing a red Volkswagen Virtus inside the Optimum Detailerz studio bay"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-7 md:p-10 lg:p-12 space-y-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#BD762D]">
                    Case 01 · BMW X5
                  </span>
                  <h3 className="font-display font-semibold text-[24px] md:text-[28px] text-[#090A0B] mt-1">
                    The Warranty Downgrade
                  </h3>
                </div>

                <div className="space-y-5 text-[15px] text-[#151719]/85 leading-[1.7]">
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#BD762D] mb-1.5">
                      What Happened
                    </h4>
                    <p>
                      A premium PPF installed on a BMW X5 required a warranty replacement due to yellowing. The manufacturer approved the claim, but dispatched an inferior, significantly cheaper film line as the replacement without notifying the customer of the product swap.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#BD762D] mb-1.5">
                      What We Found &amp; Did
                    </h4>
                    <p>
                      A price difference of tens of thousands of rupees was being absorbed at the brand level while the replacement dragged on for months. We intercepted the inferior film, challenged the local management, and refused to let the customer be shortchanged.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#090A0B]/10">
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#090A0B] mb-1.5">
                      What Car Owners Should Know
                    </h4>
                    <p>
                      Never assume a warranty approval automatically means an exact like-for-like replacement. Always verify the exact film tier and specification being reinstalled.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Case 02 */}
            <article
              data-reveal
              className="bg-white/60 border border-[#090A0B]/10 rounded-[2px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-7 p-7 md:p-10 lg:p-12 space-y-6 order-2 lg:order-1">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#BD762D]">
                    Case 02 · Accountability
                  </span>
                  <h3 className="font-display font-semibold text-[24px] md:text-[28px] text-[#090A0B] mt-1">
                    The Blanket Rejection
                  </h3>
                </div>

                <div className="space-y-5 text-[15px] text-[#151719]/85 leading-[1.7]">
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#BD762D] mb-1.5">
                      What Happened
                    </h4>
                    <p>
                      A customer&apos;s vehicle showed severe film yellowing well within the brand&apos;s 5-year warranty period. Despite clear visual evidence, the manufacturer&apos;s CEO rejected the claim outright.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#BD762D] mb-1.5">
                      What We Found &amp; Did
                    </h4>
                    <p>
                      No scientific post-mortem analysis was carried out. Because we could not expose future customers to a brand that would not honour its own 5-year warranty, we discontinued our partnership with that brand.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#090A0B]/10">
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#090A0B] mb-1.5">
                      What Car Owners Should Know
                    </h4>
                    <p>
                      Ask your detailer which brands they have stopped working with and why. A studio&apos;s willingness to walk away from a supplier tells you how seriously they take your car.
                    </p>
                  </div>
                </div>
              </div>

              <div data-image-reveal className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#151719] order-1 lg:order-2">
                <Image
                  src="/assets/cars/volkswagen automobiledetailing mumbai/volkswagen_automobiledetailing_mumbai_3.jpg"
                  alt="Red Volkswagen Virtus GT finished at the Optimum Detailerz Chembur studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* F — HOW WE RECOMMEND A SERVICE (NORMAL 2-COL EDITORIAL) */}
      <section className="bg-[#090A0B] py-20 md:py-28 border-b border-white/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-reveal className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-[1px] bg-[#D99036]" />
                  <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036]">
                    How We Recommend
                  </span>
                </div>
                <h2 className="font-display font-medium text-[32px] md:text-[42px] leading-[1.12] tracking-tight text-[#F7F7F5]">
                  The service follows the car, not a sales target.
                </h2>
                <p className="text-[15px] text-[#A7A7A7] font-light leading-[1.7]">
                  Before we quote anything, we look at five things in order inside the bay.
                </p>
              </div>

              <div data-image-reveal className="relative aspect-[4/3] overflow-hidden rounded-[2px] border border-white/10 bg-[#151719]">
                <Image
                  src="/assets/cars/volkswagen beetle cars/volkswagen_beetle_cars_1.jpg"
                  alt="Gloved Optimum Detailerz technician holding a factory panel tag against glossy yellow paintwork"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {RECOMMENDATION_STEPS.map((s) => (
                <div
                  key={s.step}
                  data-reveal
                  className={`p-5 md:p-6 rounded-[2px] border transition-colors ${
                    s.highlight
                      ? 'bg-[#151719] border-[#D99036]/50'
                      : 'bg-[#151719]/60 border-white/10'
                  }`}
                >
                  <div className="flex items-start gap-4 md:gap-5">
                    <span
                      className={`text-[12px] font-bold tracking-[0.2em] pt-1 ${
                        s.highlight ? 'text-[#D99036]' : 'text-[#A7A7A7]'
                      }`}
                    >
                      {s.step}
                    </span>
                    <div className="space-y-1">
                      <h3
                        className={`font-display font-medium text-[19px] md:text-[22px] ${
                          s.highlight ? 'text-[#D99036]' : 'text-[#F7F7F5]'
                        }`}
                      >
                        {s.title}
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-[#A7A7A7] font-light leading-[1.65]">
                        {s.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* G — OUR COMMITMENTS & SERVICES BRIDGE (GRAPHITE) */}
      <section className="bg-[#151719] py-20 md:py-24 border-b border-white/10">
        <Container className="space-y-16">
          <div data-reveal className="space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-8 h-[1px] bg-[#D99036]" />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036]">
                Our Commitments
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {COMMITMENTS.map((line, i) => (
                <div
                  key={i}
                  className="bg-[#090A0B] border border-white/10 border-l-2 border-l-[#D99036] rounded-[2px] p-6 md:p-7"
                >
                  <p className="font-display font-medium text-[18px] md:text-[21px] text-[#F7F7F5] leading-snug">
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            data-reveal
            className="bg-[#090A0B] border border-white/10 rounded-[2px] p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <h3 className="font-display font-medium text-[22px] md:text-[26px] text-[#F7F7F5]">
                Understand your options before deciding.
              </h3>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] md:text-[14px] text-[#A7A7A7]">
                <Link href="/services/ppf" className="hover:text-[#D99036] transition-colors">
                  PPF
                </Link>
                <span className="text-white/25">/</span>
                <Link href="/services/ceramic-coating" className="hover:text-[#D99036] transition-colors">
                  Ceramic Coating
                </Link>
                <span className="text-white/25">/</span>
                <Link href="/services#paint-correction" className="hover:text-[#D99036] transition-colors">
                  Paint Correction
                </Link>
                <span className="text-white/25">/</span>
                <Link href="/services#detailing" className="hover:text-[#D99036] transition-colors">
                  Detailing
                </Link>
              </div>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-white/20 hover:border-[#D99036] text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7F7F5] hover:text-[#D99036] transition-colors flex-shrink-0"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* H — FINAL CONSULTATION CTA */}
      <section className="bg-[#090A0B] py-20 md:py-28">
        <Container>
          <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-8 h-[1px] bg-[#D99036]" />
                <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036]">
                  Chembur · Mumbai
                </span>
              </div>

              <h2 className="font-display font-medium text-[34px] md:text-[48px] leading-[1.08] tracking-tight text-[#F7F7F5]">
                Start with a conversation, not a package.
              </h2>

              <p className="text-[15px] md:text-[17px] text-[#A7A7A7] font-light leading-[1.7] max-w-xl">
                Tell us what you drive and how you use it. We&apos;ll inspect the paint with you in Chembur and explain what actually makes sense — with zero pressure.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => openConsultation()}
                  className="inline-flex items-center justify-center gap-2 px-8 h-[52px] bg-[#D99036] hover:bg-[#BD762D] text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.18em] rounded-full transition-colors"
                >
                  Book a Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 h-[52px] border border-white/20 hover:border-white/40 text-[#F0EEE8] text-[11px] font-bold uppercase tracking-[0.18em] rounded-full transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  WhatsApp Optimum
                </a>
              </div>
            </div>

            <div data-image-reveal className="lg:col-span-5 relative aspect-[4/3] overflow-hidden rounded-[2px] border border-white/10 bg-[#151719]">
              <Image
                src="/assets/cars/bmw monsoondiaries monsoonseason/bmw_monsoondiaries_monsoonseason_1.jpg"
                alt="Macro hydrophobic water bead on freshly protected metallic paint"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
