import dynamic from "next/dynamic";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { TruthSection } from '@/components/sections/TruthSection';
import { Button } from '@/components/ui/Button';

const ServicesSection = dynamic(() => import('@/components/sections/ServicesSection').then(m => m.ServicesSection));

const ProcessSection = dynamic(() => import('@/components/sections/ProcessSection').then(m => m.ProcessSection));
const ResultsSection = dynamic(() => import('@/components/sections/ResultsSection').then(m => m.ResultsSection));
const InsideOptimumSection = dynamic(() => import('@/components/sections/InsideOptimumSection').then(m => m.InsideOptimumSection));
const ReviewsSection = dynamic(() => import('@/components/sections/ReviewsSection').then(m => m.ReviewsSection));
const FinalCtaSection = dynamic(() => import('@/components/sections/FinalCtaSection').then(m => m.FinalCtaSection));

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-[#D4AF5A]/30 selection:text-soft-white">
      <Navbar />

      <main>
        <section className="relative w-full min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-[#090A0B] pt-[76px] md:pt-[var(--nav-offset)]">
          {/* Full-Bleed Glossy BMW M-Series Studio Hero (Single Responsive Picture — Mobile downloads mobile image only) */}
          <div className="absolute inset-0 z-0 bg-[#090A0B]">
            <picture className="block w-full h-full">
              <source media="(min-width: 768px)" srcSet="/assets/hero/bmw-m-series-studio.webp" />
              <img
                src="/assets/hero/bmw-m-series-mobile.webp"
                alt="Glossy black BMW M-Series inside Optimum Detailerz detailing studio in Chembur East, Mumbai"
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover object-[center_74%] md:object-[68%_center]"
              />
            </picture>
            {/* Mobile vertical scrim: dark ceiling headroom for text, open car below */}
            <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#090A0B]/95 via-[#090A0B]/72 to-transparent h-[68%]" />
            <div className="md:hidden absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090A0B]/90 to-transparent" />
            {/* Desktop directional scrims: keep BMW tail-light & bay sign vivid, text razor-sharp */}
            <div className="hidden md:block absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#090A0B]/90 via-[#090A0B]/45 to-transparent" />
            <div className="hidden md:block absolute inset-y-0 left-0 w-[72%] lg:w-[62%] bg-gradient-to-r from-[#090A0B]/95 via-[#090A0B]/75 to-transparent" />
            <div className="hidden md:block absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/70 to-transparent" />
          </div>

          {/* Main Hero Content */}
          <Container className="relative z-10 w-full flex-1 flex items-start md:items-center pt-4 pb-28 md:py-20">
            <div className="flex flex-col max-w-[610px] w-full">
              {/* Location + Official Google G Rating Anchor */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[11.5px] sm:text-[13px] font-medium text-soft-white/90 mb-4 md:mb-6">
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
              <h1 className="font-display italic font-semibold tracking-tight leading-[1.06] sm:leading-[1.03] text-[34px] sm:text-[54px] lg:text-[66px] text-soft-white mb-4 md:mb-6 text-balance">
                Perfection begins<br />
                <span className="text-[#D4AF5A]">where the showroom ends.</span>
              </h1>

              {/* Supporting Copy */}
              <p className="text-[13.5px] sm:text-[17px] text-[#C8CDD3] font-normal leading-[1.6] max-w-[340px] sm:max-w-[490px] mb-5 md:mb-9">
                Premium Paint Protection Film, Ceramic Coatings &amp; Paint Correction for luxury and everyday cars in Mumbai.
              </p>

              {/* Reference-Matched Dual CTAs (Stacked full-width on mobile, side-by-side on desktop) */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2.5 h-[46px] sm:h-[48px] px-6 sm:px-7 rounded-full bg-[#D4AF5A] hover:bg-[#E0BE6F] text-[#111315] text-[13px] sm:text-[14px] font-semibold tracking-[0.01em] transition-[background-color,transform] duration-200 active:scale-[0.98]"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Button
                  variant="consultation"
                  icon={false}
                  className="w-full sm:w-auto h-[46px] sm:h-[48px] px-6 sm:px-7 rounded-full border border-white/30 bg-[#090A0B]/70 backdrop-blur-sm text-soft-white hover:bg-white/10 hover:border-white/45 text-[13px] sm:text-[14px] font-medium"
                >
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-soft-white/85" strokeWidth={1.6} />
                    Book Your Consultation
                  </span>
                </Button>
              </div>

              {/* Mobile Compact Proof Row (2 items, clean & uncrowded) */}
              <div className="grid grid-cols-2 gap-4 max-w-full sm:max-w-[320px] mt-5 pt-4 border-t border-white/15 md:hidden">
                <div>
                  <div className="font-display text-[16px] font-semibold text-soft-white leading-tight">
                    <AnimatedCounter end={300} suffix="+" />
                  </div>
                  <div className="text-[11px] text-silver mt-0.5">Vehicles Detailed</div>
                </div>
                <div className="pl-4 border-l border-white/15">
                  <div className="font-display text-[16px] font-semibold text-soft-white leading-tight">9+ Years</div>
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
