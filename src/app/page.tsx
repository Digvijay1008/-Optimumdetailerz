import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import { ArrowRight, MapPin, ArrowDown, Star, ShieldCheck, Hexagon, Disc, Diamond, Leaf } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ResultsSection } from '@/components/sections/ResultsSection';
import { TruthSection } from '@/components/sections/TruthSection';
import { InsideOptimumSection } from '@/components/sections/InsideOptimumSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { Button } from '@/components/ui/Button';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

import { HeroVideo } from '@/components/ui/HeroVideo';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-orange-brand/30 selection:text-orange-brand">
      <Navbar />

      <main>
        <section className="relative w-full h-[100dvh] min-h-[600px] flex items-center overflow-hidden">
          {/* Background Video */}
          <div className="absolute inset-0 z-0 bg-obsidian">
            <HeroVideo />
            
            {/* Top gradient for Navbar readability */}
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-obsidian via-obsidian/80 to-transparent" />
            
            {/* Left localized dark gradient behind copy. */}
            <div className="absolute inset-y-0 left-0 w-[80%] md:w-[65%] lg:w-[55%] bg-gradient-to-r from-obsidian via-obsidian/90 to-transparent" />
            
            {/* Bottom edge depth */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian to-transparent" />
          </div>

          <Container className="relative z-10 w-full h-full flex flex-col justify-center pt-[var(--nav-offset)] pb-24">
            
            <div className="flex flex-col w-full max-w-[95%] md:max-w-[500px] lg:max-w-[620px]">
              
              {/* Eyebrow */}
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-[1px] bg-gold-brand" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-gold-brand">
                    Without the noise
                  </span>
                </div>
              </div>

              {/* Headline */}
              <h1 
                className="opacity-0 animate-fade-in-up font-display font-medium tracking-tight text-hero-display text-soft-white mb-6"
                style={{ 
                  animationDelay: "300ms",
                }}
              >
                Perfection begins<br />
                where the showroom<br />
                <span className="text-gold-brand">ends.</span>
              </h1>

              {/* Supporting Copy */}
              <p 
                className="opacity-0 animate-fade-in-up text-[14px] sm:text-[15px] text-silver font-light leading-[1.6] max-w-[480px] mb-8"
                style={{ animationDelay: "500ms" }}
              >
                Premium automotive detailing and surface protection,<br className="hidden sm:block" />
                executed with precision in Chembur, Mumbai.
              </p>

              {/* CTAs */}
              <div 
                className="opacity-0 animate-fade-in-up flex flex-col sm:flex-row items-start sm:items-center gap-6"
                style={{ animationDelay: "700ms" }}
              >
                <Button variant="consultation" />
                <Button variant="text" href="/showroom">
                  Explore Our Work
                </Button>
              </div>
            </div>
            
          </Container>

          {/* Bottom Metadata Frame */}
          <div 
            className="absolute bottom-20 md:bottom-8 left-5 sm:left-8 md:left-12 lg:left-16 xl:left-20 right-5 sm:right-8 md:right-12 lg:right-16 xl:right-20 opacity-0 animate-fade-in-up flex justify-between items-center z-10"
            style={{ animationDelay: "900ms" }}
          >
            <div className="flex items-center gap-3 shrink-0">
              <MapPin className="w-4 h-4 text-orange-brand" />
              <span className="text-[10px] font-mono text-silver tracking-[0.2em] uppercase">
                Chembur &bull; Mumbai
              </span>
            </div>
            
            {/* Thin Connecting Line */}
            <div className="hidden md:block flex-grow mx-8 h-[1px] bg-white/5" />
            
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[10px] font-mono text-muted-silver tracking-[0.2em] uppercase">
                Scroll to discover
              </span>
              <ArrowDown className="w-3.5 h-3.5 text-orange-brand animate-bounce" />
            </div>
          </div>
        </section>
        
        {/* Stats / Trust Section */}
        <section className="relative w-full bg-[#0d0d0e] border-t border-white/5 py-14 md:py-[clamp(80px,8vw,140px)]">
          <Container>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-y-8 md:gap-y-0 md:divide-x divide-white/[0.08] text-center w-full">
              
              {/* Stat 1 */}
              <div className="flex flex-col items-center justify-center py-10 md:py-0 px-4">
                <span className="font-display font-medium text-soft-white mb-4" style={{ fontSize: "clamp(44px, 4vw, 72px)", lineHeight: "1" }}>
                  <AnimatedCounter end={4000} suffix="+" />
                </span>
                <span className="text-[13px] md:text-[14px] font-semibold uppercase tracking-[0.15em] text-orange-brand leading-[1.5]">
                  Vehicles<br />Detailed
                </span>
              </div>

              {/* Stat 2 */}
              <div className="flex flex-col items-center justify-center py-10 md:py-0 px-4">
                <span className="font-display font-medium text-soft-white mb-4" style={{ fontSize: "clamp(44px, 4vw, 72px)", lineHeight: "1" }}>
                  <AnimatedCounter end={9} suffix="+" />
                </span>
                <span className="text-[13px] md:text-[14px] font-semibold uppercase tracking-[0.15em] text-orange-brand leading-[1.5]">
                  Years<br />Experience
                </span>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col items-center justify-center py-10 md:py-0 px-4">
                <span className="font-display font-medium text-soft-white mb-4" style={{ fontSize: "clamp(44px, 4vw, 72px)", lineHeight: "1" }}>
                  <AnimatedCounter end={100} suffix="%" />
                </span>
                <span className="text-[13px] md:text-[14px] font-semibold uppercase tracking-[0.15em] text-orange-brand leading-[1.5]">
                  Paint<br />Correction
                </span>
              </div>

              {/* Stat 4 */}
              <div className="flex flex-col items-center justify-center py-10 md:py-0 px-4">
                <span className="font-display font-medium text-soft-white mb-4" style={{ fontSize: "clamp(44px, 4vw, 72px)", lineHeight: "1" }}>
                  <AnimatedCounter end={0} stringValue="Zero" />
                </span>
                <span className="text-[13px] md:text-[14px] font-semibold uppercase tracking-[0.15em] text-orange-brand leading-[1.5] mb-2">
                  Fake<br />Warranties
                </span>
                <span className="text-[11px] font-mono text-muted-silver tracking-[0.2em] uppercase">
                  No gimmicks.
                </span>
              </div>

              {/* Stat 5 */}
              <div className="flex flex-col items-center justify-center py-10 md:py-0 px-4">
                <span className="font-display font-medium text-soft-white mb-4" style={{ fontSize: "clamp(44px, 4vw, 72px)", lineHeight: "1" }}>
                  <AnimatedCounter end={4.8} decimals={1} />
                </span>
                <span className="text-[13px] md:text-[14px] font-semibold uppercase tracking-[0.15em] text-orange-brand leading-[1.5] mb-3">
                  Google<br />Rating
                </span>
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-brand fill-gold-brand" />
                  ))}
                </div>
              </div>

            </div>
          </Container>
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
