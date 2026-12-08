import React from 'react';
import { Container } from '@/components/ui/Container';

const PROCESS_STEPS = [
  {
    id: '01',
    title: 'Inspect & Wash',
    description: 'Thorough evaluation of the paintwork followed by a meticulous decontamination wash.'
  },
  {
    id: '02',
    title: 'Paint Correction',
    description: 'If required, we machine polish the clear coat to remove swirls before sealing them under the film.'
  },
  {
    id: '03',
    title: 'Preparation',
    description: 'Edges are thoroughly cleaned and the surface is prepped to ensure maximum adhesive bond.'
  },
  {
    id: '04',
    title: 'Installation',
    description: 'The PPF is meticulously laid down, utilizing slip solutions to precisely align and squeegee out moisture.'
  },
  {
    id: '05',
    title: 'Finish & Inspect',
    description: 'Edges are wrapped where possible, and the vehicle undergoes a final curing and quality control inspection.'
  }
];

export function PpfProcess() {
  return (
    <section className="w-full bg-[#0d0d0e] py-24 md:py-32 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-silver mb-4">
              Our Workflow
            </span>
            <h2 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] tracking-tight">
              Installation Process
            </h2>
          </div>
          <div className="md:w-[400px]">
            <p className="text-[14px] text-muted-silver leading-relaxed">
              Proper installation is just as important as the film itself. Our process ensures maximum adhesion, minimal visible edges, and a flawless finish.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {PROCESS_STEPS.map((step, idx) => (
            <div 
              key={idx} 
              className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 bg-carbon/20 border border-white/5 p-6 hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-[14px] font-mono tracking-[0.2em] text-orange-brand md:w-[60px]">
                {step.id}
              </span>
              <h3 className="text-[14px] font-bold uppercase tracking-[0.1em] text-soft-white md:w-[200px]">
                {step.title}
              </h3>
              <p className="text-[14px] text-silver leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}
