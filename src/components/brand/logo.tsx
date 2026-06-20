"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  withWordmark?: boolean;
  size?: "sm" | "md" | "lg";
};

export function LogoMark({ className, withWordmark = false, size = "md" }: LogoMarkProps) {
  const dims = {
    sm: { box: "h-7 w-7", text: "text-base" },
    md: { box: "h-9 w-9", text: "text-lg" },
    lg: { box: "h-12 w-12", text: "text-2xl" },
  }[size];

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className={cn("relative", dims.box)}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="aixom-gold" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F5D061" />
              <stop offset="0.5" stopColor="#E8B65A" />
              <stop offset="1" stopColor="#FF6B4A" />
            </linearGradient>
            <linearGradient id="aixom-gold-2" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E8B65A" stopOpacity="0.9" />
              <stop offset="1" stopColor="#FF6B4A" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          {/* Outer rounded square */}
          <rect x="1" y="1" width="38" height="38" rx="10" stroke="url(#aixom-gold)" strokeWidth="1.5" fill="none" />
          {/* A mark — three ascending strokes suggesting architecture + AI spark */}
          <path
            d="M11 29 L20 11 L29 29"
            stroke="url(#aixom-gold)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 23 L24.5 23"
            stroke="url(#aixom-gold-2)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* AI spark */}
          <circle cx="20" cy="6.5" r="1.5" fill="url(#aixom-gold)" />
        </svg>
      </div>
      {withWordmark && (
        <div className="flex flex-col leading-none">
          <span className={cn("font-display font-semibold tracking-tight text-foreground", dims.text)}>
            Aixom<span className="text-gradient-gold"> Ai</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-0.5">
            Solutions Architect
          </span>
        </div>
      )}
    </div>
  );
}
