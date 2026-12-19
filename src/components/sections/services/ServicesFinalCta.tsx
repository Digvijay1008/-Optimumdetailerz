'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { useConsultation } from '@/components/providers/ConsultationProvider';

export function ServicesFinalCta() {
  const { openConsultation } = useConsultation();

  return (
    <section className="relative w-full bg-obsidian py-24 md:py-32 flex flex-col items-center justify-center text-center px-6">
      <div className="flex flex-col items-center max-w-2xl">
        
        <h2 className="font-display text-[40px] md:text-[56px] text-soft-white leading-[1.1] mb-6 tracking-tight">
          Still not sure?
        </h2>
        
        <p className="text-[16px] md:text-[18px] text-silver font-light leading-relaxed mb-4">
          That's what the consultation is for.
        </p>
        <p className="text-[15px] text-muted-silver leading-relaxed mb-12">
          Tell us what you drive and what you're trying to achieve. We'll help you understand what actually makes sense.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <button 
            onClick={() => openConsultation()}
            className="group flex items-center justify-center gap-3 bg-[#D99036] text-[#090A0B] px-10 h-[54px] rounded-full text-[12px] font-bold uppercase tracking-[0.1em] hover:bg-[#BD762D] transition-all duration-300"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a 
            href="https://wa.me/919795699699"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-silver hover:text-soft-white transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
            WhatsApp Us
          </a>
        </div>
        
      </div>
    </section>
  );
}
