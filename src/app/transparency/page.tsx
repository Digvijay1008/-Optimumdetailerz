import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ChevronRight, ShieldAlert, AlertTriangle, ShieldCheck, CheckCircle2, ArrowDown } from 'lucide-react';

import { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: "The Detailer's Truth | Honest PPF & Ceramic Guide — Optimum Detailerz",
  description: "Before you buy PPF or ceramic coating in Mumbai, learn what coatings cannot do, why paint prep matters, and how to spot inflated warranty claims.",
  alternates: {
    canonical: "/transparency",
  },
  openGraph: {
    title: "The Detailer's Truth | Honest PPF & Ceramic Guide — Optimum Detailerz",
    description: "Before you buy PPF or ceramic coating in Mumbai, learn what coatings cannot do, why paint prep matters, and how to spot inflated warranty claims.",
    url: "/transparency",
    images: [
      {
        url: "/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_3.jpg",
        width: 1200,
        height: 800,
        alt: "The Detailer's Truth — Optimum Detailerz Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Detailer's Truth | Honest PPF & Ceramic Guide — Optimum Detailerz",
    description: "Honest guide to PPF, ceramic coatings, and paint preparation in Mumbai.",
    images: ["/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_3.jpg"],
  },
};

export default function TransparencyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-orange-brand/30 selection:text-orange-brand">
      <JsonLd
        data={[
          buildWebPageSchema({
            name: "The Detailer's Truth — Protection Transparency Guide",
            description:
              "Editorial guide on realistic PPF and ceramic coating expectations, paint preparation, and spotting inflated detailing claims in Mumbai.",
            path: "/transparency",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "The Detailer's Truth", path: "/transparency" },
          ]),
        ]}
      />
      <Navbar />

      <main className="flex-grow pt-[var(--nav-offset)] pb-20">
        
        {/* 01 — EDITORIAL HERO */}
        <section className="relative w-full min-h-[70vh] flex items-end pb-24 lg:pb-32 overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_3.jpg"
              alt="Optimum Detailerz - The Detailer's Truth"
              fill
              className="object-cover opacity-30 saturate-50 contrast-125"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/40 to-transparent" />
          </div>

          <Container className="relative z-10 w-full">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-orange-brand/30 bg-orange-brand/10 rounded-full">
                <span className="w-2 h-2 rounded-full bg-orange-brand animate-pulse" />
                <span className="text-sm font-medium tracking-widest text-orange-brand uppercase">The Detailer's Truth</span>
              </div>
              
              <h1 className="font-display font-bold tracking-tight text-hero-editorial text-white">
                Before you protect your car,<br />
                <span className="text-white/60">know what you're paying for.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-white/70 max-w-2xl font-light leading-relaxed pt-4 border-l-2 border-orange-brand pl-6">
                No jargon. No inflated promises. No unnecessary packages.
                Just what we believe every car owner should understand before choosing protection.
              </p>
            </div>
          </Container>
        </section>

        {/* 02 — MANIFESTO */}
        <section className="py-24 lg:py-32 bg-obsidian relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-brand/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          
          <Container>
            <div className="max-w-4xl mx-auto text-center space-y-12">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                "A luxury workshop without integrity is just an expensive showroom for deception."
              </h2>
              <div className="w-16 h-px bg-orange-brand mx-auto" />
              <p className="text-xl md:text-2xl text-white/70 font-light leading-relaxed">
                The ideology of Optimum Detailerz has never been about earning filthy amounts of generational wealth. Our beloved customers' cars are not guinea pigs for us to experiment on. We believe in transparency, ethics, and accountability—expected, not requested.
              </p>
            </div>
          </Container>
        </section>

        {/* 03 — THE THINGS WORTH KNOWING */}
        <section className="py-24 bg-white/5 border-y border-white/10">
          <Container>
            <div className="space-y-24">
              
              {/* Chapter 1 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                <div className="lg:col-span-3">
                  <span className="text-6xl lg:text-8xl font-bold text-white/5 tracking-tighter">01</span>
                </div>
                <div className="lg:col-span-9 space-y-6 pt-4 lg:pt-8">
                  <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight uppercase">
                    A warranty is only as good as who honors it.
                  </h3>
                  <p className="text-lg text-white/70 font-light leading-relaxed max-w-3xl">
                    A "10-year warranty" certificate means absolutely nothing if the manufacturer rejects valid claims when the film inevitably yellows, cracks, or delaminates. We have seen premium brands deny scientific inspection and prioritize sales figures over post-mortem analysis. When a product fails within its warranty period, you need an installer who will fight for you, not a manufacturer who hides behind technicalities.
                  </p>
                </div>
              </div>

              <div className="w-full h-px bg-white/10" />

              {/* Chapter 2 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                <div className="lg:col-span-3">
                  <span className="text-6xl lg:text-8xl font-bold text-white/5 tracking-tighter">02</span>
                </div>
                <div className="lg:col-span-9 space-y-6 pt-4 lg:pt-8">
                  <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight uppercase">
                    The product matters.<br />The installer matters more.
                  </h3>
                  <p className="text-lg text-white/70 font-light leading-relaxed max-w-3xl">
                    A global brand name does not guarantee a flawless outcome. The detailer stands directly between you and the manufacturer. The preparation, the environment, the technique, and the integrity to refuse a sub-par batch of film is entirely on the installer. We have discontinued offering globally recognized niche brands simply because their local leadership lacked the ethics and accountability we demand for our customers.
                  </p>
                </div>
              </div>

              <div className="w-full h-px bg-white/10" />

              {/* Chapter 3 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                <div className="lg:col-span-3">
                  <span className="text-6xl lg:text-8xl font-bold text-white/5 tracking-tighter">03</span>
                </div>
                <div className="lg:col-span-9 space-y-6 pt-4 lg:pt-8">
                  <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight uppercase">
                    A coating doesn't fix bad paint.
                  </h3>
                  <p className="text-lg text-white/70 font-light leading-relaxed max-w-3xl">
                    Ceramic and graphene coatings are sacrificial layers of protection. They enhance gloss, make maintenance easier, and protect against environmental fallout. They do not hide swirl marks, deep scratches, or poorly maintained clear coats. If someone tries to sell you a ceramic coating without mandating comprehensive paint correction first, they are selling you a shiny bandage over a wound.
                  </p>
                </div>
              </div>

            </div>
          </Container>
        </section>

        {/* 04 — CLAIM VS REALITY */}
        <section className="py-24 lg:py-32">
          <Container>
            <div className="mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-white uppercase">Claim / Reality</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {/* Item 1 */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-white/50">
                    <ShieldAlert className="w-5 h-5" />
                    <span className="text-sm font-bold tracking-widest uppercase">The Claim</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white">"A premium brand guarantees a premium warranty experience."</h4>
                </div>
                <div className="w-12 h-px bg-white/20" />
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-orange-brand">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-bold tracking-widest uppercase">The Reality</span>
                  </div>
                  <p className="text-white/70 font-light leading-relaxed">
                    When films fail prematurely, manufacturers sometimes offer inferior replacement products or reject claims entirely to protect their margins. Your warranty experience relies almost entirely on your detailer's willingness to advocate for you.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-white/50">
                    <ShieldAlert className="w-5 h-5" />
                    <span className="text-sm font-bold tracking-widest uppercase">The Claim</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white">"10-Year Permanent Protection."</h4>
                </div>
                <div className="w-12 h-px bg-white/20" />
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-orange-brand">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-bold tracking-widest uppercase">The Reality</span>
                  </div>
                  <p className="text-white/70 font-light leading-relaxed">
                    Nothing is permanent. All films age over time due to UV exposure, environmental fallout, and maintenance habits. Yellowing, bubbling, and cracking can happen even with the best films. Protect your car, but manage your expectations.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 05 — DOCUMENTED STORIES */}
        <section className="py-24 lg:py-32 bg-white/5 border-y border-white/10">
          <Container>
            <div className="mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-white uppercase">From Experience.</h2>
              <p className="text-white/60 font-light mt-4 max-w-2xl">
                Real situations that shaped our philosophy and why we enforce strict accountability for the brands we choose to carry.
              </p>
            </div>

            <div className="space-y-16 lg:space-y-24">
              
              {/* Case 1 */}
              <div className="bg-obsidian border border-white/10 p-8 lg:p-12 space-y-8">
                <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Case 01: The Warranty Downgrade</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
                  <div className="space-y-8">
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold tracking-widest text-orange-brand uppercase">What Happened</h4>
                      <p className="text-white/70 font-light leading-relaxed">
                        A premium PPF installed on a BMW X5 required a warranty replacement due to yellowing. The manufacturer approved the claim but supplied an inferior, significantly cheaper film line as the replacement, without formally notifying the customer of the product swap.
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold tracking-widest text-orange-brand uppercase">What We Observed</h4>
                      <p className="text-white/70 font-light leading-relaxed">
                        A severe lack of transparency from the brand's local management. A price difference of tens of thousands of rupees was pocketed at the brand level, and the replacement took months of unnecessary delays and follow-ups.
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-8">
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold tracking-widest text-orange-brand uppercase">What We Learned</h4>
                      <p className="text-white/70 font-light leading-relaxed">
                        A detailer must relentlessly audit warranty replacements. We intercepted the inferior film and fought the management so our customer wouldn't be shortchanged.
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold tracking-widest text-orange-brand uppercase">What Owners Should Know</h4>
                      <p className="text-white/70 font-light leading-relaxed">
                        Never assume a warranty claim means you get an exact, like-for-like replacement. Always verify the tier and specification of the replacement film with your installer.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Case 2 */}
              <div className="bg-obsidian border border-white/10 p-8 lg:p-12 space-y-8">
                <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Case 02: The Blanket Rejection</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
                  <div className="space-y-8">
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold tracking-widest text-orange-brand uppercase">What Happened</h4>
                      <p className="text-white/70 font-light leading-relaxed">
                        A customer's vehicle exhibited severe film yellowing well within the brand's 5-year warranty period. Despite overwhelming evidence, the manufacturer's CEO rejected the claim entirely.
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold tracking-widest text-orange-brand uppercase">What We Observed</h4>
                      <p className="text-white/70 font-light leading-relaxed">
                        No post-mortem analysis was conducted in a scientific manner. The rejection was handled unprofessionally, indicating that sales figures were prioritized over honoring established warranties.
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-8">
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold tracking-widest text-orange-brand uppercase">What We Learned</h4>
                      <p className="text-white/70 font-light leading-relaxed">
                        When the duty to the customer is neglected, it ceases to be a business matter and becomes a question of moral accountability. We discontinued our partnership with the brand to protect future customers.
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold tracking-widest text-orange-brand uppercase">What Owners Should Know</h4>
                      <p className="text-white/70 font-light leading-relaxed">
                        If a manufacturer walks away, you are left completely unprotected unless you have a detailer who is willing to sever ties and lose money rather than compromise on integrity.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </Container>
        </section>

        {/* 06 — HOW OPTIMUM RECOMMENDS A SERVICE */}
        <section className="py-24 lg:py-32">
          <Container>
            <div className="max-w-4xl mx-auto text-center space-y-16">
              
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-white uppercase">How We Recommend A Service</h2>
                <p className="text-xl text-white/70 font-light">
                  The service should follow the car. Not the sales target.
                </p>
              </div>

              <div className="flex flex-col items-center justify-center space-y-6 text-lg font-light tracking-widest text-white/60 uppercase">
                <span className="text-white font-medium">Your Car</span>
                <ArrowDown className="w-5 h-5 text-orange-brand" />
                <span className="text-white font-medium">Current Paint Condition</span>
                <ArrowDown className="w-5 h-5 text-orange-brand" />
                <span className="text-white font-medium">How You Use It</span>
                <ArrowDown className="w-5 h-5 text-orange-brand" />
                <span className="text-white font-medium">What You Expect</span>
                <ArrowDown className="w-5 h-5 text-orange-brand" />
                <span className="text-orange-brand font-bold">Recommendation</span>
              </div>

            </div>
          </Container>
        </section>

        {/* 07 — WHAT WE WILL TELL YOU */}
        <section className="py-24 bg-white/5 border-y border-white/10">
          <Container>
            <div className="max-w-4xl mx-auto text-center space-y-16">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                <div className="p-8 border-l-2 border-white/20">
                  <p className="text-xl text-white font-light leading-relaxed">
                    If correction is unnecessary,<br />
                    <span className="font-bold">we'll tell you.</span>
                  </p>
                </div>
                
                <div className="p-8 border-l-2 border-white/20">
                  <p className="text-xl text-white font-light leading-relaxed">
                    If a coating is enough,<br />
                    <span className="font-bold">we'll tell you.</span>
                  </p>
                </div>
                
                <div className="p-8 border-l-2 border-white/20 md:ml-12">
                  <p className="text-xl text-white font-light leading-relaxed">
                    If PPF makes sense,<br />
                    <span className="font-bold">we'll explain why.</span>
                  </p>
                </div>
                
                <div className="p-8 border-l-2 border-white/20 md:ml-12">
                  <p className="text-xl text-white font-light leading-relaxed">
                    If your expectations are unrealistic,<br />
                    <span className="font-bold">we'll tell you that too.</span>
                  </p>
                </div>
              </div>

            </div>
          </Container>
        </section>

        {/* 08 — SERVICES BRIDGE */}
        <section className="py-24">
          <Container>
            <div className="flex flex-col md:flex-row items-center justify-between p-8 lg:p-12 bg-obsidian border border-white/10">
              <div className="space-y-4 mb-8 md:mb-0">
                <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Understand The Options.</h2>
                <div className="flex flex-wrap gap-4 text-sm font-medium tracking-widest text-white/50 uppercase">
                  <Link href="/services/ppf" className="hover:text-orange-brand transition-colors">PPF</Link>
                  <span>/</span>
                  <Link href="/services/ceramic-coating" className="hover:text-orange-brand transition-colors">Coatings</Link>
                  <span>/</span>
                  <Link href="/services#paint-correction" className="hover:text-orange-brand transition-colors">Paint Correction</Link>
                  <span>/</span>
                  <Link href="/services#detailing" className="hover:text-orange-brand transition-colors">Detailing</Link>
                </div>
              </div>
              
              <Button variant="secondary" href="/services">
                Explore Services
              </Button>
            </div>
          </Container>
        </section>

        {/* 09 — FINAL CTA */}
        <section className="py-24 lg:py-32 bg-white/5 border-t border-white/10 text-center">
          <Container>
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">
                  Start with a conversation.<br />Not a package.
                </h2>
                <p className="text-xl text-white/70 font-light leading-relaxed">
                  Tell us what you drive and what you're trying to protect. We'll help you understand what makes sense.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button variant="consultation" className="w-full sm:w-auto" />
                <Button variant="secondary" href="https://wa.me/919795699699" className="w-full sm:w-auto" icon={false}>
                  WhatsApp Optimum
                </Button>
              </div>
            </div>
          </Container>
        </section>

      </main>
    </div>
  );
}
