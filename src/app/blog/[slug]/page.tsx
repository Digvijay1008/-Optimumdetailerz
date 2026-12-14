import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildArticleSchema, buildBreadcrumbSchema } from '@/lib/seo';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blog';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.seoTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.metaDescription,
      url: `/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 800,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.metaDescription,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-soft-white selection:bg-orange-brand/30 selection:text-orange-brand">
      <JsonLd
        data={[
          buildArticleSchema({
            headline: post.title,
            description: post.metaDescription,
            path: `/blog/${post.slug}`,
            image: post.coverImage,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Journal', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <Navbar />

      <main className="flex-grow pt-[calc(var(--nav-offset)+1.5rem)] pb-24">
        <Container className="px-4 sm:px-6 md:px-8">
          <article className="max-w-3xl mx-auto">
            {/* Back link */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-silver hover:text-orange-brand transition-colors mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Journal
            </Link>

            {/* Category & E-E-A-T Byline */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.15em] text-muted-silver mb-5">
              <span className="text-orange-brand font-bold">{post.category}</span>
              <span>·</span>
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>

            {/* H1 */}
            <h1 className="font-display font-medium text-[32px] sm:text-[42px] md:text-[48px] text-soft-white leading-[1.1] tracking-tight mb-6">
              {post.title}
            </h1>

            {/* Author / Studio Verification Bar (Who / How / Why E-E-A-T) */}
            <div className="flex items-center gap-3 py-4 px-5 bg-carbon/50 border border-white/8 rounded-[4px] mb-8">
              <ShieldCheck className="w-5 h-5 text-gold-brand shrink-0" />
              <div className="text-[13px] text-silver font-light">
                Written by <strong className="text-soft-white font-medium">Optimum Detailerz Studio Team</strong> · Chembur East, Mumbai · Based on in-bay inspection &amp; studio installs
              </div>
            </div>

            {/* Featured Cover */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-white/10 bg-carbon mb-10">
              <Image
                src={decodeURIComponent(post.coverImage)}
                alt={post.coverAlt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover object-center"
                priority
              />
            </div>

            {/* AEO Quick Answer Block (Front-loaded for AI Overviews & buyers) */}
            <div className="bg-elevated/80 border-l-2 border-orange-brand p-6 md:p-7 rounded-r-[4px] mb-10">
              <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-orange-brand mb-2">
                Direct Answer
              </span>
              <p className="text-[15px] md:text-[16px] text-soft-white leading-relaxed font-light">
                {post.quickAnswer}
              </p>
            </div>

            {/* Table of Contents */}
            <nav
              aria-label="Article sections"
              className="bg-carbon/30 border border-white/8 rounded-[4px] p-5 mb-12"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-silver mb-3">
                In This Guide
              </p>
              <ul className="space-y-2">
                {post.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[14px] text-silver hover:text-orange-brand transition-colors"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Body Sections */}
            <div className="space-y-12">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2 className="font-display text-[24px] md:text-[30px] text-soft-white leading-[1.2] tracking-tight mb-4">
                    {section.heading}
                  </h2>

                  <div className="space-y-4">
                    {section.paragraphs.map((para, i) => (
                      <p
                        key={i}
                        className="text-[15px] md:text-[16px] text-silver font-light leading-[1.8]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {section.bullets && (
                    <ul className="mt-6 space-y-3 border-l border-white/10 pl-5">
                      {section.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-[14px] md:text-[15px] text-silver font-light leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-orange-brand shrink-0 mt-1" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="mt-8 overflow-x-auto border border-white/10 bg-carbon/30 rounded-[4px]">
                      <table className="w-full text-left border-collapse">
                        <caption className="sr-only">{section.table.caption}</caption>
                        <thead>
                          <tr className="border-b border-white/10 bg-elevated/60">
                            {section.table.headers.map((header, idx) => (
                              <th
                                key={header}
                                scope="col"
                                className={`py-3.5 px-4 text-[11px] font-bold uppercase tracking-[0.16em] ${
                                  idx === 0
                                    ? 'text-muted-silver'
                                    : idx === 1
                                    ? 'text-orange-brand'
                                    : 'text-gold-brand'
                                }`}
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-[14px]">
                          {section.table.rows.map((row) => (
                            <tr key={row[0]}>
                              <th
                                scope="row"
                                className="py-3.5 px-4 font-medium text-soft-white"
                              >
                                {row[0]}
                              </th>
                              <td className="py-3.5 px-4 text-silver font-light">
                                {row[1]}
                              </td>
                              <td className="py-3.5 px-4 text-silver font-light">
                                {row[2]}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* FAQs */}
            {post.faqs.length > 0 && (
              <section className="mt-14 pt-10 border-t border-white/10">
                <h2 className="font-display text-[24px] md:text-[28px] text-soft-white mb-6">
                  Common Questions
                </h2>
                <div className="space-y-4">
                  {post.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="bg-carbon/40 border border-white/8 rounded-[4px] p-5 md:p-6"
                    >
                      <h3 className="font-display text-[17px] text-soft-white mb-2">
                        {faq.q}
                      </h3>
                      <p className="text-[14px] md:text-[15px] text-silver font-light leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Contextual Internal Links + Consultation CTA */}
            <div className="mt-14 p-6 md:p-8 bg-elevated/50 border border-white/10 rounded-[4px]">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold-brand mb-3">
                Explore Studio Services in Mumbai
              </span>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <Link
                  href={post.primaryServiceLink.href}
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-soft-white hover:text-orange-brand transition-colors"
                >
                  {post.primaryServiceLink.label}
                  <ArrowRight className="w-4 h-4 text-orange-brand" />
                </Link>
                <Link
                  href={post.secondaryServiceLink.href}
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-silver hover:text-orange-brand transition-colors"
                >
                  {post.secondaryServiceLink.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <Button variant="consultation" />
            </div>

            {/* Related Articles */}
            {relatedPosts.length > 0 && (
              <section className="mt-16 pt-10 border-t border-white/10">
                <h2 className="font-display text-[22px] text-soft-white mb-6">
                  More from the Journal
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="p-5 bg-carbon/30 border border-white/8 hover:border-orange-brand/40 rounded-[4px] transition-colors"
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-orange-brand mb-2">
                        {rel.category}
                      </span>
                      <h3 className="font-display text-[17px] text-soft-white leading-snug">
                        {rel.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>
        </Container>
      </main>
    </div>
  );
}
