import { Briefcase } from "lucide-react";
import { portfolioData, type ExperienceItem } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

function getBadgeClasses(type: ExperienceItem["type"]) {
  if (type === "Independent Practice") {
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
  }
  if (type === "Client Engagement") {
    return "border-sky-500/30 bg-sky-500/10 text-sky-300";
  }
  return "border-violet-500/30 bg-violet-500/10 text-violet-300";
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20">
      <SectionHeader
        index="03 // Experience"
        title="Engineering Practice & Client Engagements"
        subtitle="Independent software engineering, multi-application client engagements, and self-initiated product development."
      />

      <div className="relative space-y-8 border-l border-white/[0.1] pl-6 sm:pl-8">
        {portfolioData.experience.map((item) => (
          <div key={item.id} className="relative">
            <span className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-emerald-500/50 bg-zinc-950 sm:-left-[41px]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>

            <div className="rounded-xl border border-white/[0.08] bg-zinc-900/40 p-6 transition-colors hover:border-white/[0.15]">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">
                    {item.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
                      <Briefcase className="h-3.5 w-3.5" />
                      {item.organization}
                    </span>
                    {item.location && (
                      <>
                        <span className="text-zinc-600">·</span>
                        <span>{item.location}</span>
                      </>
                    )}
                  </div>
                </div>

                <span
                  className={`w-fit rounded-md border px-2.5 py-1 font-mono text-[11px] ${getBadgeClasses(
                    item.type
                  )}`}
                >
                  {item.periodLabel}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.06] bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
