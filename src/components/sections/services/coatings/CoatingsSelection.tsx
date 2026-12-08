import React from 'react';
import { Container } from '@/components/ui/Container';

export function CoatingsSelection() {
  return (
    <section className="w-full bg-[#0d0d0e] py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          
          <div className="md:w-1/3">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-silver mb-4 block">
              Ceramic vs Graphene
            </span>
            <h2 className="font-display text-[32px] text-soft-white leading-[1.1] mb-6">
              Choosing the right coating.
            </h2>
            <p className="text-[14px] text-muted-silver leading-relaxed mb-6">
              The industry is full of marketing buzzwords. We focus on the practical differences to ensure you get the protection that matches how you use your vehicle.
            </p>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="flex flex-col bg-carbon/20 border border-white/5 p-8">
              <h3 className="text-[14px] font-bold uppercase tracking-[0.15em] text-soft-white mb-4 border-b border-white/10 pb-4">
                Ceramic Coatings
              </h3>
              <p className="text-[13px] text-silver leading-relaxed">
                The proven standard for extreme gloss, high chemical resistance, and excellent hydrophobicity. Ideal for daily drivers looking for long-term protection and incredibly easy maintenance washing.
              </p>
            </div>

            <div className="flex flex-col bg-carbon/20 border border-white/5 p-8">
              <h3 className="text-[14px] font-bold uppercase tracking-[0.15em] text-soft-white mb-4 border-b border-white/10 pb-4">
                Graphene Coatings
              </h3>
              <p className="text-[13px] text-silver leading-relaxed">
                Advanced formulations incorporating graphene-oxide networks. These typically offer a higher slickness, reduced water-spotting tendencies, and increased surface heat dissipation compared to traditional ceramics.
              </p>
            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
