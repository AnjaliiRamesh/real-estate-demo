"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export function Newsletter() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="rounded-[20px] border border-border bg-card p-8 shadow-soft md:p-12"
        >
          <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
            {/* Left */}
            <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/5">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-2xl text-text md:text-3xl">
                  Stay Updated
                </h3>
                <p className="mt-2 max-w-md text-text-secondary">
                  Subscribe to our newsletter for the latest luxury property
                  listings, market insights, and exclusive offers.
                </p>
              </div>
            </div>

            {/* Right - Form */}
            <form
              className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email address"
                className="flex-1 rounded-[12px] border border-border bg-background px-5 py-3.5 text-sm outline-none transition-colors focus:border-primary/30 focus:ring-2 focus:ring-primary/10"
              />
              <Button variant="primary" size="md" type="submit" className="shrink-0">
                Subscribe
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
