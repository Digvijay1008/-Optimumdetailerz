'use client';

import React from 'react';
import Image from 'next/image';
import { ShowroomProject, SERVICE_LABELS, ServiceTag } from '@/data/showroom';

interface ProjectCardProps {
  project: ShowroomProject;
  onClick: () => void;
  size?: 'default' | 'wide' | 'tall';
}

export function ProjectCard({ project, onClick, size = 'default' }: ProjectCardProps) {
  const serviceDisplay =
    project.services.length > 0
      ? project.services.slice(0, 2).map((s: ServiceTag) => SERVICE_LABELS[s]).join(' · ')
      : null;

  const aspectClass =
    size === 'wide'
      ? 'aspect-[16/10]'
      : size === 'tall'
      ? 'aspect-[4/5] lg:aspect-auto lg:h-full'
      : 'aspect-[4/5]';

  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden w-full ${aspectClass} bg-[#151719] rounded-[2px] border border-white/10 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036]`}
      aria-label={`View ${project.brand}${project.model ? ' ' + project.model : ''}`}
    >
      {/* Cover image */}
      <Image
        src={decodeURIComponent(project.coverImage)}
        alt={`${project.brand}${project.model ? ' ' + project.model : ''}`}
        fill
        sizes={
          size === 'wide'
            ? '(max-width: 768px) 100vw, 50vw'
            : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
        }
        className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 ease-out"
        loading="lazy"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/90 via-[#090A0B]/20 to-transparent transition-opacity duration-500 group-hover:opacity-95" />

      {/* Hover border */}
      <div className="absolute inset-0 border border-transparent group-hover:border-[#D99036]/40 transition-colors duration-500 pointer-events-none" />

      {/* Text content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 md:translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D99036] mb-1.5">
          {project.brand}
        </p>
        {project.model && (
          <h3 className="text-[15px] md:text-[17px] font-display font-semibold text-[#F7F7F5] leading-tight">
            {project.model}
          </h3>
        )}
        {serviceDisplay && (
          <p className="text-[11px] text-[#A7A7A7] mt-1.5 font-medium tracking-wide opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
            {serviceDisplay}
          </p>
        )}
      </div>

      {/* Image count badge */}
      <div className="absolute top-4 right-4 bg-[#090A0B]/70 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded-full opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
        <span className="text-[9px] font-bold tracking-wider text-[#F0EEE8]/85">
          {project.images.length} PHOTOS
        </span>
      </div>
    </button>
  );
}
