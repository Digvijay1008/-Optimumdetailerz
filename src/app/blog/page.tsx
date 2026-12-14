import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { ArrowRight, Clock } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo';
import { BLOG_POSTS } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Car Detailing & PPF Journal Mumbai | Optimum Detailerz',
  description:
    'Truthful guides on Paint Protection Film (PPF), Ceramic Coating, Paint Correction, and Monsoon Car Care in Mumbai & Maharashtra.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Car Detailing & PPF Journal Mumbai | Optimum Detailerz',
    description:
      'Truthful guides on Paint Protection Film (PPF), Ceramic Coating, Paint Correction, and Monsoon Car Care in Mumbai & Maharashtra.',
    url: '/blog',
    images: [
      {
        url: '/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_3.jpg',
        width: 1200,
        height: 800,
        alt: 'Optimum Detailerz Mumbai Detailing Journal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Car Detailing & PPF Journal Mumbai | Optimum Detailerz',
    description:
      'Honest guides on PPF, ceramic coating, and car paint care in Mumbai.',
    images: [
      '/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_3.jpg',
    ],
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-orange-brand/30 selection:text-orange-brand">
      <JsonLd
        data={[
          buildWebPageSchema({
            type: 'CollectionPage',
            name: 'Optimum Detailerz Detailing & Protection Journal',
            description:
              'Evidence-led guides on PPF, Ceramic Coating, and car paint protection in Mumbai and Maharashtra.',
            path: '/blog',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Journal', path: '/blog' },
          ]),
        ]}
      />
      <Navbar />

      <main className="flex-grow pt-[calc(var(--nav-offset)+2rem)] pb-24">
        <Container className="px-4 sm:px-6 md:px-8">
          {/* Editorial Header */}
          <div className="max-w-3xl mb-14 md:mb-20">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-8 h-[1px] bg-orange-brand" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-brand">
                The Detailing Journal
              </span>
            </div>
            <h1 className="font-display font-medium text-[36px] sm:text-[48px] md:text-[58px] text-soft-white leading-[1.08] tracking-tight mb-5">
              Clear answers before you protect your car.
            </h1>
            <p className="text-[15px] md:text-[17px] text-silver font-light leading-relaxed max-w-2xl">
              Practical, studio-tested breakdowns of Paint Protection Film (PPF), ceramic coatings, and paint correction for Mumbai and Maharashtra driving conditions.
            </p>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col bg-carbon/40 border border-white/8 hover:border-orange-brand/40 rounded-[4px] overflow-hidden transition-colors duration-300"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-carbon">
                  <Image
                    src={decodeURIComponent(post.coverImage)}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-5 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-brand bg-obsidian/85 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-[2px]">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-col flex-grow p-6 md:p-8">
                  <div className="flex items-center gap-3 text-[11px] font-mono text-muted-silver mb-3">
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold-brand" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-display text-[22px] md:text-[26px] text-soft-white leading-[1.2] tracking-tight mb-3 group-hover:text-orange-brand transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-[14px] md:text-[15px] text-silver font-light leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-soft-white group-hover:text-orange-brand transition-colors">
                    Read Guide
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </main>
    </div>
  );
}
