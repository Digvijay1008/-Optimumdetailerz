import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ArrowRight } from 'lucide-react';

const COMPARISON_ROWS = [
  {
    factor: 'Protection Mechanism',
    ceramic: 'Liquid SiO₂ chemical bond with clearcoat',
    ppf: 'Physical 195–215 micron thermoplastic urethane (TPU) film',
  },
  {
    factor: 'Stone Chips & Traffic Scrapes',
    ceramic: 'Does not absorb physical impact or stop rock chips',
    ppf: 'Absorbs gravel impact, door dings & light traffic brushes',
  },
  {
    factor: 'Self-Healing Topcoat',
    ceramic: 'No — swirl marks remain until polished',
    ppf: 'Yes — minor surface swirls heal under ambient heat or sunlight',
  },
  {
    factor: 'Mumbai Monsoon & Salt Air',
    ceramic: 'Strong hydrophobic shedding; resists water spots & acid rain',
    ppf: 'Physical barrier against coastal humidity, tar & grime',
  },
  {
    factor: 'Visual Finish',
    ceramic: 'Deep wet gloss and optical depth',
    ppf: 'Virtually invisible gloss or factory-matched matte finish',
  },
];

export function CoatingsVsPpf() {
  return (
    <section className="w-full bg-[#0a0a0b] py-24 md:py-32 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col text-center items-center mb-16">
          <h2 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] tracking-tight">
            Coating or PPF?
          </h2>
          <p className="text-[15px] text-silver font-light mt-4 max-w-xl">
            They solve different problems. Ceramic coating protects chemically; Paint Protection Film protects physically.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-14">
          
          <div className="flex flex-col bg-carbon/20 p-8 md:p-12 border border-white/5">
            <h3 className="text-[16px] font-bold uppercase tracking-[0.15em] text-soft-white mb-6">
              Ceramic / Graphene
            </h3>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-4">
              Best when the priority is:
            </span>
            <ul className="flex flex-col gap-3 mb-10">
              <li className="text-[14px] text-silver">Extreme gloss and depth</li>
              <li className="text-[14px] text-silver">Easier maintenance washing</li>
              <li className="text-[14px] text-silver">Chemical and UV resistance</li>
              <li className="text-[14px] text-silver">Budget-friendly whole-car protection</li>
            </ul>
            <div className="mt-auto h-[1px] w-12 bg-white/10" />
          </div>

          <div className="flex flex-col bg-carbon/20 p-8 md:p-12 border border-white/5">
            <h3 className="text-[16px] font-bold uppercase tracking-[0.15em] text-soft-white mb-6">
              Paint Protection Film
            </h3>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-4">
              Best when the priority is:
            </span>
            <ul className="flex flex-col gap-3 mb-10">
              <li className="text-[14px] text-silver">Physical impact protection</li>
              <li className="text-[14px] text-silver">Highway driving / track use</li>
              <li className="text-[14px] text-silver">Stopping rock chips</li>
              <li className="text-[14px] text-silver">Maximum factory paint preservation</li>
            </ul>
            <Link 
              href="/services/ppf"
              className="mt-auto group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-soft-white hover:text-orange-brand transition-colors w-fit border-b border-white/10 hover:border-orange-brand pb-2"
            >
              Explore PPF in Mumbai
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>

        {/* Semantic AEO Comparison Matrix */}
        <div className="max-w-4xl mx-auto overflow-x-auto border border-white/10 bg-carbon/30">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">
              Ceramic Coating vs Paint Protection Film (PPF) comparison for Mumbai driving conditions
            </caption>
            <thead>
              <tr className="border-b border-white/10 bg-elevated/60">
                <th scope="col" className="py-4 px-5 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-silver">
                  Factor
                </th>
                <th scope="col" className="py-4 px-5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-brand">
                  Ceramic Coating
                </th>
                <th scope="col" className="py-4 px-5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-brand">
                  Paint Protection Film (PPF)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-[14px]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.factor} className="hover:bg-white/[0.02] transition-colors">
                  <th scope="row" className="py-4 px-5 font-medium text-soft-white whitespace-nowrap">
                    {row.factor}
                  </th>
                  <td className="py-4 px-5 text-silver font-light">{row.ceramic}</td>
                  <td className="py-4 px-5 text-silver font-light">{row.ppf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </Container>
    </section>
  );
}
