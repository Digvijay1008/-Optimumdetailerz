import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowRight } from 'lucide-react';

export function CoatingsPreparation() {
  return (
    <section className="w-full bg-obsidian py-24 md:py-32 border-t border-white/5">
      <Container className="px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-carbon/30 border border-white/5 p-8 md:p-16">
          
          <div className="flex flex-col max-w-xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-4">
              Paint Correction
            </span>
            <h3 className="text-[28px] md:text-[40px] font-display text-soft-white leading-[1.1] mb-6 tracking-tight">
              A coating doesn't fix<br />
              the paint beneath it.
            </h3>
            <p className="text-[14px] text-muted-silver leading-relaxed mb-8">
              Applying a ceramic coating over swirl marks and oxidation simply locks those defects under a hard layer of glass. This is why multi-stage paint correction is a critical prerequisite to coating application.
            </p>
            <a 
              href="/services#paint-correction"
              className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-soft-white hover:text-orange-brand transition-colors w-fit border-b border-white/10 hover:border-orange-brand pb-2"
            >
              Explore Paint Correction
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="shrink-0 w-full md:w-5/12 aspect-square relative bg-black border border-white/5 overflow-hidden">
            <img 
              src="/assets/cars/Audi Q8/Audi_Q8_1.webp" 
              alt="Polishing and paint correction" 
              className="w-full h-full object-cover object-center opacity-80"
            />
          </div>

        </div>
      </Container>
    </section>
  );
}
