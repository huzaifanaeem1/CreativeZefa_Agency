"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/data/blogs";
import { ArrowRight, Clock, BookOpen, Tag } from "lucide-react";

interface BlogListClientProps {
  posts: BlogPost[];
}

export const BlogListClient: React.FC<BlogListClientProps> = ({ posts }) => {
  const categories = ["All Guides", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState<string>("All Guides");

  const filteredPosts =
    selectedCategory === "All Guides"
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                isActive
                  ? "bg-[#3C9E61] text-white border-[#3C9E61] shadow-md"
                  : "bg-card text-secondary-text border-border hover:border-[#3C9E61]/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-[#3C9E61]/50 transition-all duration-300 flex flex-col justify-between shadow-card-subtle"
          >
            <div>
              {/* Cover Image */}
              <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/10] bg-background-secondary overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 backdrop-blur-md border border-border text-[11px] font-bold text-[#3C9E61]">
                  {post.category}
                </span>
              </Link>

              {/* Card Body */}
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3 text-[11px] text-secondary-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#3C9E61]" />
                    {post.readTime}
                  </span>
                  <span>•</span>
                  <span>{post.publishedAt}</span>
                </div>

                <h2 className="text-lg font-extrabold text-white group-hover:text-[#3C9E61] transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-xs sm:text-sm text-secondary-text line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Linked Services Pills */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {post.relatedServiceSlugs.slice(0, 3).map((slug) => (
                    <Link
                      key={slug}
                      href={`/services/${slug}`}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-background-secondary border border-border text-[10px] font-medium text-secondary-muted hover:text-[#3C9E61] hover:border-[#3C9E61]/40 transition-colors"
                    >
                      <Tag className="w-2.5 h-2.5" />
                      <span>{slug.replace(/-/g, " ")}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Link */}
            <div className="p-6 pt-0">
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3C9E61] hover:underline"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[11px] text-secondary-muted">
                  By {post.author.name}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
