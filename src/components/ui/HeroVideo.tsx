'use client';

import React, { useEffect, useRef, useState } from 'react';

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldPlay, setShouldPlay] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Play video after critical initial rendering is done
    const handlePlay = () => {
      setShouldPlay(true);
    };

    // Use requestIdleCallback or a timeout to delay the video request
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(() => {
        handlePlay();
      }, { timeout: 2000 });
    } else {
      setTimeout(handlePlay, 1000);
    }
  }, []);

  useEffect(() => {
    if (shouldPlay && videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn('Video autoplay prevented:', err);
      });
    }
  }, [shouldPlay]);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      preload="none"
      poster="/videos/hero-poster.jpg"
      className="w-full h-full object-cover object-center"
    >
      <source src="/videos/hero-video.mp4" type="video/mp4" />
    </video>
  );
}
