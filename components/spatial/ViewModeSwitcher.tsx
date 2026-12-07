"use client";

import { motion } from "framer-motion";
import { Box, Cpu, LayoutGrid, Orbit } from "lucide-react";
import { useViewModeStore, type StudioViewMode } from "@/store/useViewModeStore";

const MODES: { id: StudioViewMode; label: string; icon: typeof LayoutGrid }[] = [
  { id: "studio", label: "STUDIO", icon: LayoutGrid },
  { id: "orbit", label: "ORBIT", icon: Orbit },
  { id: "pipeline", label: "PIPELINE", icon: Cpu },
  { id: "blueprint", label: "BLUEPRINT", icon: Box },
];

export function ViewModeSwitcher() {
  const viewMode = useViewModeStore((s) => s.viewMode);
  const setViewMode = useViewModeStore((s) => s.setViewMode);

  return (
    <div
      role="navigation"
      aria-label="Studio viewing modes"
      className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/15 bg-[#0b0d13]/90 p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.45)] backdrop-blur-xl"
    >
      {MODES.map((mode) => {
        const Icon = mode.icon;
        const active = viewMode === mode.id;
        return (
          <button
            key={mode.id}
            type="button"
            onClick={() => setViewMode(mode.id)}
            aria-pressed={active}
            className={[
              "relative flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wider transition-colors",
              active ? "text-white" : "text-white/65 hover:text-white",
            ].join(" ")}
          >
            {active && (
              <motion.span
                layoutId="view-mode-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF5500] to-[#4f46e5] shadow-[0_0_18px_rgba(255,85,0,0.45)]"
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10">{mode.label}</span>
          </button>
        );
      })}
    </div>
  );
}
