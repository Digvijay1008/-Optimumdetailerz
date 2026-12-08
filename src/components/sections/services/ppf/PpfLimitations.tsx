import React from 'react';
import { Container } from '@/components/ui/Container';
import { AlertCircle } from 'lucide-react';

export function PpfLimitations() {
  return (
    <section className="w-full bg-[#0a0a0b] py-24 md:py-32 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 bg-carbon/30 border border-white/5 p-8 md:p-16">
          
          <div className="w-full lg:w-1/2 flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-6 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Realistic Expectations
            </span>
            <h2 className="font-display text-[36px] md:text-[48px] text-soft-white leading-[1.1] mb-6 tracking-tight">
              PPF is protection.<br />
              <span className="text-silver">Not magic.</span>
            </h2>
            <p className="text-[15px] text-muted-silver leading-relaxed">
              We believe in being honest about what our services can achieve. PPF is the best protection available for automotive paint, but it has limits.
            </p>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            
            <div className="flex flex-col border-l border-white/10 pl-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white mb-2">
                It is not dent-proof
              </h4>
              <p className="text-[13px] text-silver leading-relaxed">
                While it protects against rock chips and scratches, it will not stop the metal or plastic underneath from denting during a hard impact.
              </p>
            </div>

            <div className="flex flex-col border-l border-white/10 pl-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white mb-2">
                It doesn't wash itself
              </h4>
              <p className="text-[13px] text-silver leading-relaxed">
                PPF makes washing safer and easier, but you still need to maintain the vehicle properly. Dirt and contamination will still accumulate.
              </p>
            </div>

            <div className="flex flex-col border-l border-white/10 pl-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white mb-2">
                It can be damaged
              </h4>
              <p className="text-[13px] text-silver leading-relaxed">
                PPF is a sacrificial layer. In the event of a severe scrape, the film itself may tear to save the paint underneath. It can then be replaced.
              </p>
            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
