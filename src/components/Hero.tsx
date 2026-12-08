"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Globe,
  MapPin,
  TerminalSquare,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const { profile } = portfolioData;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <section className="relative pb-20 pt-16 sm:pb-24 sm:pt-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{profile.availability}</span>
          </div>

          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
            {profile.name} · {profile.title}
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {profile.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-emerald-400"
            >
              <span>Explore Case Studies</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-zinc-900/80 px-4 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-500/40 hover:bg-zinc-900"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied {profile.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{profile.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-zinc-400">
            <a
              href={profile.brandUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <Building2 className="h-4 w-4 text-emerald-400" />
              <span>{profile.brand}</span>
            </a>
            <a
              href={profile.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <Globe className="h-4 w-4" />
              <span>{profile.handle}</span>
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-zinc-500">
              <MapPin className="h-4 w-4" />
              <span>{profile.location}</span>
            </span>
          </div>
        </div>

        {/* Developer Terminal / System Spec Card */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-zinc-900/60 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-zinc-900/90 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <TerminalSquare className="h-3.5 w-3.5 text-emerald-400" />
                <span>profile.json</span>
              </div>
            </div>

            <div className="space-y-4 p-5 font-mono text-xs leading-relaxed">
              <div className="space-y-1">
                <p className="text-zinc-500">{"// identity"}</p>
                <p>
                  <span className="text-emerald-400">name:</span>{" "}
                  <span className="text-zinc-200">&quot;{profile.fullName}&quot;</span>
                </p>
                <p>
                  <span className="text-emerald-400">brand:</span>{" "}
                  <span className="text-zinc-200">&quot;{profile.brand}&quot;</span>
                </p>
                <p>
                  <span className="text-emerald-400">location:</span>{" "}
                  <span className="text-zinc-200">&quot;{profile.location}&quot;</span>
                </p>
              </div>

              <div className="border-t border-white/[0.08] pt-4">
                <p className="mb-2.5 text-zinc-500">{"// domains & industries"}</p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.industries.map((domain) => (
                    <span
                      key={domain}
                      className="rounded-md border border-white/[0.08] bg-zinc-950/70 px-2 py-1 text-[11px] text-zinc-300"
                    >
                      {domain}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
