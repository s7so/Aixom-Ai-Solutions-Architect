"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { stats, capabilities } from "@/lib/data";
import { Sparkles } from "lucide-react";

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top — Manifesto */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-500/90 mb-5">
                <span className="h-px w-8 bg-amber-500/60" />
                The Studio
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-foreground leading-[1.05]">
                Where algorithmic
                <br />
                precision meets
                <br />
                <span className="text-gradient-warm">human artistry.</span>
              </h2>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg sm:text-xl text-foreground/90 leading-relaxed"
            >
              Aixom was founded on a single conviction: that the next generation of
              visual culture will be co-authored by humans and machines — and that
              the studios who treat AI as a craft, not a commodity, will define it.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base text-muted-foreground leading-relaxed"
            >
              We operate at the intersection of three disciplines — generative AI
              engineering, traditional art direction, and full-spectrum design craft.
              That triangulation is what lets us produce work that feels simultaneously
              impossible and inevitable: cinematic, editorial-grade visuals delivered
              at the cadence of a social content engine. Every brief is approached as
              an architecture problem first and a production problem second.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-muted-foreground leading-relaxed"
            >
              Our founder's expertise spans every major design discipline — brand
              identity, editorial, motion, packaging, and product visualization — so
              when a brief lands at Aixom, it's met by a craftsperson who has spent
              years mastering that exact medium. The AI pipeline is the engine. The
              taste is the steering wheel. Both are non-negotiable.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-6"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                Capabilities in-house
              </div>
              <div className="flex flex-wrap gap-2">
                {capabilities.map((c) => (
                  <div
                    key={c.label}
                    className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-foreground/[0.03] px-3.5 py-1.5 text-sm text-foreground/80 hover:border-amber-500/40 hover:bg-amber-500/5 transition-colors"
                  >
                    <c.icon className="h-3.5 w-3.5 text-amber-500/80" />
                    {c.label}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mt-20 sm:mt-28 grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-border/40 bg-border/40"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="relative bg-background p-6 sm:p-8 group hover:bg-foreground/[0.02] transition-colors"
            >
              <div className="flex items-baseline gap-2">
                <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-gradient-warm">
                  {s.value}
                </div>
              </div>
              <div className="mt-2 text-sm font-medium text-foreground">{s.label}</div>
              <div className="mt-1 text-xs text-muted-foreground leading-relaxed">
                {s.description}
              </div>
              <Sparkles className="absolute top-6 right-6 h-3.5 w-3.5 text-amber-500/30 group-hover:text-amber-500/60 transition-colors" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
