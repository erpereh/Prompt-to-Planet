"use client";

interface GenerationLoaderProps {
  readonly active: boolean;
  readonly status: string;
}

export function GenerationLoader({ active, status }: GenerationLoaderProps) {
  return (
    <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-cyan-200/20 bg-black/45 px-4 py-3 text-sm text-cyan-100 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <span
          className={`h-2.5 w-2.5 rounded-full ${active ? "animate-pulse bg-lime-300" : "bg-cyan-300"}`}
        />
        <span>{status}</span>
      </div>
    </div>
  );
}
