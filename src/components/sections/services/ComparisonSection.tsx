import React from 'react';
import { Container } from '@/components/ui/Container';
import { Check, Minus } from 'lucide-react';

const COMPARISON_DATA = [
  {
    feature: 'Primary Purpose',
    ppf: 'Physical Protection',
    coating: 'Gloss & Maintenance',
    correction: 'Defect Removal'
  },
  {
    feature: 'Physical Impact Protection',
    ppf: <Check className="w-5 h-5 text-[#25D366] mx-auto" />,
    coating: <Minus className="w-5 h-5 text-white/20 mx-auto" />,
    correction: <Minus className="w-5 h-5 text-white/20 mx-auto" />
  },
  {
    feature: 'Chemical & UV Resistance',
    ppf: <Check className="w-5 h-5 text-[#25D366] mx-auto" />,
    coating: <Check className="w-5 h-5 text-[#25D366] mx-auto" />,
    correction: <Minus className="w-5 h-5 text-white/20 mx-auto" />
  },
  {
    feature: 'Paint Defect Correction',
    ppf: <Minus className="w-5 h-5 text-white/20 mx-auto" />,
    coating: <Minus className="w-5 h-5 text-white/20 mx-auto" />,
    correction: <Check className="w-5 h-5 text-[#25D366] mx-auto" />
  },
  {
    feature: 'Gloss / Surface Behavior',
    ppf: 'Maintains / Enhances',
    coating: 'Extreme Amplification',
    correction: 'Restores Original Clarity'
  },
  {
    feature: 'Ideal Use Case',
    ppf: 'Highway driving, track use, high-value paint preservation.',
    coating: 'Easier washing, deep gloss, environmental protection.',
    correction: 'Removing swirls, scratches, and oxidation before protection.'
  }
];

export function ComparisonSection() {
  return (
    <section className="w-full bg-[#0a0a0b] py-24 md:py-32 border-t border-white/5 overflow-hidden">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-gold-brand" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-brand">
              Compare
            </span>
            <div className="w-8 h-[1px] bg-gold-brand" />
          </div>
          <h2 className="font-display text-[36px] md:text-[48px] text-soft-white leading-[1.1] mb-6 tracking-tight">
            PPF vs. Coating vs. Correction
          </h2>
        </div>

        <div className="w-full max-w-5xl mx-auto overflow-x-auto pb-6">
          <div className="min-w-[768px]">
            {/* Headers */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="p-4"></div>
              <div className="bg-carbon/50 border border-white/10 p-6 text-center">
                <span className="text-[14px] font-bold uppercase tracking-[0.15em] text-soft-white">
                  Paint Protection Film
                </span>
              </div>
              <div className="bg-carbon/50 border border-white/10 p-6 text-center">
                <span className="text-[14px] font-bold uppercase tracking-[0.15em] text-soft-white">
                  Ceramic Coating
                </span>
              </div>
              <div className="bg-carbon/50 border border-white/10 p-6 text-center">
                <span className="text-[14px] font-bold uppercase tracking-[0.15em] text-soft-white">
                  Paint Correction
                </span>
              </div>
            </div>

            {/* Rows */}
            <div className="flex flex-col gap-2">
              {COMPARISON_DATA.map((row, idx) => (
                <div key={idx} className="grid grid-cols-4 gap-4 bg-white/[0.02] hover:bg-white/[0.04] transition-colors border border-white/5 items-center">
                  <div className="p-6 text-left border-r border-white/5">
                    <span className="text-[12px] font-bold uppercase tracking-[0.15em] text-silver">
                      {row.feature}
                    </span>
                  </div>
                  <div className="p-6 text-center text-[13px] text-muted-silver border-r border-white/5">
                    {row.ppf}
                  </div>
                  <div className="p-6 text-center text-[13px] text-muted-silver border-r border-white/5">
                    {row.coating}
                  </div>
                  <div className="p-6 text-center text-[13px] text-muted-silver">
                    {row.correction}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </Container>
    </section>
  );
}
