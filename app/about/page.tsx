import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageShell } from "@/components/info/InfoPageShell";
import { CATEGORIES, DIRECTORY_CATEGORIES, allTools } from "@/data/toolsRegistry";

export const metadata: Metadata = {
  title: "About — Tatan Utility Studio",
  description:
    "Architecture, creator profile, and browser-local design principles behind Tatan Utility Studio by Subhadeep Roy (Tatan).",
};

export default function AboutPage() {
  return (
    <InfoPageShell
      activePath="/about"
      eyebrow="About Tatan"
      title="Local-first utility studio, built for speed and ownership."
      subtitle={`Tatan Utility Studio brings ${allTools.length} client-side utilities across ${CATEGORIES.length} workflows together inside a single offline-capable web workspace.`}
    >
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-5 shadow-[var(--sh-sm)]">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
            Tool Suite
          </span>
          <p className="mt-1.5 font-display text-[28px] font-extrabold text-[var(--ink)]">
            {allTools.length}
          </p>
          <p className="mt-1 text-[13px] text-[var(--ink-2)]">
            Instant browser utilities indexed in the live registry.
          </p>
        </div>

        <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-5 shadow-[var(--sh-sm)]">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
            Workflows
          </span>
          <p className="mt-1.5 font-display text-[28px] font-extrabold text-[var(--ink)]">
            {DIRECTORY_CATEGORIES.length}
          </p>
          <p className="mt-1 text-[13px] text-[var(--ink-2)]">
            Dedicated tool suites spanning Images, PDF, Data, Dev, Text, Design, Career, and Files.
          </p>
        </div>

        <div className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-5 shadow-[var(--sh-sm)]">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
            Server Uploads
          </span>
          <p className="mt-1.5 font-display text-[28px] font-extrabold text-[var(--mint)]">
            0 Bytes
          </p>
          <p className="mt-1 text-[13px] text-[var(--ink-2)]">
            Files stay inside your device memory from drop to export.
          </p>
        </div>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          Architecture & Spatial Viewing Modes
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Tatan pairs an accessible 2D Bento dashboard (<strong className="text-[var(--ink)]">STUDIO</strong>)
          with four interactive spatial perspectives accessible from the bottom dock:{" "}
          <strong className="text-[var(--ink)]">TUNNEL</strong> (Z-axis category stations),{" "}
          <strong className="text-[var(--ink)]">ORBIT</strong> (3D orbital category carousel),{" "}
          <strong className="text-[var(--ink)]">PIPELINE</strong> (3-tier local execution hardware view), and{" "}
          <strong className="text-[var(--ink)]">BLUEPRINT</strong> (wireframe schematic inspector), plus
          10 interchangeable studio color themes and a universal command &amp; file auto-router.
        </p>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <span className="inline-flex rounded-[4px] border border-[var(--edge)] bg-[var(--paper)] px-2 py-0.5 text-[11px] font-bold text-[var(--ink-2)]">
          Creator
        </span>
        <h2 className="mt-2 font-display text-[22px] font-extrabold tracking-tight text-[var(--ink)]">
          Subhadeep Roy (Tatan) · শুভদীপ রায়
        </h2>
        <p className="mt-1 text-[14px] font-medium text-[var(--ink-2)]">
          AI Content Specialist, Prompt Engineer &amp; Full-Stack Developer · B.Tech Electrical
          Engineering (NIT Silchar)
        </p>
        <p className="mt-3 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Built to replace fragmented, ad-heavy online converters with a clean, privacy-respecting
          workspace that launches offline and keeps full-stack web craft fast and tactile.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="https://subhadeep-in-three-dimensions.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn tactile-primary text-[13px] font-bold"
          >
            3D Portfolio →
          </a>
          <a
            href="https://github.com/roysubhadeep042-art"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary text-[13px] font-semibold"
          >
            GitHub Profile
          </a>
          <Link href="/tools" className="btn btn-secondary text-[13px] font-semibold">
            Browse All {allTools.length} Tools
          </Link>
        </div>
      </section>
    </InfoPageShell>
  );
}
