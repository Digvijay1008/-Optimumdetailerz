'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { siteConfig } from '@/data/site';

gsap.registerPlugin(ScrollTrigger);

export function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const whatsappNumber = siteConfig.contact.phoneRaw.replace('+', '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Optimum Detailerz, I'd like to enquire about detailing services for my car."
  )}`;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const intro = el.querySelector('[data-cta-intro]');
      const rows = el.querySelectorAll('[data-cta-row]');

      if (intro) {
        gsap.fromTo(
          intro,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (rows.length > 0) {
        gsap.fromTo(
          rows,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: rows[0],
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full bg-[#151719] border-t border-white/10 py-16 md:py-24 lg:py-28"
    >
      <Container className="px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Left: Editorial Invitation */}
          <div data-cta-intro className="lg:col-span-7">
            <span className="block text-[11px] font-mono uppercase tracking-[0.22em] text-[#D99036] mb-4">
              LET&apos;S TALK ABOUT YOUR CAR
            </span>
            <h2 className="font-display font-medium text-[34px] sm:text-[46px] md:text-[56px] text-[#F7F7F5] leading-[1.06] tracking-tight mb-5 text-balance">
              Your car deserves the right care.
            </h2>
            <p className="text-[15px] md:text-[16px] text-[#A7A7A7] font-light leading-[1.7] max-w-xl mb-8">
              Tell us what you drive and what you want to protect. We&apos;ll assess your needs, explain your options and recommend what&apos;s actually right for your vehicle. No unnecessary upselling.
            </p>
            <Button
              variant="consultation"
              className="w-full sm:w-auto bg-[#D99036] hover:bg-[#BD762D] text-[#090A0B] rounded-full"
            >
              Book Your Studio Inspection
            </Button>
          </div>

          {/* Right: Full-Row Clickable Contact Index */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-white/10 border-y border-white/10">
            <a
              data-cta-row
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Optimum Detailerz on WhatsApp"
              className="group flex items-center justify-between gap-4 py-5 px-2 -mx-2 rounded-[2px] min-h-[76px] hover:bg-[#090A0B]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] transition-colors duration-300"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-10 h-10 rounded-full border border-white/10 bg-[#090A0B] group-hover:border-[#D99036]/60 flex items-center justify-center shrink-0 transition-colors">
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#D99036] mb-0.5">
                    WhatsApp
                  </span>
                  <span className="block font-display text-[16px] sm:text-[17px] text-[#F7F7F5] group-hover:text-[#D99036] transition-colors truncate">
                    Chat with our detailing team.
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#A7A7A7] group-hover:text-[#D99036] shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              data-cta-row
              href={`tel:${siteConfig.contact.phoneRaw}`}
              aria-label={`Call Optimum Detailerz at ${siteConfig.contact.phone}`}
              className="group flex items-center justify-between gap-4 py-5 px-2 -mx-2 rounded-[2px] min-h-[76px] hover:bg-[#090A0B]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] transition-colors duration-300"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-10 h-10 rounded-full border border-white/10 bg-[#090A0B] group-hover:border-[#D99036]/60 flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-4 h-4 text-[#D99036]" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#A7A7A7] group-hover:text-[#D99036] transition-colors mb-0.5">
                    Phone
                  </span>
                  <span className="block font-display text-[16px] sm:text-[17px] text-[#F7F7F5] group-hover:text-[#D99036] transition-colors">
                    {siteConfig.contact.phone}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#A7A7A7] group-hover:text-[#D99036] shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              data-cta-row
              href={`mailto:${siteConfig.contact.email}`}
              aria-label={`Email Optimum Detailerz at ${siteConfig.contact.email}`}
              className="group flex items-center justify-between gap-4 py-5 px-2 -mx-2 rounded-[2px] min-h-[76px] hover:bg-[#090A0B]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] transition-colors duration-300"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-10 h-10 rounded-full border border-white/10 bg-[#090A0B] group-hover:border-[#D99036]/60 flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-4 h-4 text-[#D99036]" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#A7A7A7] group-hover:text-[#D99036] transition-colors mb-0.5">
                    Email
                  </span>
                  <span className="block font-display text-[16px] sm:text-[17px] text-[#F7F7F5] group-hover:text-[#D99036] transition-colors truncate">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#A7A7A7] group-hover:text-[#D99036] shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
