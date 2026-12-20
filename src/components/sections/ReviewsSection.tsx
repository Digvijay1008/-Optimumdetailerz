'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '../ui/Container';
import { Star, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    id: 1,
    name: 'Nikhil Somani',
    date: '3 years ago',
    text: "If you love your cars like I do - Amol is a person you can trust your car with... My X3 looked better than it did out of the showroom.",
  },
  {
    id: 2,
    name: 'Shashank Shinde',
    date: '3 years ago',
    text: "Car enthusiasts, folks with OCD about the way your beloved car looks, you have arrived at the right place!... Absolutely honest, with unmatched passion.",
  },
  {
    id: 3,
    name: 'Ajay Jangid',
    date: '3 weeks ago',
    text: "Got my Kia Seltos detailed and PPF'ed... They did an excellent job. Followed by PPF also got maintenance job done... Mr. Amol came to the rescue.",
  },
  {
    id: 4,
    name: 'Jaxy Paul',
    date: '2 years ago',
    text: "Very professional detailing / PPF services with perfection and a personal touch. No one can give this kind of detailing and PPF finish in the nearby areas.",
  },
  {
    id: 5,
    name: 'Butchi Satuluri',
    date: '4 years ago',
    text: "I did stek shield ppf for my Jeep compass at optimum detailerz... Mr.Amol is very transparent and very helpful.",
  },
  {
    id: 6,
    name: 'Dr. Yogesh Tandel',
    date: '7 years ago',
    text: "Best car detailers in Mumbai... Even after two years of detailing my car is still shining... Thanks to dedicate team of Amol.",
  },
];

const GOOGLE_URL =
  'https://www.google.com/maps/place/Optimum+Detailerz/@19.0315175,72.8847891,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c8a5b2f8acb1:0xade4348369aef177!8m2!3d19.0315175!4d72.887364!16s%2Fg%2F11clt18wvr';

