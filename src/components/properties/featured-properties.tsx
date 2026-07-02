"use client";

import { properties } from "@/data/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { PropertyCard } from "./property-card";

export function FeaturedProperties() {
  return (
    <section id="properties" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="Handpicked Homes For You"
          align="left"
          action={{
            label: "View All Properties",
            href: "#properties",
          }}
        />

        {/* Desktop Grid */}
        <div className="hidden gap-8 md:grid md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, index) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={index}
            />
          ))}
        </div>

        {/* Mobile Swipeable */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide md:hidden">
          {properties.map((property, index) => (
            <div key={property.id} className="w-[85vw] shrink-0 snap-center">
              <PropertyCard property={property} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
