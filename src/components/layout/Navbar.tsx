"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import {
  Calendar,
  Menu,
  X,
  ArrowRight,
  Layers,
  Car,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { useConsultation } from "@/components/providers/ConsultationProvider";

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "PPF", href: "/services/ppf" },
  { label: "Ceramic", href: "/services/ceramic-coating" },
  { label: "Showroom", href: "/showroom" },
  { label: "Transparency", href: "/transparency" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openConsultation } = useConsultation();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.phoneRaw.replace("+", "")}?text=Hi%20Optimum%20Detailerz%2C%20I%20would%20like%20to%20enquire%20about%20protecting%20my%20car.`;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500",
          isScrolled || mobileMenuOpen
            ? "bg-obsidian/95 backdrop-blur-md border-b border-white/10 py-3.5 md:py-4"
            : "bg-transparent border-b border-transparent py-4 md:py-5"
        )}
      >
        <Container className="flex items-center justify-between">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10 md:h-12 md:w-12 flex items-center justify-center">
              <Image
                src="/brand/logo.jpg"
                alt={`${siteConfig.name} Logo`}
                fill
                sizes="48px"
                className="object-contain group-hover:opacity-90 transition-opacity duration-300"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-[13px] md:text-[15px] leading-[1.1] tracking-wide uppercase text-soft-white">
                Optimum
              </span>
              <span className="font-display font-bold text-[13px] md:text-[15px] leading-[1.1] tracking-wide uppercase text-orange-brand">
                Detailerz
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-8 ml-auto mr-10">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-xs lg:text-sm font-bold uppercase tracking-[0.15em] transition-colors duration-300 group py-2",
                    isActive
                      ? "text-soft-white"
                      : "text-white/75 hover:text-white"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute left-0 bottom-0 w-full h-[1px] bg-orange-brand transition-transform duration-300 ease-out origin-left",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP CTA + MOBILE MENU TRIGGER */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => openConsultation()}
              className="hidden sm:flex group items-center gap-2.5 px-5 md:px-6 h-[44px] rounded-[4px] border border-orange-brand/40 hover:border-orange-brand hover:bg-orange-brand/10 transition-all duration-300"
            >
              <Calendar className="w-4 h-4 text-orange-brand" />
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-orange-brand">
                Book Now
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-[4px] border border-white/15 bg-carbon/70 text-soft-white hover:border-orange-brand/60 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* MOBILE SLIDE-DOWN DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-xl pt-[84px] pb-24 px-6 overflow-y-auto flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-silver mb-5">
              Studio Navigation
            </p>
            <nav className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {[
                { label: "Home", sub: "Studio overview & protocol", href: "/" },
                {
                  label: "All Services",
                  sub: "Compare PPF, Ceramic & Correction",
                  href: "/services",
                },
                {
                  label: "Paint Protection Film (PPF)",
                  sub: "BASF RODIM self-healing TPU",
                  href: "/services/ppf",
                },
                {
                  label: "Ceramic Coating",
                  sub: "SiO₂ gloss & hydrophobic defense",
                  href: "/services/ceramic-coating",
                },
                {
                  label: "The Showroom",
                  sub: "Verified Mumbai studio deliveries",
                  href: "/showroom",
                },
                {
                  label: "The Detailer's Truth",
                  sub: "Honest protection expectations",
                  href: "/transparency",
                },
                {
                  label: "Detailing Journal",
                  sub: "PPF, ceramic & monsoon guides",
                  href: "/blog",
                },
              ].map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-4 group"
                  >
                    <div>
                      <div
                        className={cn(
                          "font-display text-[18px] font-medium tracking-tight",
                          isActive ? "text-orange-brand" : "text-soft-white"
                        )}
                      >
                        {item.label}
                      </div>
                      <div className="text-[12px] text-muted-silver mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                    <ArrowRight
                      className={cn(
                        "w-4 h-4 transition-transform group-hover:translate-x-1",
                        isActive ? "text-orange-brand" : "text-muted-silver"
                      )}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openConsultation();
              }}
              className="w-full flex items-center justify-center gap-2.5 h-12 rounded-[4px] bg-orange-brand text-obsidian font-bold text-xs uppercase tracking-[0.15em]"
            >
              <Calendar className="w-4 h-4" />
              Book Studio Consultation
            </button>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="flex items-center justify-center gap-2 h-11 rounded-[4px] border border-white/15 bg-carbon text-soft-white text-xs font-semibold uppercase tracking-wider"
              >
                <Phone className="w-3.5 h-3.5 text-orange-brand" />
                Call Studio
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 h-11 rounded-[4px] border border-white/15 bg-carbon text-soft-white text-xs font-semibold uppercase tracking-wider"
              >
                <MessageCircle className="w-3.5 h-3.5 text-gold-brand" />
                WhatsApp
              </a>
            </div>
            <p className="text-[11px] text-muted-silver text-center pt-1">
              Chembur East, Mumbai · {siteConfig.contact.phone}
            </p>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM QUICK-ACTION DOCK */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-obsidian/95 backdrop-blur-lg border-t border-white/10 px-3 py-2">
        <div className="grid grid-cols-4 gap-1.5 max-w-md mx-auto">
          <Link
            href="/services"
            className={cn(
              "flex flex-col items-center justify-center min-h-[44px] rounded-[4px] text-[10px] font-bold uppercase tracking-wider transition-colors",
              pathname.startsWith("/services")
                ? "text-orange-brand bg-orange-brand/10"
                : "text-silver hover:text-soft-white"
            )}
          >
            <Layers className="w-4 h-4 mb-1" />
            Services
          </Link>
          <Link
            href="/showroom"
            className={cn(
              "flex flex-col items-center justify-center min-h-[44px] rounded-[4px] text-[10px] font-bold uppercase tracking-wider transition-colors",
              pathname === "/showroom"
                ? "text-orange-brand bg-orange-brand/10"
                : "text-silver hover:text-soft-white"
            )}
          >
            <Car className="w-4 h-4 mb-1" />
            Showroom
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center min-h-[44px] rounded-[4px] text-[10px] font-bold uppercase tracking-wider text-silver hover:text-soft-white transition-colors"
          >
            <MessageCircle className="w-4 h-4 mb-1 text-gold-brand" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => openConsultation()}
            className="flex flex-col items-center justify-center min-h-[44px] rounded-[4px] bg-orange-brand text-obsidian text-[10px] font-bold uppercase tracking-wider"
          >
            <Calendar className="w-4 h-4 mb-1" />
            Book
          </button>
        </div>
      </div>
    </>
  );
}
