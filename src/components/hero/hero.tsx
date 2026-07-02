"use client";

import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check, Play } from "lucide-react";
import { useRef } from "react";
import { PropertySearch } from "./property-search";

const features = [
  "Trusted by Thousands",
  "Premium Quality",
  "24/7 Support",
];

export function HeroFeatures() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="mt-10 flex flex-wrap gap-x-8 gap-y-3"
    >
      {features.map((feature) => (
        <div key={feature} className="flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
            <Check className="h-3 w-3 text-primary" />
          </div>
          <span className="text-sm text-text-secondary">{feature}</span>
        </div>
      ))}
    </motion.div>
  );
}

export function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section id="home" className="relative pt-28 pb-32 md:pt-32 md:pb-40">
      <div className="container-custom">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4 inline-block text-sm font-medium uppercase tracking-[0.2em] text-accent"
            >
              Find Your Dream Home
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-[2.75rem] leading-[1.1] tracking-tight text-text md:text-5xl lg:text-[3.5rem] xl:text-[4rem]"
            >
              Discover Spaces
              <br />
              That Define
              <br />
              <span className="italic text-primary">Your Lifestyle</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-md text-lg leading-relaxed text-text-secondary"
            >
              Explore an exclusive collection of luxury properties curated for
              discerning buyers who appreciate exceptional design and
              unparalleled comfort.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button variant="primary" size="lg">
                Explore Properties
              </Button>
              <Button variant="secondary" size="lg">
                <Play className="h-4 w-4 fill-current" />
                Watch Video
              </Button>
            </motion.div>

            <HeroFeatures />
          </div>

          <div ref={imageRef} className="relative lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="relative"
            >
              <motion.div
                style={{ y: imageY }}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[4/3] overflow-hidden rounded-[20px] shadow-large"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80"
                  alt="Luxury modern villa with pool"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </motion.div>

              <PropertySearch />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
