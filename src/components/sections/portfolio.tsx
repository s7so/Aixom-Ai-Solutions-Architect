"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioItems, portfolioCategories, type PortfolioItem } from "@/lib/data";
import { X, ArrowUpRight, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";

const ratioClass: Record<PortfolioItem["ratio"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  wide: "aspect-[16/10]",
};

export function Portfolio() {
  const [active, setActive] = React.useState<(typeof portfolioCategories)[number]>("All");
  const [selected, setSelected] = React.useState<PortfolioItem | null>(null);

  const filtered = React.useMemo(() => {
    if (active === "All") return portfolioItems;
    return portfolioItems.filter((p) => p.category === active);
  }, [active]);

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-500/90 mb-5">
              <span className="h-px w-8 bg-amber-500/60" />
              Selected work
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-[1.05]">
              A portfolio of
              <br />
              <span className="text-gradient-warm">visual intelligence.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              A small selection from the last 18 months. Every piece below was
              produced end-to-end by the Aixom studio — concept, generation,
              direction, finishing.
            </p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                active === cat
                  ? "bg-foreground text-background border-foreground"
                  : "bg-foreground/[0.03] text-muted-foreground border-border/40 hover:text-foreground hover:border-border"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                onClick={() => setSelected(item)}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-border/40 bg-card/30 text-left",
                  "hover:border-amber-500/40 transition-all duration-300",
                  item.ratio === "wide" && "col-span-2",
                  item.featured && "lg:col-span-2"
                )}
              >
                <div className={cn("relative w-full overflow-hidden", ratioClass[item.ratio])}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 600px, (min-width: 640px) 400px, 300px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90" />

                  {/* Top label */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div className="px-2 py-1 rounded-md bg-black/40 backdrop-blur-md border border-white/10 text-[10px] uppercase tracking-[0.14em] text-white/90">
                      {item.category}
                    </div>
                    {item.featured && (
                      <div className="px-2 py-1 rounded-md bg-amber-500/30 backdrop-blur-md border border-amber-400/30 text-[10px] uppercase tracking-[0.14em] text-amber-100">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[11px] text-white/60 uppercase tracking-[0.16em] mb-1">
                          {item.client} · {item.year}
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-semibold text-white leading-tight truncate">
                          {item.title}
                        </h3>
                      </div>
                      <div className="h-9 w-9 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500 group-hover:border-amber-400 transition-colors">
                        <ArrowUpRight className="h-4 w-4 text-white group-hover:text-black transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] grid lg:grid-cols-5 gap-0 bg-card border border-border/40 rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Image */}
              <div className="lg:col-span-3 relative aspect-[4/3] lg:aspect-auto bg-black">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-contain"
                />
              </div>

              {/* Detail */}
              <div className="lg:col-span-2 p-6 sm:p-8 flex flex-col overflow-y-auto scroll-styled">
                <div className="flex items-start justify-between mb-6">
                  <div className="px-2.5 py-1 rounded-md bg-foreground/[0.06] border border-border/40 text-[10px] uppercase tracking-[0.16em] text-foreground/80">
                    {selected.category}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:bg-foreground/5 hover:text-foreground transition-colors"
                    aria-label="Close detail view"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <User className="h-3.5 w-3.5" />
                    <span className="text-foreground font-medium">{selected.client}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{selected.year}</span>
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-3 leading-tight">
                  {selected.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                  {selected.description}
                </p>

                <div className="mt-auto pt-6 border-t border-border/40">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
                    Like what you see?
                  </div>
                  <a
                    href="#contact"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-1.5 px-5 h-11 rounded-xl bg-gradient-to-br from-[#F5D061] via-[#E8B65A] to-[#FF6B4A] text-black hover:opacity-90 font-medium text-sm transition-opacity"
                  >
                    Commission similar work
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
