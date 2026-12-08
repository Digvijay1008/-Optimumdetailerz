'use client';

import React, { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { ChevronDown } from 'lucide-react';

const FAQ_DATA = [
  {
    q: 'Is the film visible on the car?',
    a: 'When installed correctly, modern high-grade PPF like BASF RODIM is virtually invisible. You may feel a slight edge where panels end if they cannot be wrapped, but optically, it maintains the true color and depth of your paint.'
  },
  {
    q: 'Does PPF prevent every scratch and dent?',
    a: 'No. PPF is a highly effective sacrificial layer against rock chips, swirl marks, and minor abrasions. However, a severe impact that dents the metal or plastic underneath will still cause damage, though the film may save the paint from tearing.'
  },
  {
    q: 'Should I get paint correction before PPF?',
    a: 'Yes, if your paint has existing swirl marks or oxidation. PPF is transparent, so any defects underneath will be sealed in and visible. We evaluate the paint first and recommend correction only if necessary.'
  },
  {
    q: 'Can PPF be installed on an older car?',
    a: 'Absolutely. However, existing deep chips or paint damage cannot be fixed by PPF. The surface must be properly decontaminated and corrected to ensure the best possible result before installation.'
  },
  {
    q: 'PPF or Ceramic Coating?',
    a: 'They serve different purposes. PPF provides physical protection against rock chips and scratches. Ceramic Coatings provide chemical resistance, extreme gloss, and easier washing. For maximum protection, many owners apply PPF to high-impact areas and ceramic coat the rest of the car.'
  }
];

export function PpfFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#0a0a0b] py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col md:flex-row items-start gap-12 lg:gap-24">
          
          <div className="w-full md:w-1/3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-silver mb-4 block">
              Knowledge Base
            </span>
            <h2 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] mb-6 tracking-tight">
              Common Questions.
            </h2>
            <p className="text-[14px] text-muted-silver leading-relaxed">
              Straightforward answers about Paint Protection Film based on physics, not marketing.
            </p>
          </div>

          <div className="w-full md:w-2/3 flex flex-col">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="border-b border-white/10">
                  <button 
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between py-6 text-left group"
                  >
                    <span className="text-[14px] font-bold uppercase tracking-[0.1em] text-soft-white group-hover:text-orange-brand transition-colors pr-8">
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-silver transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-orange-brand' : ''}`} />
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[300px] opacity-100 pb-8' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-[14px] text-muted-silver leading-relaxed pr-8 md:pr-12">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </Container>
    </section>
  );
}
