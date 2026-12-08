interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-2">
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-emerald-400">
        <span>{index}</span>
        <span className="h-px w-8 bg-emerald-500/40" />
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
