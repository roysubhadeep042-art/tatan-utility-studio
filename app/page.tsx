"use client";

import dynamic from "next/dynamic";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeFooter } from "@/components/home/HomeFooter";
import { StudioBentoGrid } from "@/components/home/StudioBentoGrid";
import { UniversalDropzone } from "@/components/home/UniversalDropzone";
import { useViewModeStore } from "@/store/useViewModeStore";

const TatanTunnel = dynamic(
  () => import("@/components/spatial/TatanTunnel").then((mod) => mod.TatanTunnel),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[calc(100vh-7rem)] w-full items-center justify-center font-mono text-[12px] font-bold tracking-widest text-slate-600">
        LOADING 3D GLASSMORPHIC TUNNEL...
      </div>
    ),
  },
);

const SpatialStage = dynamic(
  () => import("@/components/spatial/SpatialStage").then((mod) => mod.SpatialStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[calc(100vh-7rem)] w-full items-center justify-center font-mono text-[12px] font-bold tracking-widest text-slate-600">
        INITIALIZING DAYLIGHT SPATIAL ENGINE...
      </div>
    ),
  },
);

export default function Home() {
  const viewMode = useViewModeStore((s) => s.viewMode);

  if (viewMode === "tunnel") {
    return <TatanTunnel />;
  }

  if (viewMode !== "studio") {
    return <SpatialStage />;
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-10 px-4 pt-8 pb-28 sm:px-6">
      <div className="mx-auto max-w-[1060px] space-y-6">
        <HeroSection />
        <UniversalDropzone />
      </div>

      <StudioBentoGrid />

      <HomeFooter />
    </div>
  );
}