export function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const maxIndex = REVIEWS.length - 3;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx: gsap.Context | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        ctx = gsap.context(() => {
          const header = el.querySelector('[data-reviews-header]');
          const cards = el.querySelectorAll('[data-review-card]');

          if (header) {
            gsap.fromTo(
              header,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              }
            );
          }

          if (cards.length > 0) {
            gsap.fromTo(
              cards,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              }
            );
          }
        }, el);
      },
      { rootMargin: '120px 0px', threshold: 0.05 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative w-full bg-[#090A0B] py-16 md:py-24 lg:py-[clamp(88px,8vw,136px)] overflow-hidden border-t border-white/10"
    >
      <Container className="px-4 sm:px-6 md:px-8">
        {/* Header & Google Rating Panel */}
        <div
          data-reviews-header
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12 mb-10 md:mb-12"
        >
          {/* Left: Headline */}
          <div className="flex flex-col items-start max-w-[600px]">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D99036] mb-3.5">
              Why Owners Trust Optimum
            </span>
            <h2 className="font-display font-normal text-[#F7F7F5] leading-[1.08] mb-4 text-[clamp(34px,4.8vw,62px)] tracking-tight text-balance">
              Trust isn't claimed.
              <br />
              <span className="text-[#D99036]">It's earned.</span>
            </h2>
            <p className="text-[15px] md:text-[16px] text-[#A7A7A7] font-light leading-[1.7]">
              Real experiences from owners who trusted us
              <br className="hidden md:block" /> with something they care about.
            </p>
          </div>

          {/* Right: Google Stats Card with Multicolor G Logo */}
          <div className="flex flex-col items-start sm:flex-row sm:items-center lg:flex-col lg:items-end justify-between gap-4 bg-[#151719] p-6 md:p-7 rounded-[2px] border border-white/10 w-full lg:w-auto lg:min-w-[300px]">
            <div className="flex items-center gap-3.5">
              <svg
                viewBox="0 0 24 24"
                aria-label="Google"
                className="w-7 h-7 shrink-0"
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
              <div className="flex items-baseline gap-2.5">
                <span className="text-[36px] md:text-[42px] font-display font-medium text-[#F7F7F5] leading-none">
                  4.8
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 text-[#D99036] fill-[#D99036]"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden lg:block w-full h-[1px] bg-white/10" />

            <div className="flex items-center gap-2 lg:justify-end">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#D99036]">
                82 Verified Reviews
              </span>
              <span className="text-[11px] text-[#A7A7A7]">· Google</span>
            </div>
          </div>
        </div>

        {/* Carousel Area (Manual Navigation Only — No Auto-Rotation) */}
        <div className="relative w-full">
          {/* Desktop Controls */}
          <div className="hidden lg:flex items-center justify-end mb-5">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous reviews"
                className="w-10 h-10 rounded-full border border-[#F7F7F5]/20 flex items-center justify-center bg-[#151719] hover:border-[#D99036] hover:text-[#D99036] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] transition-colors group"
              >
                <ChevronLeft className="w-4 h-4 text-[#F7F7F5] group-hover:text-[#D99036] transition-colors" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next reviews"
                className="w-10 h-10 rounded-full border border-[#F7F7F5]/20 flex items-center justify-center bg-[#151719] hover:border-[#D99036] hover:text-[#D99036] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99036] transition-colors group"
              >
                <ChevronRight className="w-4 h-4 text-[#F7F7F5] group-hover:text-[#D99036] transition-colors" />
              </button>
            </div>
          </div>

          {/* Mobile Swipe Cue */}
          <div className="flex items-center justify-between lg:hidden mb-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A7A7A7]">
              Swipe owner reviews →
            </span>
            <span className="text-[10px] font-mono text-[#A7A7A7]/70">
              {REVIEWS.length} REVIEWS
            </span>
          </div>

          {/* Cards Container */}
          <div className="overflow-hidden">
            {/* Desktop Track */}
            <div
              className="hidden lg:flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
            >
              {REVIEWS.map((review) => (
                <div
                  key={review.id}
                  data-review-card
                  className="w-[33.333%] shrink-0 px-2.5"
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>

            {/* Mobile/Tablet Track (Touch Horizontal Snap-Scroll) */}
            <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 hide-scrollbar sm:mx-0 sm:px-0">
              {REVIEWS.map((review) => (
                <div
                  key={review.id}
                  data-review-card
                  className="w-[82vw] sm:w-[340px] shrink-0 snap-center"
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Connected Google Review CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 mt-10 md:mt-12 pt-8 border-t border-white/10">
          <a
            href={GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 border border-[#F7F7F5]/25 bg-transparent px-7 h-[48px] rounded-full hover:border-[#D99036] hover:bg-[#D99036] text-[#F7F7F5] hover:text-[#090A0B] transition-colors duration-300"
          >
            <span className="text-[11px] md:text-[12px] font-bold uppercase tracking-[0.15em]">
              View All Reviews on Google
            </span>
            <ArrowRight className="w-4 h-4 text-[#D99036] group-hover:text-[#090A0B] group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href={GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 min-h-[44px] text-[11px] font-bold uppercase tracking-[0.14em] text-[#A7A7A7] hover:text-[#BD762D] transition-colors border-b border-white/15 hover:border-[#D99036] pb-1"
          >
            Write a Google Review
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </Container>
    </section>
  );
}

function ReviewCard({ review }: { review: (typeof REVIEWS)[0] }) {
  const initials = review.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <article className="h-full bg-[#151719] border border-white/10 rounded-[2px] p-7 md:p-8 flex flex-col hover:border-[#D99036]/45 transition-colors duration-300">
      {/* 5-Star Rating */}
      <div role="img" aria-label="5 out of 5 stars" className="flex items-center gap-1 mb-6">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className="w-4 h-4 text-[#D99036] fill-[#D99036]" />
        ))}
      </div>

      {/* Review Quote */}
      <p className="text-[15px] text-[#F7F7F5]/90 font-light leading-[1.75] mb-8 flex-grow">
        &ldquo;{review.text}&rdquo;
      </p>

      {/* Author Row */}
      <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-5 mt-auto">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-[14px] font-medium text-[#F7F7F5] tracking-wide truncate">
            {review.name}
          </span>
          <span className="text-[12px] text-[#A7A7A7] font-light flex items-center gap-2">
            <span>Google Review</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>{review.date}</span>
          </span>
        </div>

        <div className="w-9 h-9 rounded-full bg-[#090A0B] border border-white/15 flex items-center justify-center shrink-0">
          <span className="text-[11px] font-mono font-semibold text-[#D99036] tracking-wider">
            {initials}
          </span>
        </div>
      </div>
    </article>
  );
}
