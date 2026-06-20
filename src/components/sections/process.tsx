"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { processSteps, testimonials } from "@/lib/data";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-500/90 mb-5">
              <span className="h-px w-8 bg-amber-500/60" />
              How we work
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-[1.05]">
              A four-act
              <br />
              <span className="text-gradient-warm">creative architecture.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Every engagement — from a single Spark project to a multi-quarter
              Atelier partnership — moves through the same disciplined sequence.
              Clarity upstream; velocity downstream.
            </p>
          </motion.div>
        </div>

        {/* Process timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

          <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative group"
                >
                  {/* Step indicator */}
                  <div className="relative mb-6 flex items-center gap-4 lg:flex-col lg:items-start">
                    <div className="relative h-12 w-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-rose-500/10 border border-amber-500/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <Icon className="h-5 w-5 text-amber-400" />
                      <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-gradient-to-br from-[#F5D061] to-[#FF6B4A] text-black text-[10px] font-bold flex items-center justify-center">
                        {step.step}
                      </div>
                    </div>
                    <div className="lg:hidden flex-1 h-px bg-border/40" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-amber-500/80 mb-3">
                      {step.duration}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-24 sm:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-500/90 mb-5">
              <span className="h-px w-8 bg-amber-500/60" />
              What clients say
              <span className="h-px w-8 bg-amber-500/60" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              The work speaks. So do they.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative rounded-2xl border border-border/40 bg-card/30 backdrop-blur-sm p-7"
              >
                <Quote className="h-7 w-7 text-amber-500/40 mb-4" />
                <p className="text-sm sm:text-[15px] text-foreground/85 leading-relaxed mb-6">
                  "{t.quote}"
                </p>
                <div className="pt-5 border-t border-border/40">
                  <div className="font-medium text-foreground text-sm">{t.author}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {t.role}, {t.company}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
