import React from 'react';
import { Container } from '@/components/ui/Container';

export function CoatingsLimitations() {
  return (
    <section className="w-full bg-[#0a0a0b] py-24 md:py-32 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col bg-carbon/30 border border-white/5 p-8 md:p-16 text-center max-w-4xl mx-auto">
          
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-6">
            Realistic Expectations
          </span>
          <h2 className="font-display text-[36px] md:text-[48px] text-soft-white leading-[1.1] mb-12 tracking-tight">
            Protection has limits.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-left">
            
            <div className="flex flex-col border-t border-white/10 pt-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white mb-3">
                It is not scratch-proof
              </h4>
              <p className="text-[13px] text-silver leading-relaxed">
                A coating is harder than factory clear coat, but it will still scratch if washed improperly. It does not replace physical Paint Protection Film (PPF).
              </p>
            </div>

            <div className="flex flex-col border-t border-white/10 pt-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white mb-3">
                No stone-chip protection
              </h4>
              <p className="text-[13px] text-silver leading-relaxed">
                Because it is a liquid that cures into a microscopic layer, it cannot physically absorb the impact of a rock hitting the bumper at highway speeds.
              </p>
            </div>

            <div className="flex flex-col border-t border-white/10 pt-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white mb-3">
                Maintenance is required
              </h4>
              <p className="text-[13px] text-silver leading-relaxed">
                Coatings make washing significantly easier, but they do not eliminate the need to wash the vehicle. Neglect will clog the coating and reduce hydrophobicity.
              </p>
            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
