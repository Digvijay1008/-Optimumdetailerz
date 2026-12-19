'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '../ui/Container';
import { useConsultation } from '../providers/ConsultationProvider';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { siteConfig } from '@/data/site';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Optimum+Detailerz/@19.0315175,72.8847891,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c8a5b2f8acb1:0xade4348369aef177!8m2!3d19.0315175!4d72.887364!16s%2Fg%2F11clt18wvr';

export function Footer() {
  const { openConsultation } = useConsultation();
  const currentYear = new Date().getFullYear();

  const whatsappUrl = `https://wa.me/${siteConfig.contact.phoneRaw.replace('+', '')}?text=${encodeURIComponent(
    "Hi Optimum Detailerz, I'd like to enquire about detailing services for my car."
  )}`;

  const navLinkClass =
    'inline-flex items-center min-h-[36px] py-1 text-[13px] text-[#A7A7A7] hover:text-[#D99036] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] rounded-[2px] transition-colors duration-200';

  return (
    <footer className="relative w-full bg-[#090A0B] pt-16 md:pt-24 pb-24 md:pb-8 border-t border-white/10 overflow-hidden">
      <Container className="px-4 sm:px-6 md:px-8 relative z-10">
        <div
          className="flex flex-col lg:flex-row gap-12 lg:gap-16 mb-16 md:mb-20"
        >
          {/* 1. Brand & Tagline */}
          <div className="flex flex-col items-start lg:w-1/3">
            <Link
              href="/"
              aria-label="Optimum Detailerz Home"
              className="inline-flex items-center mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] rounded-[2px]"
            >
              <Image
                src="/brand/optimum-detailerz-nav.webp"
                alt="Optimum Detailerz"
                width={403}
                height={114}
                className="h-11 md:h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-[12px] sm:text-[13px] font-mono uppercase tracking-[0.14em] text-[#A7A7A7] leading-relaxed mb-7">
              PERFECTION BEGINS WHERE
              <br className="hidden sm:block" /> THE SHOWROOM ENDS.
            </p>

            <button
              type="button"
              onClick={() => openConsultation()}
              className="group inline-flex items-center gap-2.5 px-6 h-[44px] rounded-full border border-[#D99036]/75 bg-[#D99036]/10 hover:bg-[#D99036] text-[#F7F7F5] hover:text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.14em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] transition-colors duration-300"
            >
              Book a Consultation
              <ArrowRight className="w-3.5 h-3.5 text-[#D99036] group-hover:text-[#090A0B] group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>

          {/* 2–5. Four-Column Directory */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 lg:gap-8 lg:w-2/3">
            {/* 01 - Explore */}
            <div className="flex flex-col">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#D99036] mb-4">
                Explore
              </span>
              <ul className="flex flex-col gap-1.5">
                <li>
                  <Link href="/" className={navLinkClass}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className={navLinkClass}>
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/showroom" className={navLinkClass}>
                    Showroom
                  </Link>
                </li>
                <li>
                  <Link href="/transparency" className={navLinkClass}>
                    The Detailer&apos;s Truth
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className={navLinkClass}>
                    Detailing Journal
                  </Link>
                </li>
              </ul>
            </div>

            {/* 02 - Services */}
            <div className="flex flex-col">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#D99036] mb-4">
                Services
              </span>
              <ul className="flex flex-col gap-1.5">
                <li>
                  <Link href="/services/ppf" className={navLinkClass}>
                    Paint Protection Film
                  </Link>
                </li>
                <li>
                  <Link href="/services/ceramic-coating" className={navLinkClass}>
                    Ceramic Coating
                  </Link>
                </li>
                <li>
                  <Link href="/services#paint-correction" className={navLinkClass}>
                    Paint Correction
                  </Link>
                </li>
                <li>
                  <Link href="/services#detailing" className={navLinkClass}>
                    Restoration Detailing
                  </Link>
                </li>
              </ul>
            </div>

            {/* 03 - Contact (Full-Row Clickable) */}
            <div className="col-span-2 md:col-span-1 flex flex-col">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#D99036] mb-4">
                Contact
              </span>
              <div className="flex flex-col gap-2">
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  aria-label={`Call ${siteConfig.contact.phone}`}
                  className="group flex items-center gap-2.5 min-h-[40px] py-1 text-[13px] text-[#F7F7F5]/90 hover:text-[#D99036] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] rounded-[2px] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D99036] shrink-0" />
                  <span>{siteConfig.contact.phone}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Optimum Detailerz on WhatsApp"
                  className="group flex items-center gap-2.5 min-h-[40px] py-1 text-[13px] text-[#F7F7F5]/90 hover:text-[#D99036] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] rounded-[2px] transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  aria-label={`Email ${siteConfig.contact.email}`}
                  className="group flex items-center gap-2.5 min-h-[40px] py-1 text-[13px] text-[#A7A7A7] hover:text-[#D99036] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] rounded-[2px] transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D99036] shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Optimum Detailerz Chembur East studio in Google Maps"
                  className="group flex items-start gap-2.5 py-2 text-[12.5px] text-[#A7A7A7] hover:text-[#D99036] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] rounded-[2px] leading-relaxed transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D99036] shrink-0 mt-1" />
                  <span>
                    Duleep Singh Marg (RCF Road)
                    <br />
                    Chembur East, Mumbai 400074
                    <span className="inline-flex items-center gap-1 ml-1 text-[#D99036]">
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* 04 - Follow */}
            <div className="col-span-2 md:col-span-1 flex flex-col">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#D99036] mb-4">
                Follow
              </span>
              <ul className="flex flex-col gap-1.5">
                <li>
                  <a
                    href="https://www.instagram.com/optimum_detailerz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={navLinkClass}
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/optimumdetailerz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={navLinkClass}
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={navLinkClass}
                  >
                    <span>Google Reviews</span>
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-60" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Location Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-7 border-t border-white/10 gap-3 text-center sm:text-left">
          <span className="text-[11px] font-mono tracking-[0.1em] text-[#A7A7A7]/75">
            © {currentYear} Optimum Detailerz. All rights reserved.
          </span>
          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A7A7A7]/75">
            Chembur East · Mumbai
          </span>
        </div>
      </Container>

      {/* Subtle Static Architectural Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-4vw] left-0 w-full overflow-hidden flex justify-center opacity-[0.018] select-none z-0"
      >
        <span className="font-display font-bold text-[18vw] leading-none tracking-tighter whitespace-nowrap text-[#F7F7F5]">
          OPTIMUM
        </span>
      </div>
    </footer>
  );
}
