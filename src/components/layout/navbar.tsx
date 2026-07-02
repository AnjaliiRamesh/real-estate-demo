"use client";

import { navLinks } from "@/data/content";
import { cn } from "@/lib/utils";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "glass border-b border-border shadow-soft py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="container-custom">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <span className="font-heading text-lg text-white">L</span>
              </div>
              <span
                className={cn(
                  "font-heading text-xl tracking-tight transition-colors",
                  isScrolled ? "text-primary" : "text-primary"
                )}
              >
                LuxeEstate
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden items-center gap-4 lg:flex">
              <Link
                href="#login"
                className="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
              >
                Login
              </Link>
              <Button variant="primary" size="sm">
                Contact
              </Button>
              <button
                aria-label="Search properties"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-text-secondary transition-all hover:border-primary/20 hover:text-primary"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white lg:hidden"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              {isMobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          opacity: isMobileOpen ? 1 : 0,
          pointerEvents: isMobileOpen ? "auto" : "none",
        }}
        className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
        onClick={() => setIsMobileOpen(false)}
      >
        <motion.div
          initial={false}
          animate={{ x: isMobileOpen ? 0 : "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="absolute right-0 top-0 h-full w-[280px] bg-white p-8 shadow-large"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mt-16 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg font-medium text-text"
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-border" />
            <Link
              href="#login"
              className="text-lg font-medium text-text-secondary"
              onClick={() => setIsMobileOpen(false)}
            >
              Login
            </Link>
            <Button variant="primary" className="w-full">
              Contact
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
