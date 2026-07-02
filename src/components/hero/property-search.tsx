"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";
import { useState } from "react";

const tabs = ["Buy", "Rent", "Invest"] as const;

export function PropertySearch() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Buy");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="glass absolute -bottom-8 left-1/2 z-20 w-[calc(100%-2rem)] max-w-[720px] -translate-x-1/2 rounded-[20px] border border-border p-6 shadow-large md:-bottom-12 md:w-[90%] lg:left-8 lg:translate-x-0"
    >
      <div className="mb-5 flex gap-1 rounded-xl bg-background p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 rounded-lg py-2.5 text-sm font-medium transition-all duration-300",
              activeTab === tab
                ? "bg-primary text-white shadow-soft"
                : "text-text-secondary hover:text-text"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="hidden items-center gap-3 md:flex">
        <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-white px-4 py-3">
          <MapPin className="h-4 w-4 shrink-0 text-accent" />
          <input
            type="text"
            placeholder="Location"
            className="w-full bg-transparent text-sm outline-none placeholder:text-text-secondary"
            aria-label="Location"
          />
        </div>
        <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-white px-4 py-3">
          <select
            className="w-full cursor-pointer bg-transparent text-sm outline-none text-text-secondary"
            aria-label="Property type"
            defaultValue=""
          >
            <option value="" disabled>
              Property Type
            </option>
            <option value="villa">Villa</option>
            <option value="apartment">Apartment</option>
            <option value="penthouse">Penthouse</option>
            <option value="estate">Estate</option>
          </select>
        </div>
        <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-white px-4 py-3">
          <select
            className="w-full cursor-pointer bg-transparent text-sm outline-none text-text-secondary"
            aria-label="Price range"
            defaultValue=""
          >
            <option value="" disabled>
              Price Range
            </option>
            <option value="1">$500K - $1M</option>
            <option value="2">$1M - $5M</option>
            <option value="3">$5M+</option>
          </select>
        </div>
        <Button variant="primary" size="md" className="shrink-0 px-8">
          <Search className="h-4 w-4" />
          Search
        </Button>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3">
          <MapPin className="h-4 w-4 shrink-0 text-accent" />
          <input
            type="text"
            placeholder="Location"
            className="w-full bg-transparent text-sm outline-none placeholder:text-text-secondary"
            aria-label="Location"
          />
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3">
          <select
            className="w-full cursor-pointer bg-transparent text-sm outline-none text-text-secondary"
            aria-label="Property type"
            defaultValue=""
          >
            <option value="" disabled>
              Property Type
            </option>
            <option value="villa">Villa</option>
            <option value="apartment">Apartment</option>
            <option value="penthouse">Penthouse</option>
          </select>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3">
          <select
            className="w-full cursor-pointer bg-transparent text-sm outline-none text-text-secondary"
            aria-label="Price range"
            defaultValue=""
          >
            <option value="" disabled>
              Price Range
            </option>
            <option value="1">$500K - $1M</option>
            <option value="2">$1M - $5M</option>
          </select>
        </div>
        <Button variant="primary" className="w-full">
          <Search className="h-4 w-4" />
          Search Properties
        </Button>
      </div>
    </motion.div>
  );
}
