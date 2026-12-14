'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '../ui/Container';
import { useConsultation } from '../providers/ConsultationProvider';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/data/site';

export function Footer() {
  const { openConsultation } = useConsultation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-obsidian pt-20 md:pt-32 pb-24 md:pb-8 border-t border-white/5 overflow-hidden">
      <Container className="px-6 md:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-24">
          
          {/* Brand Area */}
          <div className="flex flex-col items-start lg:w-1/3">
            <a href="/" className="group inline-flex items-center gap-4 mb-8">
              <div className="relative h-16 w-16 flex items-center justify-center">
                <Image
                  src="/brand/logo.jpg"
                  alt={`${siteConfig.name} Logo`}
                  fill
                  sizes="64px"
                  className="object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300 rounded-sm"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-[18px] leading-[1.1] tracking-wide uppercase text-soft-white">
                  Optimum
                </span>
                <span className="font-display font-bold text-[18px] leading-[1.1] tracking-wide uppercase text-orange-brand">
                  Detailerz
                </span>
              </div>
            </a>
            
            <p className="text-[14px] font-medium tracking-[0.1em] text-silver uppercase mb-8">
              Perfection begins where<br className="hidden sm:block" /> the showroom ends.
            </p>

            <button 
              onClick={() => openConsultation()}
              className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-soft-white hover:text-orange-brand transition-colors duration-300"
            >
              Book a Consultation
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Grid Area */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-8 lg:w-2/3">
            
            {/* 01 - Explore */}
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-6">Explore</span>
              <ul className="flex flex-col gap-4">
                <li><a href="/" className="text-[13px] text-silver hover:text-soft-white transition-colors">Home</a></li>
                <li><a href="/services" className="text-[13px] text-silver hover:text-soft-white transition-colors">Services</a></li>
                <li><a href="/showroom" className="text-[13px] text-silver hover:text-soft-white transition-colors">Showroom</a></li>
                <li><a href="/transparency" className="text-[13px] text-silver hover:text-soft-white transition-colors">The Detailer's Truth</a></li>
                <li><a href="/blog" className="text-[13px] text-silver hover:text-soft-white transition-colors">Detailing Journal</a></li>
              </ul>
            </div>

            {/* 02 - Services */}
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-6">Services</span>
              <ul className="flex flex-col gap-4">
                <li><a href="/services/ppf" className="text-[13px] text-silver hover:text-soft-white transition-colors">Paint Protection Film</a></li>
                <li><a href="/services/ceramic-coating" className="text-[13px] text-silver hover:text-soft-white transition-colors">Ceramic Coatings</a></li>
                <li><a href="/services#paint-correction" className="text-[13px] text-silver hover:text-soft-white transition-colors">Paint Correction</a></li>
                <li><a href="/services#detailing" className="text-[13px] text-silver hover:text-soft-white transition-colors">Restoration Detailing</a></li>
              </ul>
            </div>

            {/* 03 - Contact */}
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-6">Contact</span>
              <ul className="flex flex-col gap-4">
                <li><a href="tel:+919795699699" className="text-[13px] text-silver hover:text-soft-white transition-colors">+91 97 95 699 699</a></li>
                <li><a href="https://wa.me/919795699699" target="_blank" rel="noreferrer" className="text-[13px] text-silver hover:text-soft-white transition-colors">WhatsApp Us</a></li>
                <li><a href="mailto:optimumdetailerz@gmail.com" className="text-[13px] text-silver hover:text-soft-white transition-colors">optimumdetailerz@gmail.com</a></li>
                <li className="text-[13px] text-silver/60 leading-relaxed mt-2">
                  Duleep Singh Marg (RCF Road)<br />
                  Chembur East, Mumbai 400074
                </li>
              </ul>
            </div>

            {/* 04 - Follow */}
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-6">Follow</span>
              <ul className="flex flex-col gap-4">
                <li><a href="https://www.instagram.com/optimum_detailerz/" target="_blank" rel="noreferrer" className="text-[13px] text-silver hover:text-soft-white transition-colors">Instagram</a></li>
                <li><a href="https://www.facebook.com/optimumdetailerz/" target="_blank" rel="noreferrer" className="text-[13px] text-silver hover:text-soft-white transition-colors">Facebook</a></li>
                <li><a href="https://www.google.com/maps/place/Optimum+Detailerz/@19.0315175,72.8847891,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c8a5b2f8acb1:0xade4348369aef177!8m2!3d19.0315175!4d72.887364!16s%2Fg%2F11clt18wvr" target="_blank" rel="noreferrer" className="text-[13px] text-silver hover:text-soft-white transition-colors">Google Reviews</a></li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <span className="text-[11px] font-mono tracking-[0.1em] text-muted-silver">
            © {currentYear} Optimum Detailerz. All rights reserved.
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-silver">
            Mumbai · 🇮🇳
          </span>
        </div>

      </Container>
      
      {/* Large Architectural Background Wordmark */}
      <div className="pointer-events-none absolute bottom-[-4vw] left-0 w-full overflow-hidden flex justify-center opacity-[0.015] select-none z-0">
        <span className="font-display font-bold text-[18vw] leading-none tracking-tighter whitespace-nowrap text-white">
          OPTIMUM
        </span>
      </div>
    </footer>
  );
}
