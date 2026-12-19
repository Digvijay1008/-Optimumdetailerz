'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Navbar } from '@/components/layout/Navbar';
import { ProjectCard } from '@/components/showroom/ProjectCard';
import { ProjectViewer } from '@/components/showroom/ProjectViewer';
import { useConsultation } from '@/components/providers/ConsultationProvider';
import {
  allProjects,
  featuredProjects,
  BRANDS,
  BrandFilter,
  ShowroomProject,
  ServiceTag,
} from '@/data/showroom';
import { siteConfig } from '@/data/site';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

const SERVICE_FILTERS = [
  { key: 'all', label: 'All Work' },
  { key: 'ppf', label: 'PPF' },
  { key: 'ceramic', label: 'Ceramic / Coating' },
  { key: 'detailing', label: 'Detailing' },
  { key: 'suncontrol', label: 'Suncontrol Film' },
] as const;

type ServiceFilter = 'all' | ServiceTag;

export default function ShowroomPage() {
  const { openConsultation } = useConsultation();
  const [selectedProject, setSelectedProject] = useState<ShowroomProject | null>(null);
  const [activeBrand, setActiveBrand] = useState<BrandFilter>('All');
  const [activeService, setActiveService] = useState<ServiceFilter>('all');

  // Non-featured projects for the unfiltered archive; include featured projects when a filter is active
  const archiveProjects = useMemo(
    () => allProjects.filter((p) => !p.featured),
    []
  );

  const filteredArchive = useMemo(() => {
    const isUnfiltered = activeBrand === 'All' && activeService === 'all';
    const source = isUnfiltered ? archiveProjects : allProjects;
    return source.filter((project) => {
      const brandMatch =
        activeBrand === 'All' || project.brand === activeBrand;
      const serviceMatch =
        activeService === 'all' ||
        project.services.includes(activeService as ServiceTag);
      return brandMatch && serviceMatch;
    });
  }, [archiveProjects, activeBrand, activeService]);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.phoneRaw}?text=Hi%2C%20I%20saw%20your%20Showroom%20and%20wanted%20to%20enquire%20about%20detailing%20for%20my%20car.`;
  const callUrl = `tel:${siteConfig.contact.phoneRaw}`;

  return (
    <>
      <Navbar />

      <main className="bg-[#090A0B] min-h-screen">

        {/* ═══════════════════════════════════════
            HERO — Editorial, not cinematic
        ═══════════════════════════════════════ */}
        <section className="relative w-full min-h-[70vh] flex flex-col justify-end overflow-hidden pt-[var(--nav-offset)]">

          {/* Hero background image */}
          <div className="absolute inset-0">
            <Image
              src="/assets/cars/porsche%20audi%20ferrari/porsche_audi_ferrari_19.jpg"
              alt="Mercedes-Maybach S-Class at Optimum Detailerz Chembur Studio"
              fill
              sizes="100vw"
              quality={80}
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/60 to-[#090A0B]/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B]/70 via-transparent to-transparent" />
          </div>

          {/* Hero content */}
          <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16 pb-14 md:pb-20 pt-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-[#D99036]" />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036]">
                The Showroom
              </span>
            </div>

            <h1 className="font-display font-medium text-[#F7F7F5] text-hero-editorial tracking-tight max-w-3xl mb-5">
              Real cars.<br />
              <span className="text-[#F0EEE8]/65">Chembur studio work.</span>
            </h1>

            <p className="text-[15px] md:text-[17px] text-[#A7A7A7] font-light leading-[1.7] max-w-[500px]">
              A collection of vehicles that have passed through Optimum Detailerz in Chembur, Mumbai.
            </p>

            <div className="mt-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A7A7A7]">
              <span>{allProjects.length} Projects</span>
              <span className="w-1 h-1 rounded-full bg-white/25" />
              <span>{BRANDS.length - 1} Brands</span>
              <span className="w-1 h-1 rounded-full bg-white/25" />
              <span>Mumbai</span>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            FEATURED WORK
        ═══════════════════════════════════════ */}
        <section className="bg-[#090A0B] pt-16 pb-20">
          <Container>
            <div className="flex items-center gap-4 mb-10 md:mb-12">
              <div className="w-8 h-[1px] bg-[#D99036]" />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036]">
                Featured Work
              </span>
            </div>

            {/* Featured grid: 1 wide left + 2 stacked right, then a 3-column row below */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">

              {/* Big feature — Range Rover Autobiography */}
              {featuredProjects[0] && (
                <div className="lg:col-span-2 lg:row-span-2">
                  <ProjectCard
                    project={featuredProjects[0]}
                    onClick={() => setSelectedProject(featuredProjects[0])}
                    size="tall"
                  />
                </div>
              )}

              {/* Right stack */}
              {featuredProjects[1] && (
                <div>
                  <ProjectCard
                    project={featuredProjects[1]}
                    onClick={() => setSelectedProject(featuredProjects[1])}
                  />
                </div>
              )}
              {featuredProjects[2] && (
                <div>
                  <ProjectCard
                    project={featuredProjects[2]}
                    onClick={() => setSelectedProject(featuredProjects[2])}
                  />
                </div>
              )}

              {/* Bottom row: remaining featured */}
              {featuredProjects.slice(3).map((project) => (
                <div key={project.id}>
                  <ProjectCard
                    project={project}
                    onClick={() => setSelectedProject(project)}
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ═══════════════════════════════════════
            DIVIDER
        ═══════════════════════════════════════ */}
        <Container>
          <div className="h-[1px] bg-white/5" />
        </Container>

        {/* ═══════════════════════════════════════
            ALL VEHICLES — Filters + Grid
        ═══════════════════════════════════════ */}
        <section className="pt-16 pb-20">
          <Container>
            {/* Section label */}
            <div className="flex items-center gap-4 mb-10 md:mb-12">
              <div className="w-8 h-[1px] bg-[#D99036]" />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036]">
                All Vehicles
              </span>
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 mb-10 md:mb-12">

              {/* Brand filters */}
              <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                {BRANDS.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setActiveBrand(brand)}
                    className={`px-4 h-11 flex-shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] rounded-[3px] border transition-all duration-200 ${
                      activeBrand === brand
                        ? 'bg-[#D99036] border-[#D99036] text-[#090A0B]'
                        : 'border-white/10 text-[#A7A7A7] hover:border-white/30 hover:text-[#F7F7F5]'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>

              {/* Service filters */}
              <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                {SERVICE_FILTERS.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setActiveService(f.key as ServiceFilter)}
                    className={`px-4 h-11 flex-shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] rounded-[3px] border transition-all duration-200 ${
                      activeService === f.key
                        ? 'bg-[#151719] border-[#D99036]/50 text-[#F7F7F5]'
                        : 'border-white/10 text-[#A7A7A7]/80 hover:border-white/25 hover:text-[#F7F7F5]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Result count */}
            <p className="text-[11px] text-[#A7A7A7] font-medium uppercase tracking-[0.15em] mb-8">
              {filteredArchive.length} {filteredArchive.length === 1 ? 'vehicle' : 'vehicles'}
            </p>

            {/* Grid */}
            {filteredArchive.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
                {filteredArchive.map((project, i) => (
                  <div
                    key={project.id}
                    className={
                      i % 7 === 6 ? 'sm:col-span-2' : ''
                    }
                  >
                    <ProjectCard
                      project={project}
                      onClick={() => setSelectedProject(project)}
                      size={i % 7 === 6 ? 'wide' : 'default'}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p className="text-[13px] text-[#A7A7A7] font-medium uppercase tracking-[0.15em] mb-2">
                  No vehicles match this filter
                </p>
                <button
                  onClick={() => { setActiveBrand('All'); setActiveService('all'); }}
                  className="text-[12px] text-[#D99036] hover:text-[#BD762D] font-bold uppercase tracking-[0.15em] transition-colors mt-2 min-h-[44px] px-4"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </Container>
        </section>

        {/* ═══════════════════════════════════════
            BOTTOM CTA
        ═══════════════════════════════════════ */}
        <section className="w-full border-t border-white/10 bg-[#151719]">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16 py-20 md:py-28 flex flex-col items-center text-center">

            <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D99036] mb-6">
              Chembur · Mumbai
            </p>

            <h2 className="font-display font-normal text-[#F7F7F5] leading-[1.05] mb-6 text-[clamp(36px,4vw,64px)] tracking-tight">
              Your car could be next.
            </h2>

            <p className="text-[15px] md:text-[17px] text-[#A7A7A7] font-light leading-[1.7] max-w-[440px] mb-12">
              Tell us about your car. We'll help you understand what it actually needs.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={() => openConsultation()}
                className="group inline-flex items-center justify-center gap-2 px-8 h-[52px] bg-[#D99036] hover:bg-[#BD762D] text-[#090A0B] text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 rounded-full"
              >
                Book a Consultation
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 h-[52px] border border-white/15 hover:border-white/35 text-[#A7A7A7] hover:text-[#F7F7F5] text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 rounded-full"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                WhatsApp Us
              </a>

              <a
                href={callUrl}
                className="inline-flex items-center justify-center gap-2.5 px-7 h-[52px] border border-white/15 hover:border-white/35 text-[#A7A7A7] hover:text-[#F7F7F5] text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 rounded-full"
              >
                <Phone className="w-4 h-4" />
                Call Us
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* Project Viewer Modal */}
      {selectedProject && (
        <ProjectViewer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
