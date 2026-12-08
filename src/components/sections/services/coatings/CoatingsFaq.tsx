'use client';

import React, { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { ChevronDown } from 'lucide-react';

const FAQ_DATA = [
  {
    q: 'Does ceramic coating prevent scratches?',
    a: 'No. While a coating is harder than your factory clear coat and can resist minor micro-marring, it will not stop someone from keying your car, nor will it prevent rock chips or deep scratches. Only PPF provides physical impact protection.'
  },
  {
    q: 'What is the difference between PPF and a coating?',
    a: 'PPF is a physical, thick urethane film that absorbs impacts (like rock chips). A coating is a microscopic liquid polymer that bonds to the paint, providing extreme gloss, hydrophobicity, and chemical resistance.'
  },
  {
    q: 'Should paint correction happen first?',
    a: 'Yes. A coating is completely transparent and acts like a magnifying glass. If you coat over swirl marks or scratches, they will be permanently locked in and become even more visible. Paint correction is a critical prerequisite.'
  },
  {
    q: 'Can an older car be coated?',
    a: 'Absolutely. We perform a multi-stage paint correction first to restore the clear coat. Once the defects are removed and the gloss is restored, the coating is applied to lock in that finish.'
  },
  {
    q: 'How should a coated vehicle be maintained?',
    a: 'A coated vehicle should be washed regularly using a safe two-bucket method and pH-neutral shampoo. Avoid automatic car washes with brushes, as they will inflict swirl marks on the coating.'
  }
];

export function CoatingsFaq() {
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
              Straightforward answers about surface coatings based on physics, not marketing.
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
                    <span className="text-[14px] font-bold uppercase tracking-[0.1em] text-soft-white group-hover:text-gold-brand transition-colors pr-8">
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-silver transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-gold-brand' : ''}`} />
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
