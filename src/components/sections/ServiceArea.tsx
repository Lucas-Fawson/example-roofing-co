"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { serviceAreas } from "@/lib/data";

export function ServiceArea() {
  return (
    <section className="relative bg-white py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-divider bg-mist px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
            Service Area
          </div>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
            Where We Work
          </h2>
          <p className="mt-4 text-base text-muted md:text-lg">
            Proudly serving the NC High Country and surrounding areas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2 md:gap-2.5"
        >
          {serviceAreas.map((area, i) => (
            <motion.span
              key={area}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.03 }}
              className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                area === "Boone"
                  ? "border-accent/40 bg-accent-subtle text-accent"
                  : "border-divider bg-mist text-ink/75 hover:border-accent/30 hover:text-accent"
              }`}
            >
              {area}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-10 text-center text-sm text-muted md:text-base"
        >
          Don&apos;t see your area? Give us a call — if you&apos;re in the
          High Country, we probably serve you.
        </motion.p>
      </div>
    </section>
  );
}
