import { Cpu } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import {
  AiAgentsIcon,
  CloudflareIcon,
  DockerIcon,
  ExpoIcon,
  FastApiIcon,
  LangChainIcon,
  N8nIcon,
  NestJsIcon,
  NextJsIcon,
  NodeJsIcon,
  PaystackIcon,
  PostgresIcon,
  PythonIcon,
  RagIcon,
  RailwayIcon,
  ReactIcon,
  SupabaseIcon,
  TailwindIcon,
  TypeScriptIcon,
  VercelIcon,
} from "./StackIcons";

const stackShowcase = [
  { name: "TypeScript", category: "Language", Icon: TypeScriptIcon },
  { name: "Python", category: "Language & AI", Icon: PythonIcon },
  { name: "Next.js", category: "Frontend", Icon: NextJsIcon },
  { name: "React / Native", category: "Web & Mobile", Icon: ReactIcon },
  { name: "Expo", category: "Mobile", Icon: ExpoIcon },
  { name: "NestJS", category: "Backend", Icon: NestJsIcon },
  { name: "FastAPI", category: "Python API", Icon: FastApiIcon },
  { name: "Node.js", category: "Runtime", Icon: NodeJsIcon },
  { name: "Supabase", category: "BaaS & Auth", Icon: SupabaseIcon },
  { name: "PostgreSQL", category: "Database", Icon: PostgresIcon },
  { name: "Tailwind CSS", category: "Styling", Icon: TailwindIcon },
  { name: "n8n", category: "Automation", Icon: N8nIcon },
  { name: "LangChain", category: "AI Framework", Icon: LangChainIcon },
  { name: "RAG", category: "AI Retrieval", Icon: RagIcon },
  { name: "AI Agents", category: "Autonomous AI", Icon: AiAgentsIcon },
  { name: "Paystack", category: "Payments", Icon: PaystackIcon },
  { name: "Docker", category: "Containers", Icon: DockerIcon },
  { name: "Railway", category: "Cloud", Icon: RailwayIcon },
  { name: "Vercel", category: "Hosting", Icon: VercelIcon },
  { name: "Cloudflare", category: "Edge & DNS", Icon: CloudflareIcon },
];

export function TechStack() {
  return (
    <section id="capabilities" className="scroll-mt-24 py-20">
      <SectionHeader
        index="04 // Tech Stack & Capabilities"
        title="Tools, Stack & Engineering Capabilities"
        subtitle="Core technologies for fullstack product development, AI workflow automation, and production cloud infrastructure."
      />

      {/* Big-icon Tech Stack Grid */}
      <div className="mb-12 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-4">
        {stackShowcase.map(({ name, category, Icon }) => (
          <div
            key={name}
            className="group flex flex-col items-center justify-center gap-3 rounded-xl border border-white/[0.08] bg-zinc-900/40 px-4 py-6 text-center transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-zinc-900/80"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.08] bg-zinc-950/90 shadow-inner transition-transform group-hover:scale-105">
              <Icon className="h-10 w-10" />
            </div>
            <div>
              <div className="text-sm font-semibold text-zinc-100">{name}</div>
              <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                {category}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Capability Pillars */}
      <div className="grid gap-6 lg:grid-cols-3">
        {portfolioData.capabilities.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-white/[0.08] bg-zinc-900/40 p-6 transition-colors hover:border-white/[0.15]"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <Cpu className="h-4 w-4 text-emerald-400" />
              <h3 className="text-base font-semibold text-zinc-100">
                {group.category}
              </h3>
            </div>
            <p className="mb-5 text-xs leading-relaxed text-zinc-400">
              {group.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/[0.08] bg-zinc-950/80 px-2.5 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
