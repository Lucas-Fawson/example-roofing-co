"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Counter } from "@/components/shared/Counter";
import { trustBadges, trustStats } from "@/lib/data";

export function TrustBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative bg-slate-deep pb-16 pt-10 md:pb-20 md:pt-14"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-y-10 gap-x-8 md:gap-y-12 lg:grid-cols-4">
          {trustStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-start border-l-2 border-accent/70 pl-5 md:items-center md:border-l-0 md:border-t-2 md:pl-0 md:pt-5 md:text-center"
            >
              <p className="font-display text-5xl font-bold tracking-tight text-white md:text-6xl">
                <Counter
                  value={stat.value}
                  inView={inView}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  delay={200 + i * 120}
                />
                {stat.badge && (
                  <span className="ml-1 text-gold">{stat.badge}</span>
                )}
              </p>
              <p className="mt-2 text-sm font-medium text-white/60 md:text-[13px]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5 border-t border-white/10 pt-10 md:gap-3"
        >
          {trustBadges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70 md:text-xs"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
