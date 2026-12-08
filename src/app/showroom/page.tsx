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
import { MessageCircle, Phone } from 'lucide-react';

const SERVICE_FILTERS = [
  { key: 'all', label: 'All Work' },
  { key: 'ppf', label: 'PPF' },
  { key: 'ceramic', label: 'Ceramic / Coating' },
  { key: 'detailing', label: 'Detailing' },
] as const;

type ServiceFilter = 'all' | ServiceTag;

export default function ShowroomPage() {
  const { openConsultation } = useConsultation();
  const [selectedProject, setSelectedProject] = useState<ShowroomProject | null>(null);
  const [activeBrand, setActiveBrand] = useState<BrandFilter>('All');
  const [activeService, setActiveService] = useState<ServiceFilter>('all');

  // Non-featured projects for the main grid
  const archiveProjects = allProjects.filter((p) => !p.featured);

  const filteredArchive = useMemo(() => {
    return archiveProjects.filter((project) => {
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

      <main className="bg-obsidian min-h-screen">

        {/* ═══════════════════════════════════════
            HERO — Editorial, not cinematic
        ═══════════════════════════════════════ */}
        <section className="relative w-full min-h-[70vh] flex flex-col justify-end overflow-hidden pt-[var(--nav-offset)]">

          {/* Hero background image */}
          <div className="absolute inset-0">
            <Image
              src="/assets/cars/Rolls%20Royce%20to/Rolls_Royce_to_4.jpg"
              alt="Optimum Detailerz — Rolls-Royce Ghost"
              fill
              sizes="100vw"
              quality={60}
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-transparent" />
          </div>

          {/* Hero content */}
          <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16 pb-14 md:pb-20 pt-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-orange-brand" />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-orange-brand">
                The Showroom
              </span>
            </div>

            <h1 className="font-display font-medium text-soft-white text-hero-editorial tracking-tight max-w-3xl mb-5">
              Every car.<br />
              <span className="text-soft-white/55">A different story.</span>
            </h1>

            <p className="text-[15px] md:text-[17px] text-silver font-light leading-[1.7] max-w-[500px]">
              A collection of vehicles that have passed through Optimum Detailerz in Chembur, Mumbai.
            </p>

            <div className="mt-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/30">
              <span>{allProjects.length} Projects</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>{BRANDS.length - 1} Brands</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>Mumbai</span>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            FEATURED WORK
        ═══════════════════════════════════════ */}
        <section className="bg-obsidian pt-16 pb-20">
          <Container>
            <div className="flex items-center gap-4 mb-10 md:mb-12">
              <div className="w-8 h-[1px] bg-orange-brand" />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-orange-brand">
                Featured Work
              </span>
            </div>

            {/* Featured grid: 1 wide left + 2 stacked right, then a 3-column row below */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">

              {/* Big feature — Rolls-Royce */}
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
            <div className="w-8 h-[1px] bg-orange-brand" />
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-orange-brand">
              All Vehicles
            </span>
          </div>

          {/* Filters */}
          <div className="flex flex-col gap-4 mb-10 md:mb-12">

            {/* Brand filters */}
            <div className="flex flex-wrap gap-2">
              {BRANDS.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setActiveBrand(brand)}
                  className={`px-4 h-8 text-[10px] font-bold uppercase tracking-[0.15em] rounded-[3px] border transition-all duration-200 ${
                    activeBrand === brand
                      ? 'bg-orange-brand border-orange-brand text-black'
                      : 'border-white/10 text-silver hover:border-white/30 hover:text-soft-white'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>

            {/* Service filters */}
            <div className="flex flex-wrap gap-2">
              {SERVICE_FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActiveService(f.key as ServiceFilter)}
                  className={`px-4 h-8 text-[10px] font-bold uppercase tracking-[0.15em] rounded-[3px] border transition-all duration-200 ${
                    activeService === f.key
                      ? 'bg-white/10 border-white/30 text-soft-white'
                      : 'border-white/6 text-silver/60 hover:border-white/15 hover:text-silver'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Result count */}
          <p className="text-[11px] text-white/25 font-medium uppercase tracking-[0.15em] mb-8">
            {filteredArchive.length} {filteredArchive.length === 1 ? 'vehicle' : 'vehicles'}
          </p>

          {/* Grid */}
          {filteredArchive.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
              {filteredArchive.map((project, i) => (
                <div
                  key={project.id}
                  className={
                    // Every 7th item (0-indexed: 6, 13, 20...) gets a wide card on lg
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
              <p className="text-[13px] text-white/30 font-medium uppercase tracking-[0.15em] mb-2">
                No vehicles match this filter
              </p>
              <button
                onClick={() => { setActiveBrand('All'); setActiveService('all'); }}
                className="text-[12px] text-orange-brand hover:text-orange-brand/70 font-bold uppercase tracking-[0.15em] transition-colors mt-2"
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
        <section className="w-full border-t border-white/5 bg-[#0d0d0e]">
          <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16 py-20 md:py-28 flex flex-col items-center text-center">

            <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.28em] text-orange-brand mb-6">
              Chembur · Mumbai
            </p>

            <h2 className="font-display font-normal text-soft-white leading-[1.05] mb-6 text-[clamp(36px,4vw,64px)] tracking-tight">
              Your car could be next.
            </h2>

            <p className="text-[15px] md:text-[17px] text-silver font-light leading-[1.7] max-w-[440px] mb-12">
              Tell us about your car. We'll help you understand what it actually needs.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={() => openConsultation()}
                className="group inline-flex items-center justify-center gap-2 px-8 h-[52px] bg-orange-brand hover:bg-orange-brand/90 text-black text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 rounded-[3px]"
              >
                Book a Consultation
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 h-[52px] border border-white/15 hover:border-white/35 text-silver hover:text-soft-white text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 rounded-[3px]"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>

              <a
                href={callUrl}
                className="inline-flex items-center justify-center gap-2.5 px-7 h-[52px] border border-white/8 hover:border-white/20 text-silver/60 hover:text-silver text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 rounded-[3px]"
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
