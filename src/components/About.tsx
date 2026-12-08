import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20">
      <SectionHeader
        index="01 // About"
        title="Software That Solves Real Operational Problems"
        subtitle="Fullstack engineering, system architecture, and AI automation—from initial business requirements to production deployment."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base lg:col-span-8">
          {portfolioData.about.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="lg:col-span-4">
          <div className="rounded-xl border border-white/[0.08] bg-zinc-900/40 p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              Engineering Approach
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>Translate business workflows into clean system architecture</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>Build web, mobile, and backend services end-to-end</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>Integrate payments, auth, and external APIs reliably</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>Automate repetitive operations with AI agents and n8n</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>Extend, modernize, and maintain existing software systems</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
