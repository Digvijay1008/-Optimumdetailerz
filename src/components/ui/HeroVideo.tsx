'use client';

import React, { useEffect, useRef } from 'react';

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const video = videoRef.current;
    if (!video || prefersReducedMotion) return;

    video.play().catch(() => {
      // Autoplay blocked by browser power-saver; poster remains visible cleanly.
    });
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      poster="/videos/hero-poster.jpg"
      className="w-full h-full object-cover object-center"
    >
      <source src="/videos/hero-video.mp4" type="video/mp4" />
    </video>
  );
}
