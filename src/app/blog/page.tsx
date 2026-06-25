"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardBody } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { mockPosts } from "./posts";
import { ArrowLeft, Clock, Calendar, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function BlogArchive() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Engineering", "Security", "Database"];

  const filteredPosts = filter === "All"
    ? mockPosts
    : mockPosts.filter((post) => post.category === filter);

  return (
    <div className="min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark transition-colors duration-300">
      <Navbar />
      
      <main className="flex-grow py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back button */}
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-light-muted dark:text-text-dark-muted hover:text-primary dark:hover:text-accent font-semibold transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>
          </div>

          {/* Heading */}
          <div className="mb-12 max-w-3xl">
            <span className="inline-block px-2.5 py-1 rounded bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent font-bold text-xs tracking-widest uppercase mb-4">
              Celestial Insights
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-text-light dark:text-text-dark">
              Technology Consulting & Software Blog
            </h1>
            <p className="text-lg text-text-light-muted dark:text-text-dark-muted mt-3.5 leading-relaxed font-normal">
              Technical checklists, architecture guides, and coding best practices written directly by our senior engineering consultants.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2 border-b border-border-light dark:border-border-dark pb-6 mb-10 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all duration-200 focus:outline-none ${
                  filter === cat
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-slate-50 border border-slate-200 text-text-light-muted hover:bg-slate-100 dark:bg-slate-900/60 dark:border-slate-800 dark:text-text-dark-muted dark:hover:bg-slate-850"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Card
                  glass={false}
                  glow={false}
                  className="flex flex-col h-full border-slate-200/60 dark:border-slate-800/80 hover:shadow-lg transition-all duration-300"
                >
                  <CardBody className="flex-grow flex flex-col justify-between gap-5 p-6">
                    {/* Top tags */}
                    <div className="flex justify-between items-center text-xs">
                      <span className="px-2.5 py-0.5 rounded-full font-bold bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-text-light-muted dark:text-text-dark-muted font-semibold">
                        <Clock className="h-3.5 w-3.5" /> {post.readTime}
                      </span>
                    </div>

                    {/* Headline & Excerpt */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold text-text-light dark:text-text-dark hover:text-primary dark:hover:text-accent transition-colors duration-200 line-clamp-2">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-text-light-muted dark:text-text-dark-muted text-sm leading-relaxed font-normal line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Author & Read CTA */}
                    <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-xs text-text-light dark:text-text-dark">
                          {post.author.avatarInitials}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-text-light dark:text-text-dark">
                            {post.author.name}
                          </span>
                          <span className="text-[10px] text-text-light-muted dark:text-text-dark-muted font-normal">
                            {post.date}
                          </span>
                        </div>
                      </div>

                      <Link href={`/blog/${post.slug}`} className="text-primary dark:text-accent hover:underline flex items-center gap-1 text-xs font-bold focus:outline-none">
                        Read Article <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
