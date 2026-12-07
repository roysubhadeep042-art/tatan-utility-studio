"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x2dd4bf, 3, 50);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xd97706, 3, 50);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // 1. Metallic Emerald Torus Knot
    const torusGeometry = new THREE.TorusKnotGeometry(1.1, 0.35, 128, 32);
    const torusMaterial = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      metalness: 0.85,
      roughness: 0.18,
    });
    const torusKnot = new THREE.Mesh(torusGeometry, torusMaterial);
    torusKnot.position.set(-0.8, 0.2, 0);
    scene.add(torusKnot);

    // 2. Warm Amber Glass Sphere
    const sphereGeometry = new THREE.SphereGeometry(0.8, 64, 64);
    const sphereMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      metalness: 0.1,
      roughness: 0.1,
      transmission: 0.9,
      thickness: 1.2,
      ior: 1.5,
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(1.4, -0.6, -0.5);
    scene.add(sphere);

    // 3. Faceted Prism (Octahedron)
    const prismGeometry = new THREE.OctahedronGeometry(0.9, 0);
    const prismMaterial = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      metalness: 0.6,
      roughness: 0.25,
      wireframe: false,
    });
    const prism = new THREE.Mesh(prismGeometry, prismMaterial);
    prism.position.set(0.9, 1.1, -0.8);
    scene.add(prism);

    let mouseX = 0;
    let mouseY = 0;

    function handleMouseMove(e: MouseEvent) {
      const rect = container?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX = (x / rect.width) * 2 - 1;
      mouseY = -(y / rect.height) * 2 + 1;
    }

    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;
    const clock = new THREE.Clock();

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      torusKnot.rotation.x = elapsedTime * 0.4 + mouseY * 0.3;
      torusKnot.rotation.y = elapsedTime * 0.5 + mouseX * 0.3;

      sphere.rotation.x = elapsedTime * 0.3;
      sphere.rotation.y = elapsedTime * 0.2;
      sphere.position.y = -0.6 + Math.sin(elapsedTime * 1.5) * 0.1;

      prism.rotation.x = elapsedTime * 0.6;
      prism.rotation.z = elapsedTime * 0.4;

      renderer.render(scene, camera);
    }

    animate();

    function handleResize() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[280px] w-full sm:h-[340px] lg:h-[380px] rounded-[var(--r-lg)] overflow-hidden bg-[color-mix(in_srgb,var(--surface-2)_60%,transparent)] border border-[var(--edge)] shadow-[var(--sh-lg)]"
      style={{ perspective: "1000px" }}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-[color-mix(in_srgb,var(--accent)_10%,transparent)] via-transparent to-[color-mix(in_srgb,var(--mint)_10%,transparent)] pointer-events-none" />
      <div className="absolute bottom-3 left-3 z-10 rounded-full border border-[var(--edge)] bg-[var(--surface)] px-3 py-1 text-[11px] font-bold text-[var(--ink)] shadow-[var(--sh-sm)] flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-[var(--mint)] animate-pulse" />
        <span>Interactive 3D Studio Preview</span>
      </div>
    </div>
  );
}
