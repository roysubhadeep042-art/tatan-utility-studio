"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { CategoryIcon, ChevronRightIcon } from "@/components/shell/icons";
import {
  allTools,
  getCategoryToolCount,
  getToolById,
  normalizeSlug,
  type CategoryId,
  type ToolDefinition,
} from "@/data/toolsRegistry";
import { getStudioTheme } from "@/lib/studioThemes";
import { useViewModeStore } from "@/store/useViewModeStore";
import { recordToolAccess } from "@/components/home/shellActions";

interface TunnelStation {
  depthLabel: string;
  heading: string;
  subtitle: string;
  badge: string;
  primaryHref: string;
  primaryCta: string;
  category: CategoryId;
  toolIds: string[];
}

const TUNNEL_STATIONS: TunnelStation[] = [
  {
    depthLabel: "01 // HERO & INSTANT DROP",
    heading: "Instant Local Studio",
    subtitle:
      "Zero-upload client workspace. Launch flagship tools or jump straight into the full directory.",
    badge: `${allTools.length} Tools · Zero-Upload`,
    primaryHref: "/tools",
    primaryCta: "Open All Tools Directory",
    category: "utilities",
    toolIds: [
      "photo-editor",
      "pdf-editor",
      "csv-studio",
      "json-formatter",
      "markdown-editor",
      "password-generator",
    ],
  },
  {
    depthLabel: "02 // IMAGES & DESIGN SUITE",
    heading: "Visual & Design Lab",
    subtitle:
      "Edit photos, frame screenshots, compress assets, pick OKLCH colors, and craft CSS gradients.",
    badge: `${getCategoryToolCount("images") + getCategoryToolCount("design")} Visual Tools`,
    primaryHref: "/category/images",
    primaryCta: "Open Images Studio",
    category: "images",
    toolIds: [
      "photo-editor",
      "screenshot-studio",
      "image-compressor",
      "image-converter",
      "color-picker",
      "gradient-generator",
    ],
  },
  {
    depthLabel: "03 // PDF & DOCUMENT TOOLS",
    heading: "Private PDF Engine",
    subtitle:
      "Merge, split, sign, redact, watermark, and compress PDF documents completely offline.",
    badge: `${getCategoryToolCount("pdf")} Document Tools`,
    primaryHref: "/category/pdf",
    primaryCta: "Open PDF Studio",
    category: "pdf",
    toolIds: [
      "pdf-editor",
      "pdf-studio",
      "compress-pdf",
      "merge-pdf",
      "split-pdf",
      "images-to-pdf",
    ],
  },
  {
    depthLabel: "04 // DEVELOPER & DATA LAB",
    heading: "Code, JSON & Tabular Data",
    subtitle:
      "Test regex live, decode JWTs, inspect diffs, clean CSV tables, and format SQL or JSON.",
    badge: `${getCategoryToolCount("developer") + getCategoryToolCount("data")} Dev & Data Tools`,
    primaryHref: "/category/developer",
    primaryCta: "Open Developer Studio",
    category: "developer",
    toolIds: [
      "regex-tester",
      "diff-checker",
      "jwt-decoder",
      "csv-studio",
      "json-studio",
      "base64-encoder",
    ],
  },
  {
    depthLabel: "05 // TEXT, CAREER & FILE UTILITIES",
    heading: "Writing, Career & Archives",
    subtitle:
      "Compile LaTeX, preview Markdown, build clean resumes, and inspect or package ZIP archives.",
    badge: `${getCategoryToolCount("text") + getCategoryToolCount("career") + getCategoryToolCount("files")} Text & File Tools`,
    primaryHref: "/category/files",
    primaryCta: "Open Files Studio",
    category: "files",
    toolIds: [
      "markdown-editor",
      "latex-editor",
      "word-counter",
      "resume-builder",
      "zip-creator",
      "file-inspector",
    ],
  },
];

