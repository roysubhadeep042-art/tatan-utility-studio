"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";
import { getStudioTheme } from "@/lib/studioThemes";
import { useViewModeStore } from "@/store/useViewModeStore";
import { ORBIT_CATEGORY_NODES } from "./spatialData";

interface OrbitSceneProps {
  active?: boolean;
  wireframe?: boolean;
  showLabels?: boolean;
}

export function OrbitScene({
  active = true,
  wireframe = false,
  showLabels = true,
}: OrbitSceneProps) {
  const router = useRouter();
  const ringRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const hoveredCategoryId = useViewModeStore((s) => s.hoveredCategoryId);
  const setHoveredCategoryId = useViewModeStore((s) => s.setHoveredCategoryId);
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const activeTheme = getStudioTheme(studioTheme);

  const radius = 4.15;

  useFrame((_, delta) => {
    if (!active) return;
    if (ringRef.current && hoveredCategoryId === null) {
      ringRef.current.rotation.y += delta * 0.24;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.35;
      coreRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group visible={active}>
      {/* Central Glowing Privacy Shield Core */}
      <Float speed={active ? 1.8 : 0} rotationIntensity={0.25} floatIntensity={0.35}>
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial
              color={wireframe ? activeTheme.primary : "#ffffff"}
              metalness={0.35}
              roughness={0.18}
              emissive={activeTheme.primary}
              emissiveIntensity={wireframe ? 0.8 : 0.22}
              wireframe={wireframe}
            />
          </mesh>

          <mesh rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[1.52, 0.032, 16, 80]} />
            <meshStandardMaterial
              color={activeTheme.secondary}
              emissive={activeTheme.secondary}
              emissiveIntensity={0.9}
              wireframe={wireframe}
            />
          </mesh>

          <mesh rotation={[-Math.PI / 3, -0.4, 0.2]}>
            <torusGeometry args={[1.76, 0.026, 16, 80]} />
            <meshStandardMaterial
              color={activeTheme.primary}
              emissive={activeTheme.primary}
              emissiveIntensity={0.9}
              wireframe={wireframe}
            />
          </mesh>

          {showLabels && (
            <Html
              position={[0, -1.65, 0]}
              center
              distanceFactor={10}
              style={{
                display: active ? "block" : "none",
                pointerEvents: "none",
              }}
            >
              <div
                className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/95 bg-white/90 px-3 py-1 font-mono text-[10px] font-bold tracking-widest shadow-md backdrop-blur-md"
                style={{ color: activeTheme.primary }}
              >
                PRIVACY SHIELD CORE · 0 BYTES SENT
              </div>
            </Html>
          )}
        </group>
      </Float>

      {/* Tilted Orbital Category Carousel */}
      <group rotation={[0.24, 0, -0.08]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.02, 12, 120]} />
          <meshStandardMaterial
            color={wireframe ? activeTheme.secondary : activeTheme.gridSecondary}
            emissive={activeTheme.primary}
            emissiveIntensity={wireframe ? 0.75 : 0.25}
            wireframe={wireframe}
          />
        </mesh>

        <group ref={ringRef}>
          {ORBIT_CATEGORY_NODES.map((node, idx) => {
            const angle = (idx / ORBIT_CATEGORY_NODES.length) * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const isHovered = hoveredCategoryId === node.id;
            const isDimmed = hoveredCategoryId !== null && !isHovered;
            const activeColor = isHovered ? activeTheme.primary : wireframe ? activeTheme.secondary : activeTheme.primary;

            return (
              <group key={node.id} position={[x, 0, z]}>
                {/* Data trace spoke to core */}
                <mesh
                  position={[-x / 2, 0, -z / 2]}
                  rotation={[0, -angle, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.014, 0.014, radius - 1.5, 6]} />
                  <meshStandardMaterial
                    color={isHovered ? activeTheme.primary : activeTheme.secondary}
                    emissive={isHovered ? activeTheme.primary : activeTheme.secondary}
                    emissiveIntensity={isHovered ? 1.1 : isDimmed ? 0.1 : 0.35}
                    transparent
                    opacity={isDimmed ? 0.22 : 0.75}
                    wireframe={wireframe}
                  />
                </mesh>

                {/* Category 3D node */}
                <mesh
                  scale={isHovered ? 1.28 : isDimmed ? 0.86 : 1}
                  onPointerOver={(e) => {
                    if (!active) return;
                    e.stopPropagation();
                    document.body.style.cursor = "pointer";
                    setHoveredCategoryId(node.id);
                  }}
                  onPointerOut={() => {
                    document.body.style.cursor = "auto";
                    setHoveredCategoryId(null);
                  }}
                  onClick={(e) => {
                    if (!active) return;
                    e.stopPropagation();
                    document.body.style.cursor = "auto";
                    router.push(node.href);
                  }}
                >
                  <octahedronGeometry args={[0.54, 0]} />
                  <meshStandardMaterial
                    color={isHovered ? activeTheme.primary : "#ffffff"}
                    metalness={0.35}
                    roughness={0.2}
                    emissive={activeColor}
                    emissiveIntensity={isHovered ? 0.95 : wireframe ? 0.85 : 0.32}
                    transparent
                    opacity={isDimmed ? 0.35 : 1}
                    wireframe={wireframe}
                  />
                </mesh>

                {/* Orbital Halo */}
                <mesh rotation={[Math.PI / 2, 0, 0]} scale={isHovered ? 1.32 : 1}>
                  <torusGeometry args={[0.72, 0.022, 10, 48]} />
                  <meshStandardMaterial
                    color={isHovered ? activeTheme.primary : activeTheme.secondary}
                    emissive={isHovered ? activeTheme.primary : activeTheme.secondary}
                    emissiveIntensity={isHovered ? 1.2 : 0.45}
                    transparent
                    opacity={isDimmed ? 0.22 : 0.9}
                    wireframe={wireframe}
                  />
                </mesh>

                {/* Interactive Daylight Glass Label */}
                {showLabels && (
                  <Html
                    position={[0, 0.98, 0]}
                    center
                    distanceFactor={10}
                    style={{
                      display: active ? "block" : "none",
                      pointerEvents: active ? "auto" : "none",
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredCategoryId(node.id)}
                      onMouseLeave={() => setHoveredCategoryId(null)}
                      onClick={() => router.push(node.href)}
                      className={[
                        "cursor-pointer whitespace-nowrap rounded-xl border px-3 py-1.5 text-left transition-all duration-200 backdrop-blur-xl",
                        isHovered
                          ? "scale-110 border-[var(--studio-accent)] bg-white/95 shadow-xl"
                          : isDimmed
                            ? "scale-95 border-white/60 bg-white/55 opacity-45 blur-[1.5px]"
                            : "border-white/90 bg-white/85 shadow-md hover:border-[var(--studio-accent)]",
                      ].join(" ")}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: isHovered ? activeTheme.primary : activeTheme.secondary }}
                        />
                        <span className="text-[12px] font-bold tracking-tight text-slate-900">
                          {node.label}
                        </span>
                        <span
                          className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
                          style={{
                            backgroundColor: activeTheme.tint,
                            color: activeTheme.primary,
                          }}
                        >
                          {node.count}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[10px] text-slate-500">
                        {node.subtitle}
                      </div>
                    </button>
                  </Html>
                )}
              </group>
            );
          })}
        </group>
      </group>
    </group>
  );
}
