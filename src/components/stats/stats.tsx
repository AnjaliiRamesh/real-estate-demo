"use client";

import { stats } from "@/data/content";
import { motion } from "framer-motion";
import { Building2, Users, MapPin, Award, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  "building-2": Building2,
  users: Users,
  "map-pin": MapPin,
  award: Award,
};

export function Stats() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="rounded-[20px] bg-primary px-8 py-16 md:px-16 md:py-20"
        >
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
            {stats.map((stat, index) => {
              const Icon = iconMap[stat.icon] || Building2;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <span className="font-heading text-4xl text-white md:text-5xl">
                    {stat.value}
                  </span>
                  <span className="mt-2 text-sm text-white/70">{stat.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
