"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useViewModeStore } from "@/store/useViewModeStore";
import { PIPELINE_TIERS } from "./spatialData";

interface PipelineSceneProps {
  wireframe?: boolean;
}

export function PipelineScene({ wireframe = false }: PipelineSceneProps) {
  const selectedTier = useViewModeStore((s) => s.selectedTier);
  const setSelectedTier = useViewModeStore((s) => s.setSelectedTier);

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
    <group ref={stackRef} rotation={[0.08, -0.35, 0]}>
      {/* 3-Tier Exploded Hardware/Browser Stack */}
      {PIPELINE_TIERS.map((tier) => {
        const isSelected = selectedTier === tier.tier;
        const traceColor = wireframe ? (tier.tier === 2 ? "#FF5500" : "#00E5FF") : tier.accent;

        return (
          <group
            key={tier.tier}
            position={[0, tier.y, 0]}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedTier(tier.tier);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            {/* Brushed dark chrome base chassis */}
            <mesh scale={isSelected ? 1.04 : 1}>
              <boxGeometry args={[3.9, 0.44, 2.5]} />
              <meshStandardMaterial
                color={wireframe ? traceColor : isSelected ? "#1d2029" : "#111318"}
                metalness={0.86}
                roughness={0.28}
                emissive={traceColor}
                emissiveIntensity={wireframe ? 1.25 : isSelected ? 0.38 : 0.12}
                wireframe={wireframe}
              />
            </mesh>

            {/* Glowing perimeter trace rim */}
            <mesh position={[0, 0.23, 0]} scale={isSelected ? 1.04 : 1}>
              <boxGeometry args={[3.94, 0.035, 2.54]} />
              <meshStandardMaterial
                color={traceColor}
                emissive={traceColor}
                emissiveIntensity={isSelected ? 2.2 : 1.1}
                wireframe={wireframe}
              />
            </mesh>

            {/* Procedural compute modules on Tier 2 / Bus bars on Tiers 1 & 3 */}
            {[-1.1, 0, 1.1].map((offsetX, idx) => (
              <mesh key={idx} position={[offsetX, 0.34, 0]}>
                <boxGeometry args={[0.72, tier.tier === 2 ? 0.24 : 0.12, 1.45]} />
                <meshStandardMaterial
                  color={wireframe ? traceColor : "#1b1e27"}
                  metalness={0.9}
                  roughness={0.22}
                  emissive={traceColor}
                  emissiveIntensity={isSelected ? 0.75 : 0.28}
                  wireframe={wireframe}
                />
              </mesh>
            ))}

            {/* Tier floating tag */}
            <Html position={[2.45, 0.05, 0]} center distanceFactor={10}>
              <button
                type="button"
                onClick={() => setSelectedTier(tier.tier)}
                className={[
                  "cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-left transition-all backdrop-blur-md",
                  isSelected
                    ? "border-[#FF5500] bg-[#140a05]/95 shadow-[0_0_20px_rgba(255,85,0,0.4)]"
                    : "border-white/15 bg-[#090a0e]/85 hover:border-[#00E5FF]",
                ].join(" ")}
              >
                <div className="font-mono text-[9.5px] font-bold tracking-widest" style={{ color: tier.accent }}>
                  {tier.code}
                </div>
                <div className="text-[12px] font-bold text-white">{tier.title}</div>
              </button>
            </Html>
          </group>
        );
      })}

      {/* Animated Glowing Splines connecting Tiers 1 -> 2 -> 3 */}
      <mesh>
        <tubeGeometry args={[curveA, 48, 0.03, 8, false]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={1.9}
          wireframe={wireframe}
        />
      </mesh>
      <mesh>
        <tubeGeometry args={[curveB, 48, 0.03, 8, false]} />
        <meshStandardMaterial
          color="#FF5500"
          emissive="#FF5500"
          emissiveIntensity={2.0}
          wireframe={wireframe}
        />
      </mesh>

      {/* Moving Data Packets */}
      <mesh ref={packetARef}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={3.2} />
      </mesh>
      <mesh ref={packetBRef}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color="#FF5500" emissive="#FF5500" emissiveIntensity={3.2} />
      </mesh>
    </group>
  );
}
