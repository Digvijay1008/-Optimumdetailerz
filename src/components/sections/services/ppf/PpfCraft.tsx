import React from 'react';
import { Container } from '@/components/ui/Container';

export function PpfCraft() {
  return (
    <section className="w-full bg-[#0d0d0e] py-16 md:py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        <div className="flex flex-col lg:flex-row items-stretch gap-6 md:gap-8 h-[600px] md:h-[500px]">
          
          <div className="w-full lg:w-1/3 flex flex-col justify-center bg-carbon/30 border border-white/5 p-8 md:p-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-silver mb-4">
              The Craft
            </span>
            <h3 className="font-display text-[28px] text-soft-white leading-[1.2] mb-6">
              It's in the edges.
            </h3>
            <p className="text-[14px] text-muted-silver leading-relaxed">
              Anyone can stick film on a panel. The true mark of a premium installation lies in wrapped edges, precise alignment, and an obsession with the details that make the film virtually invisible.
            </p>
          </div>

          <div className="w-full lg:w-2/3 relative overflow-hidden bg-carbon/20 border border-white/5">
            <div className="absolute inset-0 bg-[url('/assets/cars/Porsche%20in%20hand/Porsche_in_hand_1.jpg')] bg-cover bg-center" />
          </div>

        </div>
      </Container>
    </section>
  );
}
