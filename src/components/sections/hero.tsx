"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const floatingCards = [
  {
    src: "/portfolio/aurum-gold.jpg",
    alt: "Aurum — Liquid Gold Series",
    className: "absolute -left-4 sm:-left-12 top-20 sm:top-32 w-32 sm:w-44 rotate-[-8deg] z-20",
    delay: 0.2,
  },
  {
    src: "/portfolio/helix-film.jpg",
    alt: "Helix — Brand Film still",
    className: "absolute right-0 sm:-right-8 top-10 sm:top-20 w-40 sm:w-56 rotate-[6deg] z-30",
    delay: 0.4,
  },
  {
    src: "/portfolio/solace-editorial.jpg",
    alt: "Solace — Editorial cover",
    className: "absolute -left-2 sm:left-12 bottom-12 sm:bottom-20 w-28 sm:w-40 rotate-[5deg] z-10",
    delay: 0.6,
  },
  {
    src: "/portfolio/mira-social.jpg",
    alt: "Mira — Social launch kit",
    className: "absolute right-4 sm:right-20 bottom-8 sm:bottom-16 w-28 sm:w-36 rotate-[-4deg] z-20",
    delay: 0.8,
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-grain noise-overlay"
    >
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-[40rem] w-[40rem] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[32rem] w-[32rem] rounded-full bg-rose-500/10 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[28rem] w-[28rem] rounded-full bg-violet-500/8 blur-[120px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          color: "var(--foreground)",
        }}
      />

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left — Copy */}
          <div className="lg:col-span-7 relative z-30">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <Badge
                variant="outline"
                className="mb-6 px-3 py-1.5 rounded-full bg-foreground/[0.03] border-border/60 text-foreground/80 backdrop-blur-sm gap-1.5"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500" />
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em]">
                  AI-Native Visual Studio · Est. 2023
                </span>
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-semibold leading-[0.95] tracking-[-0.02em] text-foreground"
            >
              Architecting
              <br />
              <span className="text-gradient-warm">visual intelligence</span>
              <br />
              <span className="text-muted-foreground/90">for brands that</span>
              <br />
              <span className="italic font-display font-light">refuse to blend in.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
              className="mt-8 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              Aixom Ai Solutions Architect is a visual innovation firm engineering
              high-end artistic imagery, cinematic video, and platform-native social
              creative — powered by a state-of-the-art AI pipeline and a decade of
              multi-disciplinary design craft.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Button
                asChild
                size="lg"
                className="h-12 px-6 bg-gradient-to-br from-[#F5D061] via-[#E8B65A] to-[#FF6B4A] text-black hover:opacity-90 font-medium shadow-xl shadow-amber-500/20 group"
              >
                <Link href="#contact">
                  Commission a project
                  <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 px-6 bg-foreground/[0.03] border-border/60 backdrop-blur-sm hover:bg-foreground/5"
              >
                <Link href="#portfolio">
                  <Play className="mr-2 h-4 w-4" />
                  View the portfolio
                </Link>
              </Button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["from-amber-400 to-orange-500", "from-rose-400 to-pink-500", "from-violet-400 to-purple-500", "from-yellow-300 to-amber-500"].map((g, i) => (
                    <div
                      key={i}
                      className={`h-7 w-7 rounded-full bg-gradient-to-br ${g} ring-2 ring-background`}
                    />
                  ))}
                </div>
                <div className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">240+</span> brands
                  <br />
                  shipped with Aixom
                </div>
              </div>
              <div className="h-8 w-px bg-border/60 hidden sm:block" />
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">98%</span> retention
                  <br />
                  across engagements
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Visual composition */}
          <div className="lg:col-span-5 relative h-[480px] sm:h-[560px] lg:h-[640px] hidden md:block">
            {/* Center spotlight */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative"
              >
                <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-full overflow-hidden border-gradient glow-gold">
                  <Image
                    src="/portfolio/aurum-gold.jpg"
                    alt="Featured Aixom visual — Aurum Gold Series"
                    fill
                    priority
                    sizes="(min-width: 1024px) 320px, 0px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-amber-200/90 mb-1">
                      <Sparkles className="h-3 w-3" />
                      Featured
                    </div>
                    <div className="text-sm font-medium text-white">Aurum — Liquid Gold Series</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Floating cards */}
            {floatingCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.8, delay: card.delay, ease: "easeOut" }}
                className={card.className}
              >
                <div className="relative h-44 w-full sm:h-52 rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40 animate-float-slow" style={{ animationDelay: `${i * 0.5}s` }}>
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1024px) 200px, 0px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="h-10 w-px bg-gradient-to-b from-amber-400/60 to-transparent" />
      </motion.div>
    </section>
  );
}
