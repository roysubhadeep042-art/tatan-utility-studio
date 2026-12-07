"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, OrbitControls, PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { ShieldCheck } from "lucide-react";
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

function BlueprintGrid() {
  return (
    <group position={[0, -3.1, 0]}>
      <gridHelper args={[24, 24, "#00E5FF", "#1e293b"]} />
    </group>
  );
}

export function SpatialStage() {
  const viewMode = useViewModeStore((s) => s.viewMode);
  const selectedTier = useViewModeStore((s) => s.selectedTier);
  const setSelectedTier = useViewModeStore((s) => s.setSelectedTier);
  const telemetry = useViewModeStore((s) => s.telemetry);
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);

  const isBlueprint = viewMode === "blueprint";
  const isPipeline = viewMode === "pipeline";

  return (
    <div className="relative h-full min-h-[calc(100vh-var(--header-height))] w-full overflow-hidden bg-[#040202] text-white">
      {/* Subtle brushed chrome / fiery radial atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(255,85,0,0.12) 0%, rgba(0,229,255,0.06) 34%, rgba(4,2,2,0.98) 74%)",
        }}
      />

      {/* Top Geist Mono Telemetry Bar */}
      <div className="pointer-events-none absolute inset-x-0 top-4 z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0b0d12]/80 px-3.5 py-1.5 backdrop-blur-md">
          <ShieldCheck className="h-3.5 w-3.5 text-[#00E5FF]" />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-white/90">
            100% LOCAL BROWSER EXECUTION · 0 BYTES UPLOADED
          </span>
        </div>

        {isBlueprint && (
          <div className="pointer-events-auto flex flex-wrap items-center gap-3 rounded-lg border border-[#00E5FF]/35 bg-[#040a10]/85 px-3.5 py-1.5 font-mono text-[11px] text-[#00E5FF] backdrop-blur-md">
            <span>FPS: {telemetry.fps}</span>
            <span className="text-white/30">|</span>
            <span>DRAWS: {telemetry.drawCalls}</span>
            <span className="text-white/30">|</span>
            <span>TRIS: {telemetry.triangles.toLocaleString()}</span>
            <span className="text-white/30">|</span>
            <span>DPR: {telemetry.dpr}x</span>
          </div>
        )}
      </div>

      {/* 3D R3F Canvas */}
      <div className="absolute inset-0">
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 1.6, 10.2], fov: 42 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#040202"]} />
          <fog attach="fog" args={["#040202", 14, 28]} />

          <PerformanceMonitor
            onDecline={() => setDpr([1, 1.25])}
            onIncline={() => setDpr([1, 2])}
          />
          <AdaptiveDpr pixelated />
          <TelemetrySampler />

          <ambientLight intensity={0.55} />
          <pointLight position={[6, 7, 6]} intensity={2.6} color="#00E5FF" />
          <pointLight position={[-6, -4, 5]} intensity={2.4} color="#FF5500" />
          <directionalLight position={[0, 8, 4]} intensity={0.9} color="#ffffff" />

          {isPipeline ? (
            <PipelineScene wireframe={false} />
          ) : isBlueprint ? (
            <>
              <BlueprintGrid />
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
              luminanceThreshold={0.75}
              mipmapBlur
              intensity={isBlueprint ? 0.95 : 0.7}
            />
          </EffectComposer>
        </Canvas>
      </div>

      {/* Mode-specific Interactive Side/Bottom Overlays */}
      {viewMode === "orbit" && (
        <div className="pointer-events-none absolute bottom-24 left-4 right-4 z-20 mx-auto max-w-4xl">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#090a0f]/80 p-2.5 backdrop-blur-md">
            {ORBIT_CATEGORY_NODES.map((node) => (
              <Link
                key={node.id}
                href={node.href}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-[12px] font-semibold text-white/90 transition-colors hover:border-[#FF5500] hover:bg-[#FF5500]/15"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: node.accent }}
                />
                <span>{node.label}</span>
                <span className="font-mono text-[10px] text-white/60">{node.count}</span>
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
              return (
                <button
                  key={tier.tier}
                  type="button"
                  onClick={() => setSelectedTier(tier.tier)}
                  className={[
                    "cursor-pointer rounded-xl border p-3.5 text-left transition-all backdrop-blur-md",
                    active
                      ? "border-[#FF5500] bg-[#160a04]/90 shadow-[0_0_24px_rgba(255,85,0,0.28)]"
                      : "border-white/15 bg-[#090b10]/80 hover:border-[#00E5FF]",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[10px] font-bold tracking-wider"
                      style={{ color: tier.accent }}
                    >
                      {tier.code}
                    </span>
                    <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9.5px] text-white/80">
                      {tier.metric}
                    </span>
                  </div>
                  <div className="mt-1 text-[13.5px] font-bold text-white">
                    {tier.title}
                  </div>
                  <div className="text-[11px] font-medium text-white/75">
                    {tier.subtitle}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-white/60">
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
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 rounded-xl border border-[#00E5FF]/30 bg-[#040a10]/85 px-4 py-2.5 font-mono text-[11px] text-white/85 backdrop-blur-md">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#00E5FF]" />
              SCHEMATIC WIREFRAME
            </span>
            <span className="text-white/30">·</span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
              SANDBOX COMPUTE TRACE
            </span>
            <span className="text-white/30">·</span>
            <span className="text-white/60">DRAG TO ORBIT · SCROLL TO ZOOM</span>
          </div>
        </div>
      )}
    </div>
  );
}
