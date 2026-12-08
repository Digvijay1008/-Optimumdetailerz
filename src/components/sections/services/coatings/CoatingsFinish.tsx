import React from 'react';
import { Container } from '@/components/ui/Container';

export function CoatingsFinish() {
  return (
    <section id="finish" className="w-full bg-obsidian py-24 md:py-32 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          <div className="w-full lg:w-1/2 flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-silver mb-6">
              The Reality of Gloss
            </span>
            <h2 className="font-display text-[36px] md:text-[48px] text-soft-white leading-[1.1] mb-8 tracking-tight">
              It starts with the surface.
            </h2>
            <div className="flex flex-col gap-6 text-[15px] text-muted-silver leading-relaxed">
              <p>
                There is a common misconception that pouring a liquid coating over a car will magically make it shine. That isn't how physics works.
              </p>
              <p>
                True depth, intense reflections, and mirror-like gloss come from the condition of the clear coat itself. A coating simply acts as a magnifying glass—amplifying exactly what is underneath it.
              </p>
              <p>
                This is why our application process is heavily focused on intense decontamination and microscopic surface preparation before the coating is ever opened.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="relative aspect-[4/5] md:aspect-square w-full overflow-hidden bg-carbon/20 border border-white/5">
              <img 
                src="/assets/cars/Audi Q8/Audi_Q8_1.webp" 
                alt="Mirror like reflection on Audi RS5"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

        </div>

      </Container>
    </section>
  );
}
