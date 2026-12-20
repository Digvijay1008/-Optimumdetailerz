"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import {
  Menu,
  X,
  ArrowRight,
  Phone,
  ChevronDown,
  Calendar,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { useConsultation } from "@/components/providers/ConsultationProvider";

const SERVICE_LINKS = [
  { label: "All Services", sub: "Compare PPF, Ceramic & Correction", href: "/services" },
  { label: "Paint Protection Film", sub: "BASF RODIM self-healing TPU", href: "/services/ppf" },
  { label: "Ceramic Coatings", sub: "SiO₂ gloss & hydrophobic shield", href: "/services/ceramic-coating" },
  { label: "Paint Correction", sub: "Multi-stage defect removal", href: "/services#paint-correction" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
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
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

  const whatsappUrl = `https://wa.me/${siteConfig.contact.phoneRaw.replace("+", "")}?text=Hi%20Optimum%20Detailerz%2C%20I%20would%20like%20to%20enquire%20about%20PPF%20or%20ceramic%20coating%20for%20my%20car.`;

  const isServicesActive = pathname.startsWith("/services");

  const linkClass = (active: boolean) =>
    cn(
      "relative text-[13px] font-medium tracking-[0.02em] transition-colors duration-200 py-2 whitespace-nowrap",
      active ? "text-[#D99036]" : "text-[#F7F7F5]/85 hover:text-[#F7F7F5]"
    );

  const underlineClass = (active: boolean) =>
    cn(
      "absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D99036] transition-transform duration-300 ease-luxury origin-left",
      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
    );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full transition-[background-color,border-color,padding] duration-300 ease-luxury",
          isScrolled || mobileMenuOpen
            ? "bg-[#090A0B] border-b border-white/[0.08] py-3"
            : pathname !== "/"
            ? "bg-[#090A0B]/95 backdrop-blur-md border-b border-white/[0.08] py-3.5"
            : "bg-gradient-to-b from-[#090A0B]/95 via-[#090A0B]/70 to-transparent border-b border-transparent py-4"
        )}
      >
        <Container className="flex items-center justify-between gap-4">
          {/* BRAND LOGO MARK */}
          <Link href="/" className="group inline-flex items-center shrink-0" aria-label="Optimum Detailerz Home">
            <Image
              src="/brand/optimum-detailerz-nav.webp"
              alt="Optimum Detailerz"
              width={403}
              height={114}
              priority
              className="h-9 sm:h-10 md:h-11 w-auto object-contain"
            />
          </Link>

          {/* DESKTOP CENTERED NAVIGATION (Reference-Matched Clean Title Case) */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            <Link href="/" className={cn(linkClass(pathname === "/"), "group")}>
              Home
              <span className={underlineClass(pathname === "/")} />
            </Link>

            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                className={cn(linkClass(isServicesActive), "group inline-flex items-center gap-1.5")}
              >
                Services
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200",
                    servicesOpen ? "rotate-180 text-[#D99036]" : "text-[#F7F7F5]/65"
                  )}
                />
                <span className={underlineClass(isServicesActive)} />
              </button>

              {servicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 z-50">
                  <div className="bg-[#151719]/98 backdrop-blur-xl border border-white/10 rounded-[4px] p-2 shadow-2xl">
                    {SERVICE_LINKS.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setServicesOpen(false)}
                          className={cn(
                            "block px-3.5 py-2.5 rounded-[2px] transition-colors",
                            active
                              ? "bg-[#D99036]/10 text-[#D99036]"
                              : "text-[#F7F7F5] hover:bg-white/[0.04]"
                          )}
                        >
                          <div className="text-[13px] font-medium leading-tight">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-[#A7A7A7] mt-0.5">
                            {item.sub}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link href="/showroom" className={cn(linkClass(pathname === "/showroom"), "group")}>
              Showroom
              <span className={underlineClass(pathname === "/showroom")} />
            </Link>

            <Link href="/transparency" className={cn(linkClass(pathname === "/transparency"), "group")}>
              Transparency
              <span className={underlineClass(pathname === "/transparency")} />
            </Link>

            <Link href="/blog" className={cn(linkClass(pathname.startsWith("/blog")), "group")}>
              Journal
              <span className={underlineClass(pathname.startsWith("/blog"))} />
            </Link>

            <Link href="/contact" className={cn(linkClass(pathname === "/contact"), "group")}>
              Contact
              <span className={underlineClass(pathname === "/contact")} />
            </Link>
          </nav>

          {/* RIGHT PILL CTA + MOBILE MENU TRIGGER */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={() => openConsultation()}
              className="group inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 h-11 sm:h-[42px] rounded-full border border-[#D99036]/80 bg-[#D99036]/[0.08] hover:bg-[#D99036] text-[#F7F7F5] hover:text-[#090A0B] text-[11px] sm:text-[13px] font-medium tracking-[0.02em] whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-luxury active:scale-[0.98]"
            >
              <span className="sm:hidden">Book Visit</span>
              <span className="hidden sm:inline">Book a Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D99036] group-hover:text-[#090A0B] group-hover:translate-x-0.5 transition-all" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-[#151719]/80 text-[#F7F7F5] hover:border-[#D99036]/60 transition-colors"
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
        <div className="lg:hidden fixed inset-0 z-[45] bg-[#090A0B] pt-[84px] pb-10 px-6 overflow-y-auto flex flex-col justify-between">
          <nav className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {[
              { label: "Home", sub: "Studio overview & protocol", href: "/" },
              { label: "All Services", sub: "Compare PPF, Ceramic & Correction", href: "/services" },
              { label: "Paint Protection Film", sub: "BASF RODIM self-healing TPU", href: "/services/ppf" },
              { label: "Ceramic Coating", sub: "SiO₂ gloss & hydrophobic defense", href: "/services/ceramic-coating" },
              { label: "Showroom", sub: "Verified Mumbai studio deliveries", href: "/showroom" },
              { label: "Transparency", sub: "Honest protection limits", href: "/transparency" },
              { label: "Journal", sub: "PPF, ceramic & monsoon guides", href: "/blog" },
              { label: "Contact", sub: "Chembur East studio & WhatsApp", href: "/contact" },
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
                        "font-display text-[19px] font-medium tracking-tight",
                        isActive ? "text-[#D99036]" : "text-[#F7F7F5]"
                      )}
                    >
                      {item.label}
                    </div>
                    <div className="text-[12px] text-[#A7A7A7] mt-0.5">
                      {item.sub}
                    </div>
                  </div>
                  <ArrowRight
                    className={cn(
                      "w-4 h-4 transition-transform group-hover:translate-x-1",
                      isActive ? "text-[#D99036]" : "text-[#A7A7A7]"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openConsultation();
              }}
              className="w-full flex items-center justify-center gap-2 h-12 rounded-full bg-[#D99036] text-[#090A0B] font-semibold text-[13px] tracking-[0.03em] active:scale-[0.98]"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-[#A7A7A7] text-center pt-1">
              Chembur East, Mumbai · {siteConfig.contact.phone}
            </p>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM 3-ACTION THUMB DOCK (Call · WhatsApp · Book Visit) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#090A0B]/95 backdrop-blur-lg border-t border-white/10 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={`tel:${siteConfig.contact.phoneRaw}`}
            className="flex items-center justify-center gap-2 min-h-[44px] rounded-full border border-white/15 bg-[#151719] text-[12px] font-medium text-[#F7F7F5] active:scale-[0.98]"
          >
            <Phone className="w-3.5 h-3.5 text-[#D99036]" />
            Call
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 min-h-[44px] rounded-full border border-white/15 bg-[#151719] text-[12px] font-medium text-[#F7F7F5] active:scale-[0.98]"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => openConsultation()}
            className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#D99036] text-[#090A0B] text-[12px] font-semibold active:scale-[0.98]"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book visit
          </button>
        </div>
      </div>
    </>
  );
}
