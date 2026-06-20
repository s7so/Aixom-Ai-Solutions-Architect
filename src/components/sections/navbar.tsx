"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { LogoMark } from "@/components/brand/logo";
import { navLinks } from "@/lib/data";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300",
            scrolled ? "glass shadow-2xl shadow-black/30" : "bg-transparent"
          )}
        >
          <Link href="#top" className="flex items-center" aria-label="Aixom Ai home">
            <LogoMark withWordmark size="md" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-foreground/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
              aria-label="Toggle theme"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex bg-gradient-to-br from-[#F5D061] via-[#E8B65A] to-[#FF6B4A] text-black hover:opacity-90 font-medium shadow-lg shadow-amber-500/20"
            >
              <Link href="#contact">
                Start a project
                <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </Button>

            {/* Mobile menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg text-foreground hover:bg-foreground/5 transition-colors"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[360px] bg-background/95 backdrop-blur-xl border-l border-border/40 p-0">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between p-5 border-b border-border/40">
                    <LogoMark withWordmark size="md" />
                    <SheetClose asChild>
                      <button
                        type="button"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:bg-foreground/5"
                        aria-label="Close menu"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </SheetClose>
                  </div>
                  <nav className="flex flex-col gap-1 p-4 flex-1 overflow-y-auto scroll-styled">
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.href}>
                        <Link
                          href={link.href}
                          className="px-4 py-3 text-base font-medium text-foreground hover:bg-foreground/5 rounded-xl transition-colors"
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                  <div className="p-4 border-t border-border/40">
                    <Button
                      asChild
                      className="w-full bg-gradient-to-br from-[#F5D061] via-[#E8B65A] to-[#FF6B4A] text-black hover:opacity-90 font-medium"
                    >
                      <SheetClose asChild>
                        <Link href="#contact">
                          Start a project
                          <ArrowUpRight className="ml-1.5 h-4 w-4" />
                        </Link>
                      </SheetClose>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
