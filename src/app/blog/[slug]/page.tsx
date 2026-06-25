import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { mockPosts } from "../posts";
import { ArrowLeft, Calendar, Clock, User, Tag, ShieldAlert } from "lucide-react";
import Button from "@/components/ui/Button";

export async function generateStaticParams() {
  return mockPosts.map((post) => ({
    slug: post.slug,
  }));
}

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = params;
  const post = mockPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Get related posts (excluding current post)
  const relatedPosts = mockPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      <Navbar />

      <main className="flex-grow py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back button */}
          <div className="mb-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-text-light-muted dark:text-text-dark-muted hover:text-primary dark:hover:text-accent font-semibold transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Blog List
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Article Body (8 cols) */}
            <article className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Category, Date, Read Time */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-text-light-muted dark:text-text-dark-muted border-b border-border-light dark:border-border-dark pb-4">
                <span className="px-2.5 py-0.5 rounded bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {post.readTime}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark leading-snug">
                {post.title}
              </h1>

              {/* Author metadata panel */}
              <div className="flex items-center gap-3.5 bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/60 shadow-sm">
                <div className="h-10 w-10 rounded-full bg-primary/15 text-primary dark:bg-accent/15 dark:text-accent flex items-center justify-center font-bold text-sm">
                  {post.author.avatarInitials}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-text-light dark:text-text-dark">
                    {post.author.name}
                  </span>
                  <span className="text-xs text-text-light-muted dark:text-text-dark-muted font-normal">
                    {post.author.role} &middot; Technical Staff
                  </span>
                </div>
              </div>

              {/* Excerpt block */}
              <p className="text-lg text-text-light dark:text-text-dark font-medium leading-relaxed italic border-l-4 border-primary dark:border-accent pl-4 py-1.5 bg-slate-50/50 dark:bg-slate-900/10">
                "{post.excerpt}"
              </p>

              {/* Paragraphs body */}
              <div className="space-y-6 text-text-light-muted dark:text-text-dark-muted text-base leading-relaxed font-normal">
                {post.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Tags section */}
              <div className="flex flex-wrap gap-2 pt-6 border-t border-border-light dark:border-border-dark mt-6">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-text-light-muted dark:text-text-dark-muted mr-2">
                  <Tag className="h-4 w-4" /> Tags:
                </div>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-semibold rounded bg-slate-100 dark:bg-slate-800 text-slate-655 dark:text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>

            {/* Right Column: Sidebar (4 cols) */}
            <aside className="lg:col-span-4 flex flex-col gap-8">
              
              {/* Related posts card */}
              <div className="bg-slate-50 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 shadow-sm flex flex-col gap-4">
                <h3 className="font-extrabold text-sm text-text-light dark:text-text-dark uppercase tracking-wider pb-2.5 border-b border-border-light dark:border-border-dark">
                  Related Articles
                </h3>
                <div className="space-y-4 divide-y divide-border-light/50 dark:divide-border-dark/50">
                  {relatedPosts.map((rel, idx) => (
                    <div key={rel.slug} className={`flex flex-col gap-1 ${idx > 0 ? "pt-4" : ""}`}>
                      <span className="text-[10px] font-bold text-primary dark:text-accent uppercase tracking-wider">
                        {rel.category}
                      </span>
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="font-bold text-sm text-text-light dark:text-text-dark hover:text-primary dark:hover:text-accent transition-colors duration-200 line-clamp-2 leading-snug"
                      >
                        {rel.title}
                      </Link>
                      <span className="text-[10px] text-text-light-muted dark:text-text-dark-muted mt-1 font-normal">
                        {rel.readTime}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support/Quote sidebar banner */}
              <div className="bg-gradient-to-tr from-primary to-secondary p-6 rounded-2xl text-white shadow-lg flex flex-col gap-4">
                <h3 className="font-bold text-lg leading-snug">
                  Need a Scalable Architecture for Your Business?
                </h3>
                <p className="text-xs leading-relaxed text-slate-100/90 font-normal">
                  Our consulting team designs custom software products aligned with strict security and high-speed core web vitals. Let's schedule a call.
                </p>
                <Link href="/#contact" className="w-full">
                  <Button variant="accent" size="sm" className="w-full text-slate-950 font-bold bg-white text-primary hover:bg-slate-100 shadow-md">
                    Schedule Free Consultation
                  </Button>
                </Link>
              </div>

            </aside>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
