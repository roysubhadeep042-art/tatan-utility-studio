"use client";

import { motion } from "framer-motion";
import { Box, Cpu, Layers, LayoutGrid, Orbit } from "lucide-react";
import { getStudioTheme } from "@/lib/studioThemes";
import { useViewModeStore, type StudioViewMode } from "@/store/useViewModeStore";

const MODES: { id: StudioViewMode; label: string; icon: typeof LayoutGrid }[] = [
  { id: "studio", label: "STUDIO", icon: LayoutGrid },
  { id: "tunnel", label: "TUNNEL", icon: Layers },
  { id: "orbit", label: "ORBIT", icon: Orbit },
  { id: "pipeline", label: "PIPELINE", icon: Cpu },
  { id: "blueprint", label: "BLUEPRINT", icon: Box },
];

export function ViewModeSwitcher() {
  const viewMode = useViewModeStore((s) => s.viewMode);
  const setViewMode = useViewModeStore((s) => s.setViewMode);
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const activeTheme = getStudioTheme(studioTheme);

  return (
    <div
      role="navigation"
      aria-label="Studio viewing modes"
      className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 rounded-full border border-white bg-white/85 p-1.5 text-slate-900 shadow-xl backdrop-blur-xl"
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
              active ? "text-white" : "text-slate-600 hover:text-slate-900",
            ].join(" ")}
          >
            {active && (
              <motion.span
                layoutId="view-mode-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${activeTheme.primary}, ${activeTheme.secondary})`,
                }}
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
