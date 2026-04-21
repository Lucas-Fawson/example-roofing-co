"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, company } from "@/lib/data";

function scrollToHash(hash: string) {
  const el = document.querySelector(hash);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    // Wait for the menu exit animation to complete before scrolling,
    // otherwise the smooth scroll happens while the overlay is still on
    // top of the page and the user sees nothing move.
    window.setTimeout(() => scrollToHash(href), 320);
  };

  const linkBase =
    "text-sm font-medium tracking-tight transition-colors duration-200";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(15,23,42,0.08)]"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link
            href="/"
            className={`font-display text-lg font-bold tracking-tight md:text-xl ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            Example <span className="text-accent">Roofing</span> Co.
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${linkBase} ${
                  scrolled
                    ? "text-ink/70 hover:text-accent"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-accent-dark hover:shadow-[0_8px_24px_-8px_rgba(37,99,235,0.5)]"
            >
              Get Free Estimate
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={company.phoneHref}
              aria-label={`Call ${company.phone}`}
              className={`flex h-10 w-10 items-center justify-center rounded-md transition-colors ${
                scrolled
                  ? "text-accent hover:bg-accent-subtle"
                  : "text-white hover:bg-white/10"
              }`}
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`flex h-10 w-10 items-center justify-center rounded-md transition-colors ${
                scrolled
                  ? "text-ink hover:bg-slate-100"
                  : "text-white hover:bg-white/10"
              }`}
            >
              <Menu className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-[60] flex flex-col bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex h-20 items-center justify-between border-b border-divider px-5">
              <span className="font-display text-lg font-bold tracking-tight text-ink">
                Example <span className="text-accent">Roofing</span> Co.
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-slate-100"
              >
                <X className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMobileNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.35 }}
                  className="block py-4 font-display text-3xl font-bold tracking-tight text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={(e) => handleMobileNavClick(e, "#contact")}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.35 }}
                className="mt-6 inline-flex items-center justify-center rounded-md bg-accent px-6 py-4 text-base font-semibold text-white hover:bg-accent-dark"
              >
                Get Free Estimate
              </motion.a>
            </nav>
            <div className="border-t border-divider px-6 py-5">
              <a
                href={company.phoneHref}
                className="flex items-center gap-2 text-sm font-medium text-muted"
              >
                <Phone className="h-4 w-4 text-accent" strokeWidth={2} />
                Call us directly · {company.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
