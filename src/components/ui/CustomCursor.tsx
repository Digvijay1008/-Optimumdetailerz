"use client";
import React, { useEffect, useState, useRef } from "react";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const animFrameId = useRef<number | undefined>(undefined);
  const lastTime = useRef<number>(0);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsPointerFine(finePointer && !reducedMotion);

    if (!finePointer || reducedMotion) return;

    document.documentElement.classList.add("has-custom-cursor");

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);
    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = Boolean(
        target.closest("button, a, input, textarea, select, label, [role='button'], .interactive")
      );
      setIsHovering(isInteractive);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseover", onMouseOver, { passive: true });

    const render = (now: number) => {
      const dt = lastTime.current ? Math.min((now - lastTime.current) / 16.667, 2.5) : 1;
      lastTime.current = now;
      const lerp = 1 - Math.pow(1 - 0.22, dt);

      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * lerp;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * lerp;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseover", onMouseOver);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  if (!isPointerFine || !isVisible) return null;

  const ringScale = isPressed ? 0.85 : isHovering ? 1.35 : 1;
  const dotScale = isPressed ? 0.75 : isHovering ? 1.4 : 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full will-change-transform"
        style={{
          transform: "translate3d(-100px, -100px, 0)",
        }}
      >
        <div
          className={`w-full h-full rounded-full border transition-[transform,border-color,background-color] duration-200 ease-luxury ${
            isHovering
              ? "border-orange-brand bg-orange-brand/10"
              : "border-white/30 bg-transparent"
          }`}
          style={{ transform: `scale(${ringScale})` }}
        />
      </div>

      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 will-change-transform"
        style={{
          transform: "translate3d(-100px, -100px, 0)",
        }}
      >
        <div
          className={`w-full h-full rounded-full transition-[transform,background-color] duration-150 ease-luxury ${
            isHovering ? "bg-orange-brand" : "bg-white"
          }`}
          style={{ transform: `scale(${dotScale})` }}
        />
      </div>
    </div>
  );
}
