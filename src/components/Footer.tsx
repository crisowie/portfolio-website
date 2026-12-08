import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-zinc-500 sm:flex-row sm:px-6">
        <p>
          © 2026 {portfolioData.profile.name} · {portfolioData.profile.brand}
        </p>
        <p className="flex items-center gap-2">
          <span>Press</span>
          <kbd className="rounded border border-white/[0.1] bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-300">
            ⌘K
          </kbd>
          <span>to navigate</span>
        </p>
      </div>
    </footer>
  );
}
