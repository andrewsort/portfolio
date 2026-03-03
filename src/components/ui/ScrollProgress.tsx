"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px]">
      <div
        className="h-full transition-all duration-100"
        style={{
          width: `${progress * 100}%`,
          background: "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary))",
          boxShadow: "0 0 10px var(--accent-primary), 0 0 20px var(--accent-secondary)",
        }}
      />
    </div>
  );
}
