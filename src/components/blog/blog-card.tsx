"use client";

import type { BlogPost } from "@/data/content";
import { blogPosts } from "@/data/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

export function BlogCard({ post, index = 0 }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group cursor-pointer overflow-hidden rounded-[20px] border border-border bg-card shadow-soft transition-shadow duration-300 hover:shadow-large"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-6">
        <div className="mb-3 flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-sm text-text-secondary">
            <Calendar className="h-3.5 w-3.5" />
            <span>{post.date}</span>
          </div>
          <Badge variant="category">{post.category}</Badge>
        </div>
        <h3 className="font-heading text-xl leading-snug text-text transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-2">
          {post.excerpt}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors group-hover:text-accent">
          Read More
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </motion.article>
  );
}

export function LatestNews() {
  return (
    <section id="blog" className="section-padding">
      <div className="container-custom">
        <SectionHeading title="Latest News & Insights" />

        {/* Desktop Grid */}
        <div className="hidden gap-8 md:grid md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>

        {/* Mobile Swipeable */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory md:hidden">
          {blogPosts.map((post, index) => (
            <div key={post.id} className="w-[85vw] shrink-0 snap-center">
              <BlogCard post={post} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
