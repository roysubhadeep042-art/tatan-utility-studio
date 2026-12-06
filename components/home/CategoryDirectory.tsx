"use client";

import { CategoryIcon } from "@/components/shell/icons";
import {
  DIRECTORY_CATEGORIES,
  TOTAL_TOOLS_COUNT,
  type CategoryId,
} from "@/data/toolsRegistry";
import { openShellSearch } from "./shellActions";

export function CategoryDirectory() {
  function navigateCategory(id: CategoryId) {
    const target = document.getElementById(`cat-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      openShellSearch(id);
    }
  }

  return (
    <section id="tools-directory" aria-labelledby="browse-tools-heading" className="scroll-mt-6">
      <div className="mb-3.5 flex items-center gap-3">
        <h2
          id="browse-tools-heading"
          className="font-display text-[17px] font-extrabold tracking-tight text-[var(--ink)]"
        >
          Browse {TOTAL_TOOLS_COUNT} tools
        </h2>
        <span className="h-px flex-1 bg-[var(--line-soft)]" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {DIRECTORY_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            data-cat={cat.dataCat}
            onClick={() => navigateCategory(cat.id)}
            className="card press flex cursor-pointer flex-col justify-between gap-3 p-3.5 text-left"
          >
            <div className="flex w-full items-start justify-between gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111]">
                <CategoryIcon id={cat.id} className="h-4 w-4" />
              </span>
              <span className="font-display text-[14px] font-bold tabular-nums text-[var(--ink-2)]">
                {cat.count}
              </span>
            </div>

            <span className="font-display text-[14px] font-extrabold text-[var(--ink)]">
              {cat.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
