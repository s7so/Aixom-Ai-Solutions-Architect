"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { services, type Service } from "@/lib/data";
import { ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const accentMap: Record<Service["accent"], {
  ring: string;
  glow: string;
  text: string;
  bg: string;
  border: string;
  iconBg: string;
}> = {
  gold: {
    ring: "group-hover:border-amber-500/40",
    glow: "group-hover:shadow-amber-500/10",
    text: "text-amber-500",
    bg: "from-amber-500/10 to-transparent",
    border: "border-amber-500/30",
    iconBg: "from-amber-400/20 to-amber-500/5 text-amber-300",
  },
  coral: {
    ring: "group-hover:border-rose-500/40",
    glow: "group-hover:shadow-rose-500/10",
    text: "text-rose-500",
    bg: "from-rose-500/10 to-transparent",
    border: "border-rose-500/30",
    iconBg: "from-rose-400/20 to-rose-500/5 text-rose-300",
  },
  violet: {
    ring: "group-hover:border-violet-500/40",
    glow: "group-hover:shadow-violet-500/10",
    text: "text-violet-400",
    bg: "from-violet-500/10 to-transparent",
    border: "border-violet-500/30",
    iconBg: "from-violet-400/20 to-violet-500/5 text-violet-300",
  },
  amber: {
    ring: "group-hover:border-orange-500/40",
    glow: "group-hover:shadow-orange-500/10",
    text: "text-orange-400",
    bg: "from-orange-500/10 to-transparent",
    border: "border-orange-500/30",
    iconBg: "from-orange-400/20 to-orange-500/5 text-orange-300",
  },
};

export function Services() {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 overflow-hidden bg-foreground/[0.015]"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-500/90 mb-5">
              <span className="h-px w-8 bg-amber-500/60" />
              What we make
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-[1.05]">
              Six disciplines.
              <br />
              <span className="text-gradient-warm">One unified studio.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Every service below is delivered by the same team, against the same
              standard. No handoffs, no quality cliffs — just a single craft
              pipeline from brief to delivery.
            </p>
          </motion.div>
        </div>

        {/* Service cards */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const a = accentMap[s.accent];
            const Icon = s.icon;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={cn(
                  "group relative rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1",
                  a.ring,
                  a.glow,
                  "hover:shadow-2xl"
                )}
              >
                {/* Accent gradient wash on hover */}
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br",
                    a.bg
                  )}
                />

                <div className="relative">
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className={cn(
                        "h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center border",
                        a.iconBg,
                        a.border
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </div>

                  <div className={cn("text-[11px] uppercase tracking-[0.18em] mb-1.5", a.text)}>
                    {s.tagline}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {s.description}
                  </p>

                  <ul className="space-y-2 pt-5 border-t border-border/40">
                    {s.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-xs text-foreground/80"
                      >
                        <Check className={cn("h-3.5 w-3.5 mt-0.5 flex-shrink-0", a.text)} />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-2xl border border-border/40 bg-gradient-to-r from-foreground/[0.04] to-foreground/[0.01]"
        >
          <div>
            <h3 className="font-display text-xl font-semibold text-foreground">
              Not sure which service fits?
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Tell us about your project. We'll route you to the right craftsperson.
            </p>
          </div>
          <Link
            href="#contact"
            className="inline-flex items-center gap-1.5 px-5 h-11 rounded-xl bg-gradient-to-br from-[#F5D061] via-[#E8B65A] to-[#FF6B4A] text-black hover:opacity-90 font-medium text-sm transition-opacity"
          >
            Book a discovery call
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