export function TatanTunnel() {
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const tunnelIndex = useViewModeStore((s) => s.tunnelIndex);
  const setTunnelIndex = useViewModeStore((s) => s.setTunnelIndex);
  const activeTheme = getStudioTheme(studioTheme);

  const wheelLockRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);

  const clampStep = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(TUNNEL_STATIONS.length - 1, next));
      setTunnelIndex(clamped);
    },
    [setTunnelIndex],
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable
      ) {
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        clampStep(tunnelIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        clampStep(tunnelIndex - 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tunnelIndex, clampStep]);

  function handleWheel(e: React.WheelEvent<HTMLDivElement>) {
    const now = Date.now();
    if (now - wheelLockRef.current < 260) return;
    if (Math.abs(e.deltaY) < 12) return;
    wheelLockRef.current = now;
    if (e.deltaY > 0) clampStep(tunnelIndex + 1);
    else clampStep(tunnelIndex - 1);
  }

  return (
    <div
      onWheel={handleWheel}
      onTouchStart={(e) => {
        touchStartYRef.current = e.touches[0]?.clientY ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartYRef.current === null) return;
        const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
        const delta = touchStartYRef.current - endY;
        touchStartYRef.current = null;
        if (Math.abs(delta) > 36) {
          clampStep(tunnelIndex + (delta > 0 ? 1 : -1));
        }
      }}
      className="relative flex h-[calc(100vh-7rem)] min-h-[560px] w-full flex-col items-center justify-center overflow-hidden px-4 pb-24 pt-6 select-none"
    >
      {/* Top Telemetry & Depth Label */}
      <div className="pointer-events-none absolute inset-x-0 top-4 z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-slate-800 shadow-sm backdrop-blur-xl">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: activeTheme.primary }}
          />
          <span>100% LOCAL BROWSER EXECUTION · 0 BYTES UPLOADED</span>
        </div>

        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-slate-700 shadow-sm backdrop-blur-xl">
          <span>SCROLL / ↑↓ / SWIPE</span>
        </div>
      </div>

      {/* CSS 3D Z-Axis Tunnel Stage */}
      <div
        className="relative flex h-[430px] w-full max-w-[920px] items-center justify-center"
        style={{
          perspective: "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {TUNNEL_STATIONS.map((station, idx) => {
          const offset = idx - tunnelIndex;
          const isCurrent = offset === 0;
          const isBehind = offset < 0;
          const translateZ = offset * -340;
          const translateY = offset * -14;
          const scale = isCurrent ? 1 : Math.max(0.68, 1 - Math.abs(offset) * 0.11);
          const opacity = isBehind ? 0 : Math.max(0, 1 - Math.abs(offset) * 0.28);
          const blur = isCurrent ? 0 : Math.min(4, Math.abs(offset) * 1.4);

          const stationTools = station.toolIds
            .map(getToolById)
            .filter((t): t is ToolDefinition => Boolean(t));

          return (
            <div
              key={station.depthLabel}
              aria-hidden={!isCurrent}
              style={{
                transform: `translate3d(0, ${translateY}px, ${translateZ}px) scale(${scale})`,
                opacity,
                filter: blur > 0 ? `blur(${blur}px)` : "none",
                zIndex: TUNNEL_STATIONS.length - Math.abs(offset),
                pointerEvents: isCurrent ? "auto" : "none",
              }}
              className="absolute inset-x-0 mx-auto w-full rounded-3xl border border-white/95 bg-white/85 p-6 shadow-2xl backdrop-blur-2xl transition-all duration-500 ease-out sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                    style={{
                      background: `linear-gradient(135deg, ${activeTheme.primary}, ${activeTheme.secondary})`,
                    }}
                  >
                    <CategoryIcon id={station.category} className="h-5 w-5" />
                  </span>
                  <div>
                    <div
                      className="font-mono text-[11px] font-bold tracking-widest"
                      style={{ color: activeTheme.primary }}
                    >
                      {station.depthLabel}
                    </div>
                    <h2 className="font-display text-[24px] font-extrabold tracking-tight text-slate-900 sm:text-[28px]">
                      {station.heading}
                    </h2>
                  </div>
                </div>

                <span
                  className="rounded-full border px-3 py-1 font-mono text-[11px] font-bold"
                  style={{
                    backgroundColor: activeTheme.tint,
                    borderColor: activeTheme.soft,
                    color: activeTheme.primary,
                  }}
                >
                  {station.badge}
                </span>
              </div>

              <p className="mt-3 max-w-[65ch] text-[14px] leading-relaxed text-slate-600">
                {station.subtitle}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {stationTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${normalizeSlug(tool.id)}`}
                    onClick={() => recordToolAccess(tool)}
                    className="group flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[var(--studio-accent)] hover:bg-white hover:shadow-md"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold text-slate-900 group-hover:text-[var(--studio-accent)]">
                        {tool.name}
                      </span>
                      <span className="block truncate text-[11px] text-slate-500">
                        {tool.description}
                      </span>
                    </span>
                    <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--studio-accent)]" />
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
                <Link
                  href={station.primaryHref}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold text-white shadow-sm transition-opacity hover:opacity-90"
                  style={{
                    background: `linear-gradient(135deg, ${activeTheme.primary}, ${activeTheme.secondary})`,
                  }}
                >
                  <span>{station.primaryCta}</span>
                  <ChevronRightIcon className="h-4 w-4" />
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={tunnelIndex === 0}
                    onClick={() => clampStep(tunnelIndex - 1)}
                    className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ← Prev Depth
                  </button>
                  <button
                    type="button"
                    disabled={tunnelIndex === TUNNEL_STATIONS.length - 1}
                    onClick={() => clampStep(tunnelIndex + 1)}
                    className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next Depth →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right / Bottom DEPTH 01..05 HUD Scrubber */}
      <div className="z-20 mt-4 flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/90 bg-white/85 p-1.5 shadow-lg backdrop-blur-xl">
        {TUNNEL_STATIONS.map((st, idx) => {
          const active = idx === tunnelIndex;
          return (
            <button
              key={st.depthLabel}
              type="button"
              onClick={() => clampStep(idx)}
              className={[
                "cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-bold transition-all",
                active
                  ? "text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
              ].join(" ")}
              style={
                active
                  ? {
                      background: `linear-gradient(135deg, ${activeTheme.primary}, ${activeTheme.secondary})`,
                    }
                  : undefined
              }
            >
              DEPTH 0{idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
