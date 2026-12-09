"use client";

import Link from "next/link";
import { CategoryIcon, ChevronRightIcon } from "@/components/shell/icons";
import { allTools } from "@/data/toolsRegistry";
import { getStudioTheme } from "@/lib/studioThemes";
import { useViewModeStore } from "@/store/useViewModeStore";

export function HeroSection() {
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const activeTheme = getStudioTheme(studioTheme);

  return (
    <section className="anim-rise text-center">
      <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/90 bg-white/80 px-3.5 py-1.5 text-[12px] font-semibold text-slate-700 shadow-sm backdrop-blur-xl">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: activeTheme.secondary }}
          aria-hidden="true"
        />
        <span>Tatan Utility Studio · Client-Side Engine</span>
        <span className="text-slate-300">|</span>
        <span className="font-mono text-[11px] font-bold tracking-wider text-slate-600">
          100% LOCAL BROWSER EXECUTION · 0 BYTES UPLOADED
        </span>
      </div>

      <h1 className="display mx-auto mt-4 max-w-[20ch] text-[36px] leading-[1.03] text-slate-900 sm:text-[52px]">
        Local-first utility studio for{" "}
        <span className="mark">files, code &amp; media.</span>
      </h1>

      <p className="mx-auto mt-3.5 max-w-[64ch] text-[15px] leading-[1.55] text-slate-600">
        {allTools.length} browser-native utilities engineered for instant memory-only execution —{" "}
        <strong className="font-semibold text-slate-900">
          zero server round-trips, zero sign-ups, and zero bytes leaving your device.
        </strong>
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/tools"
          className="inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-[13.5px] font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${activeTheme.primary}, ${activeTheme.secondary})`,
          }}
        >
          <span>Browse All {allTools.length} Tools</span>
          <ChevronRightIcon className="h-4 w-4" />
        </Link>

        <div className="inline-flex h-10 items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 text-[13px] font-semibold text-slate-700 shadow-sm backdrop-blur-xl">
          <span
            className="h-2.5 w-2.5 rounded-full bg-emerald-500"
            aria-hidden="true"
          />
          <span>100% Offline Ready</span>
        </div>

        <button
          type="button"
          onClick={() => useViewModeStore.getState().setViewMode("tunnel")}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/90 bg-white/85 px-4 text-[13px] font-semibold text-slate-800 shadow-sm backdrop-blur-xl transition-colors hover:bg-white"
        >
          <CategoryIcon id="design" className="h-4 w-4" style={{ color: activeTheme.primary }} />
          <span>Enter 3D Tunnel</span>
        </button>
      </div>
    </section>
  );
}
