"use client";

import { useState } from "react";
import { Command, Menu, Terminal, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#"
          className="group flex items-center gap-2 font-mono text-sm font-medium text-zinc-100"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:border-emerald-400/60 group-hover:bg-emerald-500/20">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span>~/</span>
          <span className="text-zinc-300 transition-colors group-hover:text-zinc-100">
            {portfolioData.profile.name.toLowerCase().replace(/\s+/g, "-")}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-zinc-900/80 px-2.5 py-1.5 font-mono text-xs text-zinc-400 transition-colors hover:border-emerald-500/40 hover:text-zinc-100"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-300">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-zinc-900 text-zinc-300 md:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-zinc-950 px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
