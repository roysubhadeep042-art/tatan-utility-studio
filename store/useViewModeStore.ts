import { create } from "zustand";

export type StudioViewMode = "studio" | "orbit" | "pipeline" | "blueprint";

export interface SpatialTelemetry {
  fps: number;
  drawCalls: number;
  triangles: number;
  dpr: number;
}

interface ViewModeState {
  viewMode: StudioViewMode;
  hoveredCategoryId: string | null;
  selectedTier: 1 | 2 | 3;
  telemetry: SpatialTelemetry;
  setViewMode: (mode: StudioViewMode) => void;
  toggleOrbitMode: () => void;
  setHoveredCategoryId: (id: string | null) => void;
  setSelectedTier: (tier: 1 | 2 | 3) => void;
  setTelemetry: (telemetry: SpatialTelemetry) => void;
}

export const useViewModeStore = create<ViewModeState>((set) => ({
  viewMode: "studio",
  hoveredCategoryId: null,
  selectedTier: 2,
  telemetry: {
    fps: 60,
    drawCalls: 0,
    triangles: 0,
    dpr: 1,
  },
  setViewMode: (viewMode) => set({ viewMode }),
  toggleOrbitMode: () =>
    set((state) => ({
      viewMode: state.viewMode === "studio" ? "orbit" : "studio",
    })),
  setHoveredCategoryId: (hoveredCategoryId) => set({ hoveredCategoryId }),
  setSelectedTier: (selectedTier) => set({ selectedTier }),
  setTelemetry: (telemetry) => set({ telemetry }),
}));
