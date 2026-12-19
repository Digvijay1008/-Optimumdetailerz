import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowRight } from 'lucide-react';

const REAL_WORK = [
  {
    service: 'Chembur Studio Archive',
    car: 'BMW X5',
    image: '/assets/cars/BMW X5/BMW_X5_1.jpg'
  },
  {
    service: 'Badge-Off Precision',
    car: 'Porsche',
    image: '/assets/cars/Porsche in hand/Porsche_in_hand_1.jpg'
  },
  {
    service: 'Studio Finish',
    car: 'Audi Q8',
    image: '/assets/cars/Audi Q8/Audi_Q8_1.webp'
  }
];

export function RealWorkSection() {
  return (
    <section className="w-full bg-[#090A0B] py-20 md:py-24 border-t border-white/10">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="flex flex-col">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#D99036] mb-3">
              Service In Practice
            </span>
            <h2 className="font-display text-[32px] md:text-[40px] text-[#F7F7F5] leading-[1.1] tracking-tight">
              Real Work.
            </h2>
          </div>
          <a 
            href="/showroom" 
            className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F7F7F5] hover:text-[#D99036] transition-colors duration-300"
          >
            <span>Explore the Showroom</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D99036] group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {REAL_WORK.map((work, idx) => (
            <a 
              key={idx} 
              href="/showroom"
              className="group flex flex-col overflow-hidden relative aspect-[4/5] bg-[#151719] rounded-[2px] cursor-pointer border border-white/10 hover:border-[#D99036]/60 transition-colors duration-300"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-[1.03] transition-transform duration-500 ease-out" 
                style={{ backgroundImage: `url('${work.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/95 via-[#090A0B]/25 to-transparent opacity-90" />
              
              <div className="relative z-10 mt-auto p-6 flex flex-col">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#D99036] mb-1.5">
                  {work.service}
                </span>
                <h3 className="font-display text-[18px] font-medium text-[#F7F7F5] flex items-center justify-between">
                  {work.car}
                  <ArrowRight className="w-4 h-4 text-[#D99036] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                </h3>
              </div>
            </a>
          ))}
        </div>

      </Container>
    </section>
  );
}
