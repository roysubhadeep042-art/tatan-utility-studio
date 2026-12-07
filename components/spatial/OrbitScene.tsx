"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";
import { useViewModeStore } from "@/store/useViewModeStore";
import { ORBIT_CATEGORY_NODES } from "./spatialData";

interface OrbitSceneProps {
  wireframe?: boolean;
}

export function OrbitScene({ wireframe = false }: OrbitSceneProps) {
  const router = useRouter();
  const ringRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const hoveredCategoryId = useViewModeStore((s) => s.hoveredCategoryId);
  const setHoveredCategoryId = useViewModeStore((s) => s.setHoveredCategoryId);

  const radius = 4.15;

  useFrame((_, delta) => {
    if (ringRef.current && hoveredCategoryId === null) {
      ringRef.current.rotation.y += delta * 0.24;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.35;
      coreRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group>
      {/* Central Glowing Privacy Shield Core */}
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.35}>
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial
              color={wireframe ? "#00E5FF" : "#14161c"}
              metalness={0.88}
              roughness={0.2}
              emissive={wireframe ? "#00E5FF" : "#00E5FF"}
              emissiveIntensity={wireframe ? 1.4 : 0.35}
              wireframe={wireframe}
            />
          </mesh>

          <mesh rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[1.52, 0.03, 16, 80]} />
            <meshStandardMaterial
              color="#00E5FF"
              emissive="#00E5FF"
              emissiveIntensity={1.9}
              wireframe={wireframe}
            />
          </mesh>

          <mesh rotation={[-Math.PI / 3, -0.4, 0.2]}>
            <torusGeometry args={[1.76, 0.025, 16, 80]} />
            <meshStandardMaterial
              color="#FF5500"
              emissive="#FF5500"
              emissiveIntensity={2.0}
              wireframe={wireframe}
            />
          </mesh>

          {!wireframe && (
            <Html position={[0, -1.65, 0]} center distanceFactor={10}>
              <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-[#00E5FF]/40 bg-[#040202]/85 px-3 py-1 font-mono text-[10px] font-semibold tracking-widest text-[#00E5FF] backdrop-blur-md">
                PRIVACY SHIELD CORE · 0 BYTES SENT
              </div>
            </Html>
          )}
        </group>
      </Float>

      {/* Tilted Orbital Category Carousel */}
      <group rotation={[0.24, 0, -0.08]}>
        {/* Orbital track ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.018, 12, 120]} />
          <meshStandardMaterial
            color={wireframe ? "#FF5500" : "#27272a"}
            emissive={wireframe ? "#FF5500" : "#00E5FF"}
            emissiveIntensity={wireframe ? 1.4 : 0.4}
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
            const activeColor = isHovered ? "#FF5500" : wireframe ? "#00E5FF" : node.accent;

            return (
              <group key={node.id} position={[x, 0, z]}>
                {/* Data trace spoke to core */}
                <mesh
                  position={[-x / 2, 0, -z / 2]}
                  rotation={[0, -angle, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.012, 0.012, radius - 1.5, 6]} />
                  <meshStandardMaterial
                    color={isHovered ? "#FF5500" : "#00E5FF"}
                    emissive={isHovered ? "#FF5500" : "#00E5FF"}
                    emissiveIntensity={isHovered ? 2.2 : isDimmed ? 0.15 : 0.55}
                    transparent
                    opacity={isDimmed ? 0.25 : 0.75}
                    wireframe={wireframe}
                  />
                </mesh>

                {/* Category 3D node */}
                <mesh
                  scale={isHovered ? 1.28 : isDimmed ? 0.86 : 1}
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    document.body.style.cursor = "pointer";
                    setHoveredCategoryId(node.id);
                  }}
                  onPointerOut={() => {
                    document.body.style.cursor = "auto";
                    setHoveredCategoryId(null);
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    document.body.style.cursor = "auto";
                    router.push(node.href);
                  }}
                >
                  <octahedronGeometry args={[0.54, 0]} />
                  <meshStandardMaterial
                    color={isHovered ? "#FF5500" : "#18181b"}
                    metalness={0.8}
                    roughness={0.22}
                    emissive={activeColor}
                    emissiveIntensity={isHovered ? 2.2 : wireframe ? 1.4 : 0.65}
                    transparent
                    opacity={isDimmed ? 0.3 : 1}
                    wireframe={wireframe}
                  />
                </mesh>

                {/* Orbital Halo */}
                <mesh rotation={[Math.PI / 2, 0, 0]} scale={isHovered ? 1.32 : 1}>
                  <torusGeometry args={[0.72, 0.02, 10, 48]} />
                  <meshStandardMaterial
                    color={isHovered ? "#FF5500" : activeColor}
                    emissive={isHovered ? "#FF5500" : activeColor}
                    emissiveIntensity={isHovered ? 2.4 : 0.9}
                    transparent
                    opacity={isDimmed ? 0.2 : 0.9}
                    wireframe={wireframe}
                  />
                </mesh>

                {/* Interactive HTML Label */}
                <Html position={[0, 0.98, 0]} center distanceFactor={10}>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredCategoryId(node.id)}
                    onMouseLeave={() => setHoveredCategoryId(null)}
                    onClick={() => router.push(node.href)}
                    className={[
                      "cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-left transition-all duration-200 backdrop-blur-md",
                      isHovered
                        ? "scale-110 border-[#FF5500] bg-[#140a05]/95 shadow-[0_0_24px_rgba(255,85,0,0.45)]"
                        : isDimmed
                          ? "scale-95 border-white/10 bg-[#0b0d12]/60 opacity-35 blur-[1.5px]"
                          : "border-white/15 bg-[#0b0d12]/85 hover:border-[#FF5500]",
                    ].join(" ")}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: isHovered ? "#FF5500" : node.accent }}
                      />
                      <span className="text-[12px] font-bold tracking-tight text-white">
                        {node.label}
                      </span>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/80">
                        {node.count}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[10px] text-white/60">
                      {node.subtitle}
                    </div>
                  </button>
                </Html>
              </group>
            );
          })}
        </group>
      </group>
    </group>
  );
}
