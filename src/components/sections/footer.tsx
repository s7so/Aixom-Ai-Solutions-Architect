"use client";

import * as React from "react";
import Link from "next/link";
import { LogoMark } from "@/components/brand/logo";
import { navLinks, services } from "@/lib/data";
import { ArrowUpRight, Instagram, Linkedin, Youtube, Twitter, Dribbble } from "lucide-react";

const social = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Twitter, label: "X / Twitter", href: "#" },
  { icon: Dribbble, label: "Dribbble", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-border/40 bg-foreground/[0.02]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Top CTA strip */}
        <div className="grid lg:grid-cols-12 gap-8 pb-12 border-b border-border/40">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground leading-[1.05]">
              Ready to architect
              <br />
              <span className="text-gradient-warm">your next visual?</span>
            </h2>
            <p className="mt-4 text-base text-muted-foreground max-w-xl leading-relaxed">
              Whether you have a fully-scoped brief or just a direction you want
              to explore — we'll meet you where you are.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:items-end lg:justify-end">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-6 h-12 rounded-xl bg-gradient-to-br from-[#F5D061] via-[#E8B65A] to-[#FF6B4A] text-black hover:opacity-90 font-medium text-sm transition-opacity group"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="grid lg:grid-cols-12 gap-10 py-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <LogoMark withWordmark size="lg" />
            <p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-sm">
              Aixom Ai Solutions Architect — a visual innovation firm engineering
              high-end imagery, cinematic video, and platform-native creative for
              brands that refuse to blend in.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="h-9 w-9 rounded-lg border border-border/40 bg-foreground/[0.03] flex items-center justify-center text-muted-foreground hover:text-amber-500 hover:border-amber-500/40 hover:bg-amber-500/5 transition-colors"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div className="lg:col-span-3">
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
              Navigate
            </div>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-foreground/80 hover:text-amber-500 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
              Services
            </div>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href="#services"
                    className="text-sm text-foreground/80 hover:text-amber-500 transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Aixom Ai Solutions Architect. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Licensing</Link>
            <span className="text-amber-500/70 font-mono-acc text-[10px] uppercase tracking-[0.16em]">
              v1.0 · Architected with care
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
