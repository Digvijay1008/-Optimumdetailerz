"use client";

import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Position refs to avoid state updates on every frame
  const mousePos = useRef({ x: -100, y: -100 });
  const trailingPos = useRef({ x: -100, y: -100 });
  const requestRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Only enable custom cursor on fine pointer devices (desktop mouse)
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Instantly update inner dot for zero lag
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") ||
          target.closest("a") ||
          target.getAttribute("role") === "button" ||
          target.classList.contains("interactive"))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    const animate = () => {
      // Interpolate trailing position
      trailingPos.current.x += (mousePos.current.x - trailingPos.current.x) * 0.25;
      trailingPos.current.y += (mousePos.current.y - trailingPos.current.y) * 0.25;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(calc(${trailingPos.current.x}px - 50%), calc(${trailingPos.current.y}px - 50%), 0)`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Smooth Trailing Precision Ring */}
      <div
        ref={ringRef}
        className={`absolute top-0 left-0 rounded-full border border-orange-brand transition-all duration-200 ease-out ${
          isHovered
            ? "w-12 h-12 border-orange-brand bg-orange-brand/5 scale-110 shadow-sm shadow-orange-brand/10"
            : "w-9 h-9 border-orange-brand/80"
        }`}
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />

      {/* Inner Precision Orange Dot matching reference design */}
      <div
        ref={dotRef}
        className={`absolute top-0 left-0 rounded-full bg-orange-brand transition-[width,height,box-shadow,background-color] duration-150 ${
          isHovered ? "w-3 h-3 shadow-[0_0_12px_#FF5C00]" : "w-2 h-2 shadow-[0_0_6px_#FF5C00]"
        }`}
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
    </div>
  );
}
