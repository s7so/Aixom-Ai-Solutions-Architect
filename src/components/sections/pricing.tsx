"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { pricingTiers, type PricingTier } from "@/lib/data";
import { Check, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const accentMap: Record<PricingTier["accent"], {
  ring: string;
  glow: string;
  text: string;
  bg: string;
  border: string;
  btnBg: string;
}> = {
  gold: {
    ring: "border-amber-500/50",
    glow: "shadow-2xl shadow-amber-500/20",
    text: "text-amber-500",
    bg: "from-amber-500/10 to-transparent",
    border: "border-amber-500/40",
    btnBg: "bg-gradient-to-br from-[#F5D061] via-[#E8B65A] to-[#FF6B4A] text-black hover:opacity-90",
  },
  coral: {
    ring: "border-rose-500/40",
    glow: "shadow-2xl shadow-rose-500/10",
    text: "text-rose-500",
    bg: "from-rose-500/10 to-transparent",
    border: "border-rose-500/40",
    btnBg: "bg-foreground text-background hover:bg-foreground/90",
  },
  violet: {
    ring: "border-violet-500/40",
    glow: "shadow-2xl shadow-violet-500/10",
    text: "text-violet-400",
    bg: "from-violet-500/10 to-transparent",
    border: "border-violet-500/40",
    btnBg: "bg-foreground text-background hover:bg-foreground/90",
  },
  amber: {
    ring: "border-orange-500/40",
    glow: "shadow-2xl shadow-orange-500/10",
    text: "text-orange-400",
    bg: "from-orange-500/10 to-transparent",
    border: "border-orange-500/40",
    btnBg: "bg-foreground text-background hover:bg-foreground/90",
  },
};

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative py-24 sm:py-32 overflow-hidden bg-foreground/[0.015]"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-500/90 mb-5">
              <span className="h-px w-8 bg-amber-500/60" />
              Engagement models
              <span className="h-px w-8 bg-amber-500/60" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-[1.05]">
              Three ways to
              <br />
              <span className="text-gradient-warm">work with Aixom.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Transparent pricing for every stage — from a single campaign to an
              always-on creative partnership. All engagements include commercial
              licensing, dedicated craftsperson access, and our 48-hour revision SLA.
            </p>
          </motion.div>
        </div>

        {/* Pricing cards */}
        <div className="grid lg:grid-cols-3 gap-5 lg:gap-6 items-start">
          {pricingTiers.map((tier, i) => {
            const a = accentMap[tier.accent];
            const Icon = tier.icon;
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={cn(
                  "relative rounded-3xl border bg-card/50 backdrop-blur-sm p-7 sm:p-8 transition-all duration-300",
                  a.ring,
                  tier.highlight && a.glow,
                  tier.highlight && "lg:-translate-y-4 lg:scale-[1.02]",
                  !tier.highlight && "border-border/40"
                )}
              >
                {/* Highlight ribbon */}
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black text-[10px] font-semibold uppercase tracking-[0.16em] shadow-lg shadow-amber-500/30">
                    Most chosen
                  </div>
                )}

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className={cn("text-[11px] uppercase tracking-[0.18em] mb-1.5", a.text)}>
                        {tier.tier}
                      </div>
                      <div className="font-display text-2xl font-semibold text-foreground">
                        {tier.name}
                      </div>
                    </div>
                    <div className={cn(
                      "h-11 w-11 rounded-xl bg-gradient-to-br flex items-center justify-center border",
                      a.bg, a.border
                    )}>
                      <Icon className={cn("h-5 w-5", a.text)} />
                    </div>
                  </div>

                  {/* Tagline */}
                  <div className="text-sm text-muted-foreground mb-5">
                    {tier.tagline}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className="font-display text-4xl sm:text-5xl font-semibold text-foreground tracking-tight">
                      {tier.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {tier.cadence}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-7 min-h-[80px]">
                    {tier.description}
                  </p>

                  {/* CTA */}
                  <Link
                    href="#contact"
                    className={cn(
                      "w-full inline-flex items-center justify-center gap-1.5 h-12 rounded-xl font-medium text-sm transition-all",
                      a.btnBg
                    )}
                  >
                    {tier.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  {/* Features */}
                  <div className="mt-7 pt-7 border-t border-border/40">
                    <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
                      What's included
                    </div>
                    <ul className="space-y-3">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/85">
                          <div className={cn(
                            "h-4 w-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                            tier.highlight ? "bg-amber-500/20" : "bg-foreground/[0.06]"
                          )}>
                            <Check className={cn("h-2.5 w-2.5", a.text)} />
                          </div>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footnote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center text-sm text-muted-foreground"
        >
          All engagements are scoped in a free 30-minute discovery call.
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> · </span>
          Need something custom?{" "}
          <Link href="#contact" className="text-amber-500 hover:text-amber-400 font-medium underline-offset-4 hover:underline">
            Tell us about it
          </Link>
          .
        </motion.div>
      </div>
    </section>
  );
}
