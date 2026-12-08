import React from 'react';
import { Container } from '@/components/ui/Container';

const PROCESS_STEPS = [
  {
    id: '01',
    title: 'Inspect',
    description: 'Measuring clear coat thickness and evaluating paint defects.'
  },
  {
    id: '02',
    title: 'Decontaminate',
    description: 'Chemical iron removal and physical clay bar treatment to remove embedded particles.'
  },
  {
    id: '03',
    title: 'Correct',
    description: 'Machine polishing to permanently remove swirl marks and maximize clarity.'
  },
  {
    id: '04',
    title: 'Prep',
    description: 'Panel wipe to remove all polishing oils, leaving raw, bare clear coat.'
  },
  {
    id: '05',
    title: 'Apply',
    description: 'Methodical cross-hatch application of the coating, panel by panel.'
  },
  {
    id: '06',
    title: 'Cure',
    description: 'Controlled leveling and curing process for a streak-free, intense bond.'
  }
];

export function CoatingsProcess() {
  return (
    <section className="w-full bg-[#0a0a0b] py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col text-center items-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-silver mb-4">
            Workflow
          </span>
          <h2 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] tracking-tight">
            Application Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <div 
              key={idx} 
              className="flex flex-col bg-carbon/20 p-8 border border-white/5 hover:border-white/10 transition-colors"
            >
              <span className="text-[12px] font-mono tracking-[0.2em] text-orange-brand mb-4">
                {step.id}
              </span>
              <h3 className="text-[14px] font-bold uppercase tracking-[0.1em] text-soft-white mb-3">
                {step.title}
              </h3>
              <p className="text-[13px] text-muted-silver leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}
