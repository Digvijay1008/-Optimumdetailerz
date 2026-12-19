import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ResultsSection } from '@/components/sections/ResultsSection';
import { TruthSection } from '@/components/sections/TruthSection';
import { InsideOptimumSection } from '@/components/sections/InsideOptimumSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { Button } from '@/components/ui/Button';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-[#D4AF5A]/30 selection:text-soft-white">
      <Navbar />

      <main>
        <section className="relative w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-[#0A0C0E] pt-[var(--nav-offset)]">
          {/* Full-Bleed Glossy BMW M-Series Studio Hero (Desktop Landscape + Mobile Portrait) */}
          <div className="absolute inset-0 z-0 bg-[#0A0C0E]">
            {/* Desktop Widescreen Image */}
            <Image
              src="/assets/hero/bmw-m-series-studio.webp"
              alt="Glossy black BMW M-Series inside Optimum Detailerz detailing studio in Chembur East, Mumbai"
              fill
              priority
              sizes="100vw"
              className="hidden md:block object-cover object-[68%_center]"
            />
            {/* Mobile Portrait Image */}
            <Image
              src="/assets/hero/bmw-m-series-mobile.webp"
              alt="Glossy black BMW M-Series rear tail-light inside Optimum Detailerz detailing garage in Chembur East, Mumbai"
              fill
              priority
              sizes="100vw"
              className="md:hidden object-cover object-bottom"
            />
            {/* Mobile vertical scrim: dark ceiling headroom for text, open car below */}
            <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#0A0C0E]/92 via-[#0A0C0E]/68 to-transparent h-[64%]" />
            <div className="md:hidden absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0C0E]/90 to-transparent" />
            {/* Desktop directional scrims: keep BMW tail-light & bay sign vivid, text razor-sharp */}
            <div className="hidden md:block absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0A0C0E]/90 via-[#0A0C0E]/45 to-transparent" />
            <div className="hidden md:block absolute inset-y-0 left-0 w-[72%] lg:w-[62%] bg-gradient-to-r from-[#0A0C0E]/95 via-[#0A0C0E]/75 to-transparent" />
            <div className="hidden md:block absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A0C0E] via-[#0A0C0E]/70 to-transparent" />
          </div>

          {/* Main Hero Content */}
          <Container className="relative z-10 w-full flex-1 flex items-start md:items-center pt-5 pb-36 md:py-20">
            <div className="flex flex-col max-w-[610px] w-full">
              {/* Location + Official Google G Rating Anchor */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] sm:text-[13px] font-medium text-soft-white/90 mb-5 md:mb-6">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF5A]" />
                  <span>Chembur East, Mumbai</span>
                </span>
                <span className="text-white/25">|</span>
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    viewBox="0 0 24 24"
                    aria-label="Google"
                    className="w-4 h-4 shrink-0"
                  >
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                    />
                    <path
                      fill="#34A853"
                      d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                    />
                  </svg>
                  <span>4.8 (82+ Reviews)</span>
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-display italic font-semibold tracking-tight leading-[1.03] text-[38px] sm:text-[54px] lg:text-[66px] text-soft-white mb-5 md:mb-6 text-balance">
                Perfection begins<br />
                <span className="text-[#D4AF5A]">where the showroom ends.</span>
              </h1>

              {/* Supporting Copy */}
              <p className="text-[14px] sm:text-[17px] text-[#C8CDD3] font-normal leading-[1.6] max-w-[490px] mb-7 md:mb-9">
                Premium Paint Protection Film, Ceramic Coatings &amp; Paint Correction for luxury and everyday cars in Mumbai.
              </p>

              {/* Reference-Matched Dual CTAs (Stacked full-width on mobile, side-by-side on desktop) */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 w-full sm:w-auto">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2.5 h-[48px] px-7 rounded-full bg-[#D4AF5A] hover:bg-[#E0BE6F] text-[#111315] text-[13px] sm:text-[14px] font-semibold tracking-[0.01em] transition-[background-color,transform] duration-200 active:scale-[0.98]"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Button
                  variant="consultation"
                  icon={false}
                  className="w-full sm:w-auto h-[48px] px-7 rounded-full border border-white/30 bg-[#0F1215]/70 backdrop-blur-sm text-soft-white hover:bg-white/10 hover:border-white/45 text-[13px] sm:text-[14px] font-medium"
                >
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-soft-white/85" strokeWidth={1.6} />
                    Book Your Consultation
                  </span>
                </Button>
              </div>

              {/* Mobile Compact Proof Row (2 items, clean & uncrowded) */}
              <div className="grid grid-cols-2 gap-6 max-w-[300px] mt-7 pt-5 border-t border-white/15 md:hidden">
                <div>
                  <div className="font-display text-[17px] font-semibold text-soft-white leading-tight">
                    <AnimatedCounter end={300} suffix="+" />
                  </div>
                  <div className="text-[11px] text-silver mt-0.5">Vehicles Detailed</div>
                </div>
                <div className="pl-5 border-l border-white/15">
                  <div className="font-display text-[17px] font-semibold text-soft-white leading-tight">9+ Years</div>
                  <div className="text-[11px] text-silver mt-0.5">Experience</div>
                </div>
              </div>
            </div>
          </Container>

          {/* Compact Desktop Proof Bar (Understated, No Decorative Icons) */}
          <div className="hidden md:block relative z-10 w-full border-t border-white/10 bg-[#0A0C0E]/65 backdrop-blur-md">
            <Container className="py-5 flex items-center justify-between gap-6">
              <div className="flex items-center divide-x divide-white/15">
                <div className="pr-8">
                  <span className="font-display text-[18px] font-semibold text-soft-white mr-2.5">
                    <AnimatedCounter end={300} suffix="+" />
                  </span>
                  <span className="text-[12px] text-silver">Vehicles Detailed</span>
                </div>
                <div className="pl-8">
                  <span className="font-display text-[18px] font-semibold text-soft-white mr-2.5">9+ Years</span>
                  <span className="text-[12px] text-silver">Experience</span>
                </div>
              </div>

              <Link
                href="/showroom"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-soft-white hover:text-[#D4AF5A] transition-colors shrink-0"
              >
                <span>Explore Real Studio Work</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF5A] group-hover:translate-x-1 transition-transform" />
              </Link>
            </Container>
          </div>
        </section>

        {/* The Detailer's Truth Section */}
        <TruthSection />

        {/* Services Section */}
        <ServicesSection />

        {/* Scroll-driven Process Journey */}
        <ProcessSection />

        {/* Results / Proof Section */}
        <ResultsSection />


        {/* Inside Optimum Section */}
        <InsideOptimumSection />

        {/* Google Reviews Section */}
        <ReviewsSection />

        {/* Final CTA Section */}
        <FinalCtaSection />
      </main>
    </div>
  );
}
