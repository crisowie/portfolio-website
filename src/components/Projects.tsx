"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Layers,
  MapPin,
} from "lucide-react";
import { portfolioData, type ProjectCaseStudy } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

function CaseStudyCard({ project }: { project: ProjectCaseStudy }) {
  const [expanded, setExpanded] = useState(project.tier === "client");

  return (
    <article className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-zinc-900/40 p-6 transition-colors hover:border-emerald-500/35 hover:bg-zinc-900/60">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-950 text-emerald-400">
              <FolderGit2 className="h-4 w-4" />
            </span>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                {project.tierLabel}
              </span>
              <div className="font-mono text-xs text-zinc-500">
                {project.industry}
                {project.location ? ` · ${project.location}` : ""}
              </div>
            </div>
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              <span>Visit</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-zinc-100">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-zinc-400">
          Role: {project.role}
        </p>

        {project.statusNote && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-md border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-200">
            <span>{project.statusNote}</span>
          </div>
        )}

        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          {project.tagline}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>

        {project.components.length > 0 && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 transition-colors hover:text-emerald-300"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>
                {expanded ? "Hide" : "Show"} system components (
                {project.components.length})
              </span>
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            {expanded && (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {project.components.map((comp) => (
                  <div
                    key={comp.name}
                    className="rounded-lg border border-white/[0.06] bg-zinc-950/70 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs font-semibold text-zinc-200">
                        {comp.name}
                      </h4>
                      {comp.status && (
                        <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                          {comp.status}
                        </span>
                      )}
                    </div>
                    <ul className="mt-2 space-y-1">
                      {comp.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.06] bg-zinc-950/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.location && (
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
            <MapPin className="h-3 w-3" />
            {project.location}
          </span>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const clientEngagements = portfolioData.projects.filter(
    (p) => p.tier === "client"
  );
  const personalProducts = portfolioData.projects.filter(
    (p) => p.tier === "product"
  );
  const concepts = portfolioData.projects.filter((p) => p.tier === "concept");

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <SectionHeader
        index="02 // Case Studies & Products"
        title="Selected Work & Product Initiatives"
        subtitle="Structured into featured client engagements, independently developed products, and early-stage product concepts."
      />

      <div className="space-y-14">
        <div>
          <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-zinc-400">
            Featured Client Engagements
          </h3>
          <div className="space-y-6">
            {clientEngagements.map((project) => (
              <CaseStudyCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-zinc-400">
            Independently Developed Products &amp; Brand
          </h3>
          <div className="grid gap-6 lg:grid-cols-2">
            {personalProducts.map((project) => (
              <CaseStudyCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-zinc-400">
            Additional Product Concepts
          </h3>
          <div className="grid gap-6">
            {concepts.map((project) => (
              <CaseStudyCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
