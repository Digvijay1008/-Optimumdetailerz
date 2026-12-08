import React from 'react';
import { Container } from '@/components/ui/Container';

export function CoatingsMaintenance() {
  return (
    <section className="w-full bg-[#0d0d0e] py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24 bg-carbon/30 border border-white/5 p-8 md:p-16">
          
          <div className="w-full md:w-1/3 flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-silver mb-4 block">
              Aftercare
            </span>
            <h2 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] mb-6 tracking-tight">
              What happens after coating?
            </h2>
            <p className="text-[14px] text-muted-silver leading-relaxed">
              A coating makes your car incredibly easy to clean, but it is not a force field. Proper washing techniques are required to prevent clogging the hydrophobic layer.
            </p>
          </div>

          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            
            <div className="flex flex-col border-t border-white/10 pt-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white mb-3">
                Two-Bucket Wash
              </h4>
              <p className="text-[13px] text-silver leading-relaxed">
                Always use a two-bucket wash method with grit guards and a pH-neutral automotive shampoo. Avoid automated brush car washes entirely.
              </p>
            </div>

            <div className="flex flex-col border-t border-white/10 pt-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white mb-3">
                No Harsh Chemicals
              </h4>
              <p className="text-[13px] text-silver leading-relaxed">
                Do not use dish soap, aggressive degreasers, or acidic wheel cleaners on the coated paint, as they can degrade the coating's hydrophobic properties.
              </p>
            </div>

            <div className="flex flex-col border-t border-white/10 pt-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-soft-white mb-3">
                Safe Drying
              </h4>
              <p className="text-[13px] text-silver leading-relaxed">
                Use forced air or high-quality plush microfiber drying towels. Never wipe dry with a dirty chamois or rough cloth.
              </p>
            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
