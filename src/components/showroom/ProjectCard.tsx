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
      ? 'aspect-[21/9]'
      : size === 'tall'
      ? 'aspect-[3/4]'
      : 'aspect-[4/5]';

  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden w-full ${aspectClass} bg-white/3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-brand`}
      aria-label={`View ${project.brand}${project.model ? ' ' + project.model : ''}`}
    >
      {/* Cover image */}
      <Image
        src={decodeURIComponent(project.coverImage)}
        alt={`${project.brand}${project.model ? ' ' + project.model : ''}`}
        fill
        sizes={
          size === 'wide'
            ? '(max-width: 768px) 100vw, 66vw'
            : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
        }
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        loading="lazy"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

      {/* Hover border */}
      <div className="absolute inset-0 border border-transparent group-hover:border-orange-brand/25 transition-colors duration-500 pointer-events-none" />

      {/* Text content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.22em] text-orange-brand mb-1.5">
          {project.brand}
        </p>
        {project.model && (
          <h3 className="text-[14px] md:text-[16px] font-display font-semibold text-soft-white leading-tight">
            {project.model}
          </h3>
        )}
        {serviceDisplay && (
          <p className="text-[10px] md:text-[11px] text-silver/70 mt-1.5 font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {serviceDisplay}
          </p>
        )}
      </div>

      {/* Image count badge */}
      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="text-[9px] font-bold tracking-wider text-white/70">
          {project.images.length} PHOTOS
        </span>
      </div>
    </button>
  );
}
