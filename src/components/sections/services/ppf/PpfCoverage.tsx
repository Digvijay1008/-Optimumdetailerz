import React from 'react';
import { Container } from '@/components/ui/Container';

export function PpfCoverage() {
  return (
    <section className="w-full bg-[#0a0a0b] py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col text-center items-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-4">
            Coverage
          </span>
          <h2 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] mb-4 tracking-tight">
            What can be protected?
          </h2>
          <p className="text-[15px] text-silver max-w-lg">
            PPF application is tailored to how you use the vehicle. We protect the areas that matter most to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          
          <div className="flex flex-col bg-carbon/20 border border-white/5 p-8 md:p-10 hover:border-orange-brand/30 transition-colors">
            <h3 className="text-[16px] font-bold uppercase tracking-[0.1em] text-soft-white mb-4">
              High-Impact / Front
            </h3>
            <p className="text-[14px] text-silver leading-relaxed mb-8">
              Essential protection for the areas most vulnerable to road debris, rock chips, and bug splatter during highway driving.
            </p>
            <ul className="flex flex-col gap-3 mt-auto">
              <li className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted-silver border-b border-white/5 pb-2">Front Bumper</li>
              <li className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted-silver border-b border-white/5 pb-2">Hood & Fenders</li>
              <li className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted-silver border-b border-white/5 pb-2">Mirrors</li>
            </ul>
          </div>

          <div className="flex flex-col bg-carbon/20 border border-white/5 p-8 md:p-10 hover:border-orange-brand/30 transition-colors">
            <h3 className="text-[16px] font-bold uppercase tracking-[0.1em] text-soft-white mb-4">
              Full Body
            </h3>
            <p className="text-[14px] text-silver leading-relaxed mb-8">
              Comprehensive coverage for complete peace of mind, protecting every painted surface from physical impact and environmental damage.
            </p>
            <ul className="flex flex-col gap-3 mt-auto">
              <li className="text-[12px] font-bold uppercase tracking-[0.1em] text-orange-brand border-b border-white/5 pb-2">All Painted Panels</li>
              <li className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted-silver border-b border-white/5 pb-2">Maximum Value Retention</li>
              <li className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted-silver border-b border-white/5 pb-2">Wrapped Panel Edges</li>
            </ul>
          </div>

        </div>

        {/* Semantic AEO Coverage Matrix */}
        <div className="max-w-4xl mx-auto mt-12 overflow-x-auto border border-white/10 bg-carbon/30">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">
              Comparison of High-Impact Front PPF vs Full Body PPF in Mumbai
            </caption>
            <thead>
              <tr className="border-b border-white/10 bg-elevated/60">
                <th scope="col" className="py-4 px-5 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-silver">
                  Coverage Aspect
                </th>
                <th scope="col" className="py-4 px-5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-brand">
                  High-Impact / Front PPF
                </th>
                <th scope="col" className="py-4 px-5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-brand">
                  Full Body PPF
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-[14px]">
              <tr>
                <th scope="row" className="py-4 px-5 font-medium text-soft-white whitespace-nowrap">
                  Protected Panels
                </th>
                <td className="py-4 px-5 text-silver font-light">Front bumper, bonnet, front fenders &amp; ORVMs</td>
                <td className="py-4 px-5 text-silver font-light">Every exterior painted panel, doors, roof &amp; rear bumper</td>
              </tr>
              <tr>
                <th scope="row" className="py-4 px-5 font-medium text-soft-white whitespace-nowrap">
                  Best Suited For
                </th>
                <td className="py-4 px-5 text-silver font-light">Expressway commuters guarding against stone chips</td>
                <td className="py-4 px-5 text-silver font-light">New cars, tight Mumbai parking &amp; tight traffic scrapes</td>
              </tr>
              <tr>
                <th scope="row" className="py-4 px-5 font-medium text-soft-white whitespace-nowrap">
                  Finish Uniformity
                </th>
                <td className="py-4 px-5 text-silver font-light">High-gloss TPU blended with adjacent bare clearcoat</td>
                <td className="py-4 px-5 text-silver font-light">Uniform gloss or full-body matte transformation</td>
              </tr>
            </tbody>
          </table>
        </div>

      </Container>
    </section>
  );
}
