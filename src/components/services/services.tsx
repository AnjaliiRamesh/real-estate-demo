"use client";

import { Button } from "@/components/ui/button";
import { services } from "@/data/content";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Home,
  Tag,
  TrendingUp,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  home: Home,
  tag: Tag,
  "trending-up": TrendingUp,
  "message-circle": MessageCircle,
};

export function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="mb-4 inline-block text-sm font-medium uppercase tracking-[0.2em] text-accent">
                Our Services
              </span>
              <h2 className="font-heading text-4xl leading-tight tracking-tight text-text md:text-5xl">
                We Make Your Property Journey Seamless
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-text-secondary">
                From finding your dream home to closing the deal, our expert
                team provides comprehensive support at every stage of your real
                estate journey.
              </p>
              <Button variant="primary" size="lg" className="mt-8">
                Explore Services
              </Button>
            </motion.div>
          </div>

          {/* Right - Service Cards + Image */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_320px]">
              {/* Service Cards 2x2 */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {services.map((service, index) => {
                  const Icon = iconMap[service.icon] || Home;
                  return (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -4 }}
                      className={cn(
                        "group cursor-pointer rounded-[20px] border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:shadow-medium"
                      )}
                    >
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 transition-colors group-hover:bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-heading text-lg text-text">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {service.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Large Interior Image */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7 }}
                className="relative min-h-[400px] overflow-hidden rounded-[20px] shadow-medium lg:min-h-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80"
                  alt="Luxury interior living room"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
