import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowRight } from 'lucide-react';

const REAL_WORK = [
  {
    car: 'Range Rover Autobiography',
    service: 'Ceramic Coating',
    image: '/assets/cars/Range Rover Autobiography/Range_Rover_Autobiography_4.jpg'
  },
  {
    car: 'Audi RS5',
    service: 'Ceramic Coating',
    image: '/assets/cars/Audi Q8/Audi_Q8_1.webp'
  },
  {
    car: 'Mercedes GLC',
    service: 'Paint Correction + Coating',
    image: '/assets/cars/Mercedes Benz E220d/Mercedes_Benz_E220d_1.jpg'
  }
];

export function CoatingsGallery() {
  return (
    <section className="w-full bg-[#0d0d0e] py-24 border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-4">
              Real Work
            </span>
            <h2 className="font-display text-[32px] md:text-[40px] text-soft-white leading-[1.1] tracking-tight">
              Verified Coatings.
            </h2>
          </div>
          <a 
            href="/showroom" 
            className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.1em] text-soft-white hover:text-silver transition-colors duration-300"
          >
            <span>View All Work</span>
            <ArrowRight className="w-3.5 h-3.5 text-orange-brand group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {REAL_WORK.map((work, idx) => (
            <a 
              key={idx} 
              href="/showroom"
              className="group flex flex-col overflow-hidden relative aspect-[4/5] bg-carbon/20 rounded-sm cursor-pointer border border-white/5 hover:border-gold-brand/30 transition-colors duration-500"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-[1.03] transition-transform duration-700 ease-out" 
                style={{ backgroundImage: `url('${work.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              
              <div className="relative z-10 mt-auto p-6 flex flex-col translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-2">
                  {work.service}
                </span>
                <h3 className="text-[16px] font-bold uppercase tracking-[0.1em] text-white flex items-center justify-between">
                  {work.car}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500" />
                </h3>
              </div>
            </a>
          ))}
        </div>

      </Container>
    </section>
  );
}
