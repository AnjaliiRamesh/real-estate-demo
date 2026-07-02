"use client";

import { Badge } from "@/components/ui/badge";
import type { Property } from "@/data/content";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Bath, Bed, Heart, Maximize } from "lucide-react";
import { useState } from "react";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group cursor-pointer overflow-hidden rounded-[20px] border border-border bg-card shadow-soft transition-shadow duration-300 hover:shadow-large"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4">
          <Badge variant={property.type === "sale" ? "sale" : "rent"}>
            {property.type === "sale" ? "For Sale" : "For Rent"}
          </Badge>
        </div>
        <button
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          onClick={() => setIsFavorite(!isFavorite)}
          className={cn(
            "absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-all duration-300 hover:scale-105",
            isFavorite && "text-red-500"
          )}
        >
          <Heart
            className={cn("h-4 w-4", isFavorite && "fill-current")}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading text-xl text-text transition-colors group-hover:text-primary">
          {property.title}
        </h3>
        <p className="mt-1 text-sm text-text-secondary">{property.city}</p>

        <div className="mt-4 flex items-center gap-4 border-t border-border pt-4">
          <div className="flex items-center gap-1.5 text-sm text-text-secondary">
            <Bed className="h-4 w-4 text-accent" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-text-secondary">
            <Bath className="h-4 w-4 text-accent" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-text-secondary">
            <Maximize className="h-4 w-4 text-accent" />
            <span>{property.area.toLocaleString()} sqft</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-heading text-2xl text-primary">
            {property.price}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
