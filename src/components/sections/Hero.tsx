"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { company, heroImage } from "@/lib/data";

export function Hero() {
  const { scrollY } = useScroll();
  // Only apply parallax on desktop via a larger transform range; CSS will
  // hide the wrapper on mobile through `md:block` so the motion layer
  // never animates for touch devices.
  const y = useTransform(scrollY, [0, 800], [0, 120]);
  const indicatorOpacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <section className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-slate-deep">
      {/* Mobile: static background */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src={heroImage}
          alt="Modern home with well-maintained roof at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {/* Desktop: parallax background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 hidden scale-[1.08] md:block"
      >
        <Image
          src={heroImage}
          alt="Modern home with well-maintained roof at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-slate-deep/65 via-slate-deep/70 to-slate-deep/95" />

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-5 text-center md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-subtle md:text-xs"
        >
          Licensed · Insured · Locally Owned
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-display text-[40px] font-bold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl"
        >
          The Roofers Your
          <br />
          Neighbors <span className="text-accent">Trust</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
        >
          Residential and commercial roofing for the NC High Country. Honest
          estimates, expert craftsmanship, and a roof that lasts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.62 }}
          className="mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5"
        >
          <a
            href="#contact"
            className="inline-flex min-h-[52px] min-w-[220px] items-center justify-center rounded-md bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-accent-dark hover:shadow-[0_12px_32px_-8px_rgba(37,99,235,0.55)]"
          >
            Get Your Free Estimate
          </a>
          <a
            href="#projects"
            className="inline-flex min-h-[52px] min-w-[220px] items-center justify-center rounded-md border border-white/30 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:bg-white/10"
          >
            See Our Work
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.85 }}
          className="mt-7 text-sm text-white/65"
        >
          or call us directly:{" "}
          <a
            href={company.phoneHref}
            className="font-semibold text-white underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            {company.phone}
          </a>
        </motion.p>
      </div>

      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 md:block"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white/70"
        >
          <ChevronDown className="h-4 w-4" strokeWidth={2} />
        </motion.div>
      </motion.div>
    </section>
  );
}
