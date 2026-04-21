"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  MapPin,
  ShieldCheck,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { whyChooseUs, whyChooseUsImage, type ValueIcon } from "@/lib/data";

const iconMap: Record<ValueIcon, LucideIcon> = {
  BadgeDollarSign,
  MapPin,
  ShieldCheck,
  FileText,
};

export function WhyChooseUs() {
  return (
    <section className="relative bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            Why Us
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
            Why Homeowners Choose Us
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-12">
          <div className="space-y-8 md:col-span-7">
            {whyChooseUs.map((item, i) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-start gap-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-accent">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight text-ink md:text-[22px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative md:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-deep to-accent md:h-full md:min-h-[560px]">
              <Image
                src={whyChooseUsImage}
                alt="Professional roofing crew at work"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-deep/30 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
