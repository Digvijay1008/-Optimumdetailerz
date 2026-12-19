'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { useConsultation } from '@/components/providers/ConsultationProvider';
import Link from 'next/link';

interface DeepDiveProps {
  id: string;
  anchor: string;
  title: string;
  subtitle: string;
  description: string;
  bestFor: string[];
  helpsWith: string[];
  doesntDo: string[];
  image: string;
  align: 'left' | 'right';
  consultationId?: string;
  href?: string;
  linkText?: string;
}

export function ServiceDeepDive({ 
  id, 
  anchor, 
  title, 
  subtitle, 
  description, 
  bestFor, 
  helpsWith, 
  doesntDo, 
  image, 
  align,
  consultationId,
  href,
  linkText
}: DeepDiveProps) {
  const { openConsultation } = useConsultation();

  return (
    <section id={anchor} className="w-full bg-[#090A0B] py-20 md:py-28 border-t border-white/10">
      <Container className="px-6 md:px-8">
        
        <div className={`flex flex-col ${align === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-start gap-12 lg:gap-20`}>
          
          {/* Content Column */}
          <div className="w-full lg:w-1/2 flex flex-col">
            
            {/* Header */}
            <div className="mb-8">
              <span className="text-[12px] font-mono tracking-[0.2em] text-[#D99036] mb-3 block">
                {id}
              </span>
              <h2 className="font-display text-[30px] md:text-[38px] font-medium tracking-tight text-[#F7F7F5] leading-[1.1] mb-3">
                {title}
              </h2>
              <p className="text-[17px] md:text-[20px] font-display text-[#A7A7A7] leading-relaxed">
                {subtitle}
              </p>
            </div>

            <p className="text-[15px] text-[#A7A7A7] font-light leading-relaxed mb-10">
              {description}
            </p>

            {/* Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              
              {/* Best For */}
              <div className="flex flex-col">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-4 border-b border-white/10 pb-3">
                  Best For
                </h4>
                <ul className="flex flex-col gap-3">
                  {bestFor.map((item, idx) => (
                    <li key={idx} className="text-[13px] text-silver font-medium tracking-[0.05em] flex items-start gap-2">
                      <span className="text-orange-brand/50 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Helps With */}
              <div className="flex flex-col">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-4 border-b border-white/10 pb-3">
                  What It Helps With
                </h4>
                <ul className="flex flex-col gap-3">
                  {helpsWith.map((item, idx) => (
                    <li key={idx} className="text-[13px] text-silver font-medium tracking-[0.05em] flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]/70 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Limitations */}
            <div className="flex flex-col bg-carbon/30 p-6 border border-white/5 mb-12">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-silver mb-4 flex items-center gap-2">
                <XCircle className="w-3.5 h-3.5 text-red-500/70" />
                What It Doesn't Do
              </h4>
              <ul className="flex flex-col gap-3">
                {doesntDo.map((item, idx) => (
                  <li key={idx} className="text-[13px] text-muted-silver leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            {href ? (
              <Link 
                href={href}
                className="group inline-flex items-center gap-3 px-7 h-[46px] rounded-full bg-[#D99036] hover:bg-[#BD762D] text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.15em] transition-colors w-fit"
              >
                {linkText || `Explore ${title}`}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <button 
                onClick={() => consultationId && openConsultation(consultationId)}
                className="group inline-flex items-center gap-3 px-7 h-[46px] rounded-full bg-[#D99036] hover:bg-[#BD762D] text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.15em] transition-colors w-fit"
              >
                Discuss {title}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}

          </div>

          {/* Image Column */}
          <div className="w-full lg:w-1/2">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#151719] rounded-[2px] border border-white/10">
              <img 
                src={image} 
                alt={title}
                className="w-full h-full object-cover object-center scale-100 hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
            </div>
          </div>

        </div>

      </Container>
    </section>
  );
}
