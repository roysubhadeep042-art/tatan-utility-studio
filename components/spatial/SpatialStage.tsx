"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, OrbitControls, PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { ShieldCheck } from "lucide-react";
import { getStudioTheme } from "@/lib/studioThemes";
import { useViewModeStore } from "@/store/useViewModeStore";
import { OrbitScene } from "./OrbitScene";
import { PipelineScene } from "./PipelineScene";
import { ORBIT_CATEGORY_NODES, PIPELINE_TIERS } from "./spatialData";

function TelemetrySampler() {
  const { gl, viewport } = useThree();
  const setTelemetry = useViewModeStore((s) => s.setTelemetry);
  const framesRef = useRef(0);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    framesRef.current += 1;
    elapsedRef.current += delta;
    if (elapsedRef.current >= 0.45) {
      const fps = Math.max(1, Math.round(framesRef.current / elapsedRef.current));
      setTelemetry({
        fps,
        drawCalls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        dpr: Number(viewport.dpr.toFixed(2)),
      });
      framesRef.current = 0;
      elapsedRef.current = 0;
    }
  });

  return null;
}

function BlueprintGrid({ primary, secondary }: { primary: string; secondary: string }) {
  return (
    <group position={[0, -3.1, 0]}>
      <gridHelper args={[24, 24, primary, secondary]} />
    </group>
  );
}

export function SpatialStage() {
  const viewMode = useViewModeStore((s) => s.viewMode);
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const selectedTier = useViewModeStore((s) => s.selectedTier);
  const setSelectedTier = useViewModeStore((s) => s.setSelectedTier);
  const telemetry = useViewModeStore((s) => s.telemetry);
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);

  const activeTheme = getStudioTheme(studioTheme);
  const isBlueprint = viewMode === "blueprint";
  const isPipeline = viewMode === "pipeline";

  return (
    <div
      className="relative h-[calc(100vh-7rem)] min-h-[580px] w-full overflow-hidden text-slate-900"
      style={{ background: activeTheme.backdrop }}
    >
      {/* Top Geist Mono Telemetry Bar */}
      <div className="pointer-events-none absolute inset-x-0 top-4 z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur-xl">
          <ShieldCheck className="h-3.5 w-3.5" style={{ color: activeTheme.primary }} />
          <span className="font-mono text-[11px] font-bold tracking-wider text-slate-800">
            100% LOCAL BROWSER EXECUTION · 0 BYTES UPLOADED
          </span>
        </div>

        {isBlueprint && (
          <div
            className="pointer-events-auto flex flex-wrap items-center gap-3 rounded-full border border-white/90 bg-white/85 px-4 py-1.5 font-mono text-[11px] font-bold shadow-sm backdrop-blur-xl"
            style={{ color: activeTheme.primary }}
          >
            <span>FPS: {telemetry.fps}</span>
            <span className="text-slate-300">|</span>
            <span>DRAWS: {telemetry.drawCalls}</span>
            <span className="text-slate-300">|</span>
            <span>TRIS: {telemetry.triangles.toLocaleString()}</span>
            <span className="text-slate-300">|</span>
            <span>DPR: {telemetry.dpr}x</span>
          </div>
        )}
      </div>

      {/* 3D R3F Transparent Daylight Canvas */}
      <div className="absolute inset-0">
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 1.6, 10.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <PerformanceMonitor
            onDecline={() => setDpr([1, 1.25])}
            onIncline={() => setDpr([1, 2])}
          />
          <AdaptiveDpr pixelated />
          <TelemetrySampler />

          <ambientLight intensity={1.15} />
          <directionalLight position={[6, 10, 8]} intensity={1.45} color="#ffffff" />
          <pointLight position={[6, 6, 6]} intensity={1.8} color={activeTheme.secondary} />
          <pointLight position={[-6, -3, 5]} intensity={1.6} color={activeTheme.primary} />

          {isPipeline ? (
            <PipelineScene wireframe={false} />
          ) : isBlueprint ? (
            <>
              <BlueprintGrid
                primary={activeTheme.gridPrimary}
                secondary={activeTheme.gridSecondary}
              />
              <group position={[-2.9, 0, 0]} scale={0.72}>
                <OrbitScene wireframe />
              </group>
              <group position={[3.2, 0, 0]} scale={0.72}>
                <PipelineScene wireframe />
              </group>
            </>
          ) : (
            <OrbitScene wireframe={false} />
          )}

          <OrbitControls
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            minDistance={5.5}
            maxDistance={16}
            minPolarAngle={Math.PI * 0.18}
            maxPolarAngle={Math.PI * 0.68}
          />

          <EffectComposer>
            <Bloom
              luminanceThreshold={0.9}
              mipmapBlur
              intensity={isBlueprint ? 0.4 : 0.25}
            />
          </EffectComposer>
        </Canvas>
      </div>

      {/* Mode-specific Bright Frosted Glass HUD Overlays */}
      {viewMode === "orbit" && (
        <div className="pointer-events-none absolute bottom-24 left-4 right-4 z-20 mx-auto max-w-4xl">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/95 bg-white/85 p-2.5 shadow-xl backdrop-blur-xl">
            {ORBIT_CATEGORY_NODES.map((node) => (
              <Link
                key={node.id}
                href={node.href}
                className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-slate-800 shadow-2xs transition-all hover:border-[var(--studio-accent)] hover:text-[var(--studio-accent)]"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: activeTheme.primary }}
                />
                <span>{node.label}</span>
                <span className="font-mono text-[10px] text-slate-500">{node.count}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {isPipeline && (
        <div className="pointer-events-none absolute bottom-24 left-4 right-4 z-20 mx-auto max-w-5xl">
          <div className="pointer-events-auto grid grid-cols-1 gap-2.5 md:grid-cols-3">
            {PIPELINE_TIERS.map((tier) => {
              const active = selectedTier === tier.tier;
              const accentColor =
                tier.tier === 2 ? activeTheme.primary : activeTheme.secondary;
              return (
                <button
                  key={tier.tier}
                  type="button"
                  onClick={() => setSelectedTier(tier.tier)}
                  className={[
                    "cursor-pointer rounded-2xl border p-3.5 text-left transition-all backdrop-blur-xl",
                    active
                      ? "border-[var(--studio-accent)] bg-white/95 shadow-xl"
                      : "border-white/90 bg-white/80 shadow-md hover:bg-white",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[10px] font-bold tracking-wider"
                      style={{ color: accentColor }}
                    >
                      {tier.code}
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-slate-700">
                      {tier.metric}
                    </span>
                  </div>
                  <div className="mt-1 text-[13.5px] font-bold text-slate-900">
                    {tier.title}
                  </div>
                  <div className="text-[11px] font-medium text-slate-600">
                    {tier.subtitle}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                    {tier.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {isBlueprint && (
        <div className="pointer-events-none absolute bottom-24 left-4 right-4 z-20 mx-auto flex max-w-2xl justify-center">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/95 bg-white/85 px-4 py-2 font-mono text-[11px] font-semibold text-slate-700 shadow-lg backdrop-blur-xl">
            <span className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeTheme.secondary }}
              />
              SCHEMATIC WIREFRAME
            </span>
            <span className="text-slate-300">·</span>
            <span className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeTheme.primary }}
              />
              SANDBOX COMPUTE TRACE
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-500">DRAG TO ORBIT · SCROLL TO ZOOM</span>
          </div>
        </div>
      )}
    </div>
  );
}
