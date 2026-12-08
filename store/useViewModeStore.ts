import { create } from "zustand";
import type { CategoryId } from "@/data/toolsRegistry";
import type { StudioThemeId } from "@/lib/studioThemes";

export type StudioViewMode = "studio" | "tunnel" | "orbit" | "pipeline" | "blueprint";

export interface SpatialTelemetry {
  fps: number;
  drawCalls: number;
  triangles: number;
  dpr: number;
}

interface ViewModeState {
  viewMode: StudioViewMode;
  studioTheme: StudioThemeId;
  activeCategoryFilter: CategoryId | "all";
  hoveredCategoryId: string | null;
  selectedTier: 1 | 2 | 3;
  tunnelIndex: number;
  telemetry: SpatialTelemetry;
  setViewMode: (mode: StudioViewMode) => void;
  setStudioTheme: (theme: StudioThemeId) => void;
  setActiveCategoryFilter: (cat: CategoryId | "all") => void;
  toggleOrbitMode: () => void;
  setHoveredCategoryId: (id: string | null) => void;
  setSelectedTier: (tier: 1 | 2 | 3) => void;
  setTunnelIndex: (idx: number) => void;
  setTelemetry: (telemetry: SpatialTelemetry) => void;
}

export const useViewModeStore = create<ViewModeState>((set) => ({
  viewMode: "studio",
  studioTheme: "deepblue",
  activeCategoryFilter: "all",
  hoveredCategoryId: null,
  selectedTier: 2,
  tunnelIndex: 0,
  telemetry: {
    fps: 60,
    drawCalls: 0,
    triangles: 0,
    dpr: 1,
  },
  setViewMode: (viewMode) => set({ viewMode }),
  setStudioTheme: (studioTheme) => {
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem("tatan:studio-theme", studioTheme);
      }
    } catch {
      // Ignore storage errors
    }
    set({ studioTheme });
  },
  setActiveCategoryFilter: (activeCategoryFilter) => set({ activeCategoryFilter }),
  toggleOrbitMode: () =>
    set((state) => ({
      viewMode: state.viewMode === "studio" ? "orbit" : "studio",
    })),
  setHoveredCategoryId: (hoveredCategoryId) => set({ hoveredCategoryId }),
  setSelectedTier: (selectedTier) => set({ selectedTier }),
  setTunnelIndex: (tunnelIndex) => set({ tunnelIndex }),
  setTelemetry: (telemetry) => set({ telemetry }),
}));
