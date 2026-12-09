"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { getStudioTheme } from "@/lib/studioThemes";
import { useViewModeStore } from "@/store/useViewModeStore";
import { PIPELINE_TIERS } from "./spatialData";

interface PipelineSceneProps {
  active?: boolean;
  wireframe?: boolean;
  showLabels?: boolean;
}

export function PipelineScene({
  active = true,
  wireframe = false,
  showLabels = true,
}: PipelineSceneProps) {
  const selectedTier = useViewModeStore((s) => s.selectedTier);
  const setSelectedTier = useViewModeStore((s) => s.setSelectedTier);
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const activeTheme = getStudioTheme(studioTheme);

  const stackRef = useRef<THREE.Group>(null);
  const packetARef = useRef<THREE.Mesh>(null);
  const packetBRef = useRef<THREE.Mesh>(null);

  const { curveA, curveB } = useMemo(() => {
    const a = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.85, 2.0, 0.8),
      new THREE.Vector3(-2.3, 1.0, 1.1),
      new THREE.Vector3(-1.85, 0.0, 0.8),
      new THREE.Vector3(-2.3, -1.0, 1.1),
      new THREE.Vector3(-1.85, -2.0, 0.8),
    ]);
    const b = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.85, 2.0, -0.8),
      new THREE.Vector3(2.3, 1.0, -1.1),
      new THREE.Vector3(1.85, 0.0, -0.8),
      new THREE.Vector3(2.3, -1.0, -1.1),
      new THREE.Vector3(1.85, -2.0, -0.8),
    ]);
    return { curveA: a, curveB: b };
  }, []);

  useFrame((state, delta) => {
    if (!active) return;
    if (stackRef.current) {
      stackRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.28) * 0.14;
    }
    const t = (state.clock.elapsedTime * 0.32) % 1;
    if (packetARef.current) {
      packetARef.current.position.copy(curveA.getPointAt(t));
      packetARef.current.rotation.y += delta * 3;
    }
    const t2 = (state.clock.elapsedTime * 0.32 + 0.5) % 1;
    if (packetBRef.current) {
      packetBRef.current.position.copy(curveB.getPointAt(t2));
      packetBRef.current.rotation.y += delta * 3;
    }
  });

  return (
    <group ref={stackRef} rotation={[0.08, -0.35, 0]} visible={active}>
      {/* 3-Tier Exploded Daylight Ceramic/Chrome Stack */}
      {PIPELINE_TIERS.map((tier) => {
        const isSelected = selectedTier === tier.tier;
        const traceColor =
          tier.tier === 2 ? activeTheme.primary : activeTheme.secondary;

        return (
          <group
            key={tier.tier}
            position={[0, tier.y, 0]}
            onClick={(e) => {
              if (!active) return;
              e.stopPropagation();
              setSelectedTier(tier.tier);
            }}
            onPointerOver={() => {
              if (!active) return;
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            {/* Bright frosted ceramic slab */}
            <mesh scale={isSelected ? 1.04 : 1}>
              <boxGeometry args={[3.9, 0.44, 2.5]} />
              <meshStandardMaterial
                color={wireframe ? traceColor : isSelected ? "#ffffff" : "#f1f5f9"}
                metalness={0.28}
                roughness={0.22}
                emissive={traceColor}
                emissiveIntensity={wireframe ? 0.85 : isSelected ? 0.24 : 0.08}
                wireframe={wireframe}
              />
            </mesh>

            {/* Glowing perimeter trace rim */}
            <mesh position={[0, 0.23, 0]} scale={isSelected ? 1.04 : 1}>
              <boxGeometry args={[3.94, 0.04, 2.54]} />
              <meshStandardMaterial
                color={traceColor}
                emissive={traceColor}
                emissiveIntensity={isSelected ? 1.2 : 0.55}
                wireframe={wireframe}
              />
            </mesh>

            {/* Procedural compute modules */}
            {[-1.1, 0, 1.1].map((offsetX, idx) => (
              <mesh key={idx} position={[offsetX, 0.34, 0]}>
                <boxGeometry args={[0.72, tier.tier === 2 ? 0.24 : 0.12, 1.45]} />
                <meshStandardMaterial
                  color={wireframe ? traceColor : "#e2e8f0"}
                  metalness={0.35}
                  roughness={0.2}
                  emissive={traceColor}
                  emissiveIntensity={isSelected ? 0.45 : 0.15}
                  wireframe={wireframe}
                />
              </mesh>
            ))}

            {/* Tier floating glass tag */}
            {showLabels && (
              <Html
                position={[2.45, 0.05, 0]}
                center
                distanceFactor={10}
                style={{
                  display: active ? "block" : "none",
                  pointerEvents: active ? "auto" : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedTier(tier.tier)}
                  className={[
                    "cursor-pointer whitespace-nowrap rounded-xl border px-3 py-1.5 text-left transition-all backdrop-blur-xl",
                    isSelected
                      ? "border-[var(--studio-accent)] bg-white/95 shadow-lg"
                      : "border-white/90 bg-white/85 shadow-sm hover:border-[var(--studio-accent)]",
                  ].join(" ")}
                >
                  <div
                    className="font-mono text-[9.5px] font-bold tracking-widest"
                    style={{ color: traceColor }}
                  >
                    {tier.code}
                  </div>
                  <div className="text-[12px] font-bold text-slate-900">{tier.title}</div>
                </button>
              </Html>
            )}
          </group>
        );
      })}

      {/* Animated Glowing Splines connecting Tiers 1 -> 2 -> 3 */}
      <mesh>
        <tubeGeometry args={[curveA, 48, 0.03, 8, false]} />
        <meshStandardMaterial
          color={activeTheme.secondary}
          emissive={activeTheme.secondary}
          emissiveIntensity={1.0}
          wireframe={wireframe}
        />
      </mesh>
      <mesh>
        <tubeGeometry args={[curveB, 48, 0.03, 8, false]} />
        <meshStandardMaterial
          color={activeTheme.primary}
          emissive={activeTheme.primary}
          emissiveIntensity={1.0}
          wireframe={wireframe}
        />
      </mesh>

      {/* Moving Data Packets */}
      <mesh ref={packetARef}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial
          color={activeTheme.secondary}
          emissive={activeTheme.secondary}
          emissiveIntensity={1.4}
        />
      </mesh>
      <mesh ref={packetBRef}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial
          color={activeTheme.primary}
          emissive={activeTheme.primary}
          emissiveIntensity={1.4}
        />
      </mesh>
    </group>
  );
}
