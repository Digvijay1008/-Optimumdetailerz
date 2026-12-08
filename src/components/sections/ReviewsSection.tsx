'use client';

import React, { useState, useEffect } from 'react';
import { Container } from '../ui/Container';
import { Star, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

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
  }
];

export function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll logic
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1 >= REVIEWS.length - 2 ? 0 : prev + 1));
    }, 4000); // scrolls every 4 seconds
    
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1 >= REVIEWS.length - 2 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 3 : prev - 1));
  };

  const GOOGLE_URL = "https://www.google.com/maps/place/Optimum+Detailerz/@19.0315175,72.8847891,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c8a5b2f8acb1:0xade4348369aef177!8m2!3d19.0315175!4d72.887364!16s%2Fg%2F11clt18wvr";

  return (
    <section className="relative w-full bg-obsidian py-[clamp(100px,8vw,160px)] overflow-hidden border-t border-white/5">
      <Container className="px-6 md:px-8">
        
        {/* Header & Stats Split */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16 md:mb-24">
          
          {/* Left: Titles */}
          <div className="flex flex-col items-start max-w-[600px]">
            <span className="text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-orange-brand mb-6">
              Why Owners Trust Optimum
            </span>
            <h2 className="font-display font-normal text-soft-white leading-[1.1] mb-6 text-[clamp(44px,5vw,72px)] tracking-tight">
              Trust isn't claimed.<br />
              <span className="text-muted-silver">It's earned.</span>
            </h2>
            <p className="text-[15px] md:text-[17px] text-silver font-light leading-[1.7]">
              Real experiences from owners who trusted us<br className="hidden md:block" />
              with something they care about.
            </p>
          </div>

          {/* Right: Google Stats */}
          <div className="flex flex-col items-start lg:items-end bg-carbon/50 p-6 md:p-8 rounded-sm border border-white/5 min-w-[280px]">
            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 md:w-6 md:h-6 text-gold-brand fill-gold-brand" />
              ))}
            </div>
            <div className="flex items-end gap-3 mb-2">
              <span className="text-4xl md:text-5xl font-display text-soft-white leading-none">4.8</span>
              <span className="text-[13px] font-bold uppercase tracking-wider text-muted-silver pb-1">
                Google Rating
              </span>
            </div>
            <div className="w-full h-[1px] bg-white/5 my-4" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-brand">
              82 Verified Reviews
            </span>
          </div>

        </div>

        {/* Carousel Area */}
        <div 
          className="relative w-full mb-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          
          {/* Desktop Carousel Controls */}
          <div className="hidden lg:flex justify-end gap-4 mb-6">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-carbon/50 hover:bg-orange-brand hover:border-orange-brand transition-colors group"
            >
              <ChevronLeft className="w-5 h-5 text-soft-white group-hover:text-white transition-colors" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-carbon/50 hover:bg-orange-brand hover:border-orange-brand transition-colors group"
            >
              <ChevronRight className="w-5 h-5 text-soft-white group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Cards Container */}
          <div className="overflow-hidden">
            {/* Desktop Track (CSS Transform) */}
            <div 
              className="hidden lg:flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
            >
              {REVIEWS.map((review) => (
                <div key={review.id} className="w-[33.333%] shrink-0 px-3">
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>

            {/* Mobile/Tablet Track (Scroll Snap) */}
            <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory gap-6 pb-8 hide-scrollbar">
              {REVIEWS.map((review) => (
                <div key={review.id} className="w-[85vw] sm:w-[320px] shrink-0 snap-center">
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col items-center gap-10 mt-12 md:mt-20">
          
          {/* Primary CTA */}
          <a 
            href={GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 border border-white/10 bg-carbon px-8 py-5 rounded-sm hover:border-orange-brand transition-colors duration-500"
          >
            <span className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.15em] text-soft-white group-hover:text-orange-brand transition-colors">
              View All Reviews on Google
            </span>
            <ArrowRight className="w-4 h-4 text-soft-white group-hover:text-orange-brand group-hover:translate-x-1 transition-all" />
          </a>

          {/* Secondary CTA */}
          <div className="flex flex-col items-center gap-3">
            <span className="text-[13px] text-muted-silver font-light">
              Already visited Optimum? Share your experience.
            </span>
            <a 
              href={GOOGLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em] text-silver hover:text-soft-white transition-colors border-b border-white/10 hover:border-white pb-1"
            >
              Write a Google Review
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>

      </Container>
    </section>
  );
}

function ReviewCard({ review }: { review: typeof REVIEWS[0] }) {
  return (
    <div className="h-full bg-carbon/40 border border-white/5 rounded-sm p-8 md:p-10 flex flex-col hover:bg-carbon/60 transition-colors duration-500">
      
      {/* Stars */}
      <div className="flex items-center gap-1 mb-8">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className="w-4 h-4 text-gold-brand fill-gold-brand" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-[15px] md:text-[16px] text-silver font-light leading-[1.8] mb-12 flex-grow">
        "{review.text}"
      </p>

      {/* Author Details */}
      <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-auto">
        <div className="flex flex-col gap-1">
          <span className="text-[14px] font-medium text-soft-white tracking-wide">
            {review.name}
          </span>
          <span className="text-[12px] text-muted-silver font-light flex items-center gap-2">
            Google Review 
            <span className="w-1 h-1 rounded-full bg-white/10" /> 
            {review.date}
          </span>
        </div>
        
        {/* Initials Avatar */}
        <div className="w-10 h-10 rounded-full bg-obsidian border border-white/10 flex items-center justify-center shrink-0">
          <span className="text-[13px] font-bold text-muted-silver tracking-widest">
            {review.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
          </span>
        </div>
      </div>
      
    </div>
  );
}
