"use client";

import { useEffect, useState } from "react";
import { About } from "./About";
import { CommandPalette } from "./CommandPalette";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { Projects } from "./Projects";
import { TechStack } from "./TechStack";

export function PortfolioShell() {
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 bg-dev-grid">
      {/* Subtle ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(16,185,129,0.14),transparent)]"
      />

      <Navbar onOpenCommandPalette={() => setCmdOpen(true)} />

      <main className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <Hero />
        <div className="border-t border-white/[0.06]" />
        <About />
        <div className="border-t border-white/[0.06]" />
        <Projects />
        <div className="border-t border-white/[0.06]" />
        <Experience />
        <div className="border-t border-white/[0.06]" />
        <TechStack />
        <div className="border-t border-white/[0.06]" />
        <Contact />
      </main>

      <Footer />
      {cmdOpen && <CommandPalette onClose={() => setCmdOpen(false)} />}
    </div>
  );
}
