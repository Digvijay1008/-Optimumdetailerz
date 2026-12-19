'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ShowroomProject, SERVICE_LABELS, ServiceTag } from '@/data/showroom';

interface ProjectViewerProps {
  project: ShowroomProject;
  onClose: () => void;
}

export function ProjectViewer({ project, onClose }: ProjectViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const prev = useCallback(() => {
    setCurrentIndex((i) => (i - 1 + project.images.length) % project.images.length);
  }, [project.images.length]);

  const next = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % project.images.length);
  }, [project.images.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  const getServiceLink = (s: ServiceTag) => {
    if (s === 'ppf') return '/services/ppf';
    if (s === 'ceramic') return '/services/ceramic-coating';
    if (s === 'detailing') return '/services#detailing';
    return '/services';
  };

  const serviceDisplay = project.services.length > 0 ? (
    <div className="flex items-center gap-1.5 flex-wrap">
      {project.services.map((s, idx) => (
        <React.Fragment key={s}>
          <Link 
            href={getServiceLink(s)}
            className="hover:text-[#D99036] transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {SERVICE_LABELS[s]}
          </Link>
          {idx < project.services.length - 1 && <span className="text-white/20">·</span>}
        </React.Fragment>
      ))}
    </div>
  ) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.brand}${project.model ? ' ' + project.model : ''} photo gallery`}
      className="fixed inset-0 z-[200] bg-[#090A0B]/95 backdrop-blur-md flex flex-col"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 md:px-10 py-5 border-b border-white/10 flex-shrink-0">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D99036] mb-1">
            {project.brand}
          </span>
          {project.model ? (
            <span className="text-[17px] md:text-[20px] font-display font-semibold text-[#F7F7F5] leading-none">
              {project.model}
            </span>
          ) : (
            <span className="text-[17px] md:text-[20px] font-display font-semibold text-[#F7F7F5]/60 leading-none">
              Studio Vehicle
            </span>
          )}
          {serviceDisplay && (
            <div className="text-[11px] font-medium text-[#A7A7A7] mt-1.5 tracking-wide">
              {serviceDisplay}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[12px] font-medium text-[#A7A7A7] tabular-nums">
            {currentIndex + 1} / {project.images.length}
          </span>
          <button
            onClick={onClose}
            className="w-11 h-11 flex items-center justify-center rounded-full border border-white/15 hover:border-[#D99036]/60 text-[#F0EEE8]/70 hover:text-[#F7F7F5] transition-all duration-200"
            aria-label="Close viewer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main image area */}
      <div
        className="flex-1 relative flex items-center justify-center min-h-0 px-4 py-4"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const deltaX = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(deltaX) > 48) {
            if (deltaX > 0) prev();
            else next();
          }
        }}
      >
        {/* Prev */}
        <button
          onClick={prev}
          className="absolute left-3 md:left-8 z-10 w-11 h-11 flex items-center justify-center rounded-full border border-white/15 bg-[#090A0B]/70 hover:border-[#D99036]/60 hover:bg-[#D99036]/10 text-[#F0EEE8]/70 hover:text-[#F7F7F5] transition-all duration-200"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="relative w-full h-full max-w-5xl mx-auto">
          <div className="relative w-full h-full">
            <Image
              key={project.images[currentIndex]}
              src={decodeURIComponent(project.images[currentIndex])}
              alt={`${project.brand}${project.model ? ' ' + project.model : ''} — Image ${currentIndex + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 85vw"
              className="object-contain"
              priority={currentIndex === 0}
            />
          </div>
        </div>

        {/* Next */}
        <button
          onClick={next}
          className="absolute right-3 md:right-8 z-10 w-11 h-11 flex items-center justify-center rounded-full border border-white/15 bg-[#090A0B]/70 hover:border-[#D99036]/60 hover:bg-[#D99036]/10 text-[#F0EEE8]/70 hover:text-[#F7F7F5] transition-all duration-200"
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Thumbnail strip */}
      {project.images.length > 1 && (
        <div className="flex-shrink-0 px-6 pb-6 pt-2 overflow-x-auto">
          <div className="flex gap-2 w-max mx-auto">
            {project.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`relative w-14 h-10 md:w-16 md:h-11 flex-shrink-0 overflow-hidden rounded-[2px] border transition-all duration-200 ${
                    i === currentIndex
                      ? 'border-[#D99036] opacity-100'
                      : 'border-white/15 opacity-45 hover:opacity-80'
                  }`}
                  aria-label={`Go to image ${i + 1}`}
                >
                  <Image
                    src={decodeURIComponent(img)}
                    alt=""
                    fill
                    sizes="100px"
                    className="object-cover"
                    loading="lazy"
                  />
                </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
