import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowRight } from 'lucide-react';

export function TransparencyBridge() {
  return (
    <section className="w-full bg-[#0d0d0e] py-16 md:py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 bg-carbon/30 border border-white/5 p-8 md:p-12">
          
          <div className="flex flex-col max-w-xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-silver mb-4">
              Our Philosophy
            </span>
            <h3 className="text-[24px] md:text-[32px] font-display text-soft-white leading-[1.2] mb-4">
              Know what you're paying for.
            </h3>
            <p className="text-[14px] text-muted-silver leading-relaxed">
              We believe owners should understand exactly what protection products can — and cannot — do. No exaggerated claims, no fake warranties. Just physics and facts.
            </p>
          </div>

          <a 
            href="/transparency"
            className="group shrink-0 inline-flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-soft-white px-8 h-[52px] rounded-[4px] text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-white hover:text-obsidian transition-all duration-300"
          >
            <span>Read The Detailer's Truth</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>

        </div>
      </Container>
    </section>
  );
}
