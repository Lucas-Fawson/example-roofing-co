"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="relative bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            Our Work
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-5xl">
            Real projects. Real results.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
            See what we&apos;ve done for homeowners across the High Country.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.type + project.location}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-deep to-accent"
            >
              <div className="relative aspect-[4/5] w-full md:aspect-[4/3] lg:aspect-[5/4]">
                <Image
                  src={project.image}
                  alt={`${project.type} in ${project.location}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-all duration-700 ease-out group-hover:scale-[1.06] md:group-hover:brightness-[0.55]"
                />

                {/* Mobile overlay: always visible at bottom */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-slate-deep/95 via-slate-deep/70 to-transparent p-5 md:hidden">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-subtle">
                    {project.material}
                  </p>
                  <p className="font-display text-lg font-bold leading-tight text-white">
                    {project.type}
                  </p>
                  <p className="text-sm text-white/70">{project.location}</p>
                </div>

                {/* Desktop overlay: fade in on hover */}
                <div className="absolute inset-0 hidden items-end bg-slate-deep/50 p-7 opacity-0 transition-opacity duration-400 group-hover:opacity-100 md:flex">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-subtle">
                      {project.material}
                    </p>
                    <p className="mt-1.5 font-display text-xl font-bold leading-tight text-white">
                      {project.type}
                    </p>
                    <p className="mt-1 text-sm text-white/75">
                      {project.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
