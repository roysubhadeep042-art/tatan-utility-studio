"use client";

import { DIRECTORY_CATEGORIES } from "@/data/toolsRegistry";
import { openShellSearch } from "./shellActions";

export function HomeFooter() {
  return (
    <footer className="border-t border-[var(--line-soft)] pt-8 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-[20px] font-extrabold tracking-tight text-[var(--ink)]">
            Tatan.
          </span>
          <span className="text-[13px] text-[var(--ink-3)]">
            Zero-upload local utility studio.
          </span>
          <a
            href="https://subhadeep-in-three-dimensions.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] px-3 py-1 text-[12px] font-bold text-[var(--ink)] shadow-[var(--sh-sm)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Crafted by Subhadeep Roy (Tatan) · শুভদীপ রায়</span>
            <span className="text-[11px] opacity-75">3D Portfolio →</span>
          </a>
        </div>

        <nav
          aria-label="Footer categories"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] font-medium text-[var(--ink-2)]"
        >
          {DIRECTORY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => openShellSearch(cat.id)}
              className="cursor-pointer transition-colors hover:text-[var(--ink)]"
            >
              {cat.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
