"use client";

import { ChevronRightIcon } from "@/components/shell/icons";
import { TOTAL_TOOLS_COUNT } from "@/data/toolsRegistry";
import { openShellSearch } from "./shellActions";

export function HeroSection() {
  function scrollToDirectory() {
    const el = document.getElementById("tools-directory");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else openShellSearch("all");
  }

  return (
    <section className="anim-rise">
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--edge)] bg-[var(--surface)] px-3 py-1 text-[12px] font-medium text-[var(--ink-2)] shadow-[var(--sh-sm)]">
        <span
          className="h-2 w-2 rounded-full bg-[var(--mint)]"
          aria-hidden="true"
        />
        <span>Tatan · runs in your browser</span>
      </div>

      <h1 className="display mt-4 max-w-[18ch] text-[38px] leading-[1.02] text-[var(--ink)] sm:text-[52px]">
        Local-first utility studio for{" "}
        <span className="mark">files, code &amp; media.</span>
      </h1>

      <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.55] text-[var(--ink-2)]">
        {TOTAL_TOOLS_COUNT} instant, zero-upload tools powered entirely inside your browser —{" "}
        <strong className="font-semibold text-[var(--ink)]">
          zero server round-trips, zero sign-up, and nothing ever leaves this device.
        </strong>
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={scrollToDirectory}
          className="btn tactile-primary h-10 cursor-pointer px-4 text-[13.5px]"
        >
          <span>All Tools Directory</span>
          <ChevronRightIcon className="h-4 w-4" />
        </button>

        <div
          className="inline-flex h-10 items-center gap-2 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] px-3.5 text-[13px] font-semibold text-[var(--ink-2)] shadow-[var(--sh-sm)]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--mint)]" aria-hidden="true" />
          <span>100% Offline Ready</span>
        </div>
      </div>
    </section>
  );
}
