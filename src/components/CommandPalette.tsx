"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Copy,
  Cpu,
  FolderGit2,
  Mail,
  Search,
  User,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface CommandPaletteProps {
  onClose: () => void;
}

export function CommandPalette({ onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  const actions = useMemo(
    () => [
      {
        id: "nav-about",
        label: "Jump to About",
        icon: User,
        run: () => {
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-projects",
        label: "Jump to Case Studies & Products",
        icon: FolderGit2,
        run: () => {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-experience",
        label: "Jump to Experience",
        icon: Briefcase,
        run: () => {
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-capabilities",
        label: "Jump to Capabilities & Stack",
        icon: Cpu,
        run: () => {
          document
            .getElementById("capabilities")
            ?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-contact",
        label: "Jump to Contact",
        icon: Mail,
        run: () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "copy-email",
        label: `Copy Email (${portfolioData.profile.email})`,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(portfolioData.profile.email);
          } catch {
            // Ignore clipboard errors
          }
          onClose();
        },
      },
    ],
    [onClose]
  );

  const filtered = actions.filter((action) =>
    action.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-white/[0.12] bg-zinc-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
          <Search className="h-4 w-4 text-emerald-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-zinc-500 hover:text-zinc-200"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center font-mono text-xs text-zinc-500">
              No matching commands found.
            </p>
          ) : (
            filtered.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={action.run}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-zinc-300 transition-colors hover:bg-emerald-500/10 hover:text-emerald-300"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-zinc-500" />
                    <span>{action.label}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-600" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
