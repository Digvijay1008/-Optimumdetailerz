import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowRight } from 'lucide-react';

export function PpfRelated() {
  return (
    <section className="w-full bg-[#0d0d0e] py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col text-center items-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-silver mb-4">
            Related Services
          </span>
          <h2 className="font-display text-[32px] text-soft-white leading-[1.1] tracking-tight">
            Consider Alongside PPF
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          
          <a 
            href="/services#coatings"
            className="group flex flex-col p-8 bg-carbon/20 border border-white/5 hover:border-orange-brand/30 transition-colors"
          >
            <h3 className="text-[14px] font-bold uppercase tracking-[0.1em] text-soft-white mb-3">
              Ceramic Coatings
            </h3>
            <p className="text-[13px] text-silver leading-relaxed mb-8">
              Often applied over PPF or to unprotected panels to add chemical resistance, deep gloss, and extreme hydrophobicity.
            </p>
            <div className="mt-auto flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-muted-silver group-hover:text-orange-brand transition-colors">
              Explore Coatings <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>

          <a 
            href="/services#paint-correction"
            className="group flex flex-col p-8 bg-carbon/20 border border-white/5 hover:border-orange-brand/30 transition-colors"
          >
            <h3 className="text-[14px] font-bold uppercase tracking-[0.1em] text-soft-white mb-3">
              Paint Correction
            </h3>
            <p className="text-[13px] text-silver leading-relaxed mb-8">
              Essential for older vehicles or poorly washed cars. Removes existing swirls and oxidation before sealing the finish under PPF.
            </p>
            <div className="mt-auto flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-muted-silver group-hover:text-orange-brand transition-colors">
              Explore Correction <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>

        </div>

      </Container>
    </section>
  );
}
