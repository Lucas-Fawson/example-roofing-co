"use client";

import { motion } from "framer-motion";
import {
  Home,
  Wrench,
  ClipboardCheck,
  CloudLightning,
  Building2,
  Droplets,
  type LucideIcon,
} from "lucide-react";
import { services, type ServiceIcon } from "@/lib/data";

const iconMap: Record<ServiceIcon, LucideIcon> = {
  Home,
  Wrench,
  ClipboardCheck,
  CloudLightning,
  Building2,
  Droplets,
};

export function Services() {
  return (
    <section id="services" className="relative bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            What We Do
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
            Full-service roofing for the High Country.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
            Residential and commercial work — replacement, repair, inspection,
            storm damage, and gutters.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col rounded-2xl border border-divider bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_48px_-24px_rgba(15,23,42,0.18)] md:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-subtle text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold leading-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
