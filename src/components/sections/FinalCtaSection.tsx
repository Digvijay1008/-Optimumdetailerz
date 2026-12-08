'use client';

import React from 'react';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { useConsultation } from '../providers/ConsultationProvider';

export function FinalCtaSection() {
  const { openConsultation } = useConsultation();

  return (
    <section className="relative w-full min-h-[65vh] md:min-h-[75vh] flex items-center justify-center overflow-hidden border-t border-white/5 bg-obsidian">
      
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/cars/Audi%20Q8/Audi_Q8_1.webp" 
          alt="Optimum Detailerz Craftsmanship"
          className="w-full h-full object-cover object-center opacity-30 scale-105"
        />
        {/* Darkening Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-transparent to-obsidian opacity-50" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center text-center py-20">
        
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
          <div className="w-8 h-[1px] bg-orange-brand" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-brand">
            Ready when you are
          </span>
          <div className="w-8 h-[1px] bg-orange-brand" />
        </div>

        {/* Headline */}
        <h2 
          className="font-display text-[40px] md:text-[56px] lg:text-[72px] text-soft-white leading-[1.05] mb-8 tracking-tight opacity-0 animate-fade-in-up"
          style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
        >
          Your car deserves<br />
          the right protection.
        </h2>

        {/* Supporting Copy */}
        <p 
          className="text-[16px] md:text-[18px] text-silver font-light leading-relaxed mb-12 max-w-lg opacity-0 animate-fade-in-up"
          style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
        >
          Tell us about your car. We'll help you understand what it actually needs.
        </p>

        {/* Actions */}
        <div 
          className="flex flex-col sm:flex-row items-center gap-6 md:gap-8 mb-16 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '700ms', animationFillMode: 'forwards' }}
        >
          {/* Primary CTA */}
          <button 
            onClick={() => openConsultation()}
            className="group flex items-center justify-center gap-3 bg-orange-brand text-soft-white px-10 h-[56px] rounded-[4px] text-[12px] font-bold uppercase tracking-[0.1em] hover:bg-[#ff6a1a] transition-all duration-300 shadow-[0_0_40px_rgba(255,107,0,0.1)] hover:shadow-[0_0_40px_rgba(255,107,0,0.25)]"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Secondary Actions */}
          <div className="flex items-center gap-8">
            <a 
              href="https://wa.me/919795699699"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-silver hover:text-soft-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
              WhatsApp Us
            </a>
            
            <a 
              href="tel:+919795699699"
              className="group flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-silver hover:text-soft-white transition-colors"
            >
              <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Call Us
            </a>
          </div>
        </div>

        {/* Location Metadata */}
        <div 
          className="flex flex-col items-center gap-3 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '900ms', animationFillMode: 'forwards' }}
        >
          <div className="w-[1px] h-8 bg-white/10 mb-2" />
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-muted-silver">
            Chembur · Mumbai
          </span>
        </div>

      </div>

    </section>
  );
}
