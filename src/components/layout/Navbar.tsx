"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Calendar } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { useConsultation } from "@/components/providers/ConsultationProvider";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { openConsultation } = useConsultation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "/services" },
    { label: "Showroom", href: "/showroom" },
    { label: "Transparency", href: "/transparency" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500",
        isScrolled
          ? "bg-obsidian/90 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent border-b border-transparent py-5"
      )}
    >
      <Container className="flex items-center justify-between">
        {/* LOGO */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="relative h-12 w-12 flex items-center justify-center">
            <Image
              src="/brand/logo.jpg"
              alt={`${siteConfig.name} Logo`}
              fill
              sizes="48px"
              className="object-contain group-hover:opacity-90 transition-opacity duration-300"
              priority
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-display font-bold text-[15px] leading-[1.1] tracking-wide uppercase text-soft-white">
              Optimum
            </span>
            <span className="font-display font-bold text-[15px] leading-[1.1] tracking-wide uppercase text-orange-brand">
              Detailerz
            </span>
          </div>
        </a>

        {/* NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-8 ml-auto mr-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs lg:text-sm font-bold uppercase tracking-[0.15em] text-white/80 hover:text-white transition-colors duration-300 group py-2"
            >
              {link.label}
              <span className="absolute left-0 bottom-0 w-full h-[1px] bg-orange-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center">
          <button
            onClick={() => openConsultation()}
            className="group flex items-center gap-2.5 px-6 h-[44px] rounded-[4px] border border-orange-brand/40 hover:border-orange-brand hover:bg-orange-brand/5 transition-all duration-300"
          >
            <Calendar className="w-4 h-4 text-orange-brand" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-orange-brand">
              Book Now
            </span>
          </button>
        </div>
      </Container>
    </header>
  );
}
