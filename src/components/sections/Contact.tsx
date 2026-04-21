"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  AlertTriangle,
} from "lucide-react";
import { company, serviceOptions } from "@/lib/data";

const fieldBase =
  "w-full rounded-lg border border-divider bg-white px-4 py-3 text-ink text-[15px] placeholder:text-muted focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 transition-all duration-150";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative bg-slate-deep py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-subtle">
            Free Estimate
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl">
            Get Your Free Estimate
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
            Tell us about your project and we&apos;ll get back to you within
            24 hours with a detailed estimate. No pressure, no obligation.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 md:mt-14 md:grid-cols-5 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-3"
          >
            <div className="rounded-2xl bg-white p-6 md:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center py-8 text-center md:py-12"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-subtle text-accent">
                      <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold leading-tight text-ink md:text-3xl">
                      Got it! We&apos;ll be in touch within 24 hours.
                    </h3>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
                      We&apos;ll call you to schedule a time for your free
                      roof inspection and estimate. If you need us sooner,
                      give us a call.
                    </p>
                    <a
                      href={company.phoneHref}
                      className="mt-4 text-lg font-bold text-accent transition-colors hover:text-accent-dark"
                    >
                      {company.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
                    >
                      Submit Another Request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                    noValidate
                  >
                    <div className="grid gap-4 md:grid-cols-2">
                      <FormField id="name" label="Name" required>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="John Smith"
                          className={fieldBase}
                        />
                      </FormField>
                      <FormField id="phone" label="Phone" required>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="(828) 555-1234"
                          className={fieldBase}
                        />
                      </FormField>
                    </div>

                    <FormField id="email" label="Email" required>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        className={fieldBase}
                      />
                    </FormField>

                    <FormField
                      id="address"
                      label="Property Address"
                      required
                    >
                      <input
                        id="address"
                        name="address"
                        type="text"
                        required
                        placeholder="123 Main Street, Boone, NC"
                        className={fieldBase}
                      />
                    </FormField>

                    <FormField id="service" label="Service Needed" required>
                      <div className="relative">
                        <select
                          id="service"
                          name="service"
                          required
                          defaultValue=""
                          className={`${fieldBase} appearance-none pr-10`}
                        >
                          <option value="" disabled>
                            Select a service
                          </option>
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                          strokeWidth={2}
                        />
                      </div>
                    </FormField>

                    <FormField
                      id="project"
                      label="Describe Your Project"
                      optional
                    >
                      <textarea
                        id="project"
                        name="project"
                        rows={4}
                        placeholder="Tell us what's going on with your roof — leaks, age, storm damage, or anything else we should know."
                        className={`${fieldBase} resize-none`}
                      />
                    </FormField>

                    <button
                      type="submit"
                      className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-accent px-6 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-accent-dark hover:shadow-[0_12px_32px_-8px_rgba(37,99,235,0.55)]"
                    >
                      Request My Free Estimate
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="md:col-span-2"
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <ContactRow
                Icon={Phone}
                label="Phone"
                value={`${company.phone} (ROOF)`}
                href={company.phoneHref}
              />
              <ContactRow
                Icon={Mail}
                label="Email"
                value={company.email}
                href={`mailto:${company.email}`}
              />
              <ContactRow Icon={MapPin} label="Address" value={company.address} />
              <ContactRow Icon={Clock} label="Hours" value={company.hours} />
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent/10 p-5">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-accent-subtle"
                strokeWidth={1.75}
              />
              <p className="text-sm leading-relaxed text-white/85">
                <span className="font-semibold text-white">
                  Emergency storm damage?
                </span>{" "}
                Call us anytime — we answer 24/7 after major storms.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  id,
  label,
  children,
  required,
  optional,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink/70"
      >
        {label}
        {required && <span className="text-accent"> *</span>}
        {optional && (
          <span className="ml-1 font-normal normal-case tracking-normal text-muted">
            (optional)
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

function ContactRow({
  Icon,
  label,
  value,
  href,
}: {
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4 border-b border-white/10 py-4 first:pt-0 last:border-b-0 last:pb-0">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-accent-subtle">
        <Icon className="h-4 w-4" strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="mt-1 block break-words text-[15px] text-white transition-colors hover:text-accent-subtle"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-[15px] text-white/90">{value}</p>
        )}
      </div>
    </div>
  );
}
