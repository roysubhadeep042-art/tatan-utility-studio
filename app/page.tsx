"use client";

import dynamic from "next/dynamic";
import { CategoryDirectory } from "@/components/home/CategoryDirectory";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeFooter } from "@/components/home/HomeFooter";
import { QuickActionsGrid } from "@/components/home/QuickActionsGrid";
import { TabbedCollections } from "@/components/home/TabbedCollections";
import { UniversalDropzone } from "@/components/home/UniversalDropzone";
import { TiltCard } from "@/components/ui/TiltCard";
import { useViewModeStore } from "@/store/useViewModeStore";

const Hero3DCanvas = dynamic(
  () => import("@/components/home/Hero3DCanvas").then((mod) => mod.Hero3DCanvas),
  { ssr: false }
);

const SpatialStage = dynamic(
  () => import("@/components/spatial/SpatialStage").then((mod) => mod.SpatialStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[calc(100vh-var(--header-height))] w-full items-center justify-center bg-[#040202] font-mono text-[12px] tracking-widest text-[#00E5FF]">
        INITIALIZING SPATIAL STUDIO ENGINE...
      </div>
    ),
  }
);

export default function Home() {
  const viewMode = useViewModeStore((s) => s.viewMode);

  if (viewMode !== "studio") {
    return <SpatialStage />;
  }

  return (
    <div className="mx-auto max-w-[1160px] space-y-12 px-4 pt-8 pb-28 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <HeroSection />
        </div>
        <div className="lg:col-span-5">
          <Hero3DCanvas />
        </div>
      </div>

      <TiltCard>
        <UniversalDropzone />
      </TiltCard>

      <TiltCard>
        <QuickActionsGrid />
      </TiltCard>

      <TiltCard>
        <TabbedCollections />
      </TiltCard>

      <CategoryDirectory />

      <HomeFooter />
    </div>
  );
}
