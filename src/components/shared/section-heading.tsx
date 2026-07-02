"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = "center",
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-16 flex flex-col gap-4",
        align === "center" && "items-center text-center",
        align === "left" && "items-start text-left",
        action && "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className={cn(
          "flex flex-col gap-3",
          align === "center" && "items-center",
          action && "md:items-start md:text-left"
        )}
      >
        {label && (
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            {label}
          </span>
        )}
        <h2 className="font-heading text-4xl leading-tight tracking-tight text-text md:text-5xl lg:text-[3.25rem]">
          {title}
        </h2>
        {subtitle && (
          <p className="max-w-2xl text-lg leading-relaxed text-text-secondary">
            {subtitle}
          </p>
        )}
      </motion.div>

      {action && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Link
            href={action.href}
            className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent"
          >
            {action.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      )}
    </div>
  );
}
