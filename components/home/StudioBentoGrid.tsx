"use client";

import Link from "next/link";
import { STORAGE_KEYS } from "@/components/shell/catalog";
import { CategoryIcon, ChevronRightIcon, ClockIcon, StarIcon } from "@/components/shell/icons";
import {
  getCategoryById,
  getToolById,
  normalizeSlug,
  QUICK_ACTION_IDS,
  TOOLS_REGISTRY,
  type CategoryId,
  type ToolDefinition,
} from "@/data/toolsRegistry";
import { getStudioTheme } from "@/lib/studioThemes";
import { useLocalStringArray } from "@/lib/useLocalStorage";
import { useViewModeStore } from "@/store/useViewModeStore";
import { FeaturedIllustration } from "./FeaturedIllustrations";
import { openShellSearch, recordToolAccess } from "./shellActions";

const STUDIO_8_CATEGORIES: CategoryId[] = [
  "images",
  "pdf",
  "data",
  "developer",
  "text",
  "design",
  "career",
  "files",
];

function getLeadTool(categoryId: CategoryId): ToolDefinition | undefined {
  return (
    TOOLS_REGISTRY.find((t) => t.category === categoryId && t.illustration) ??
    TOOLS_REGISTRY.find((t) => t.category === categoryId)
  );
}

export function StudioBentoGrid() {
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const activeCategoryFilter = useViewModeStore((s) => s.activeCategoryFilter);
  const setActiveCategoryFilter = useViewModeStore((s) => s.setActiveCategoryFilter);
  const activeTheme = getStudioTheme(studioTheme);

  const [recentIds] = useLocalStringArray(STORAGE_KEYS.recent);
  const [favoriteIds] = useLocalStringArray(STORAGE_KEYS.favorites);

  const quickTools = QUICK_ACTION_IDS.map(getToolById).filter(
    (t): t is ToolDefinition => Boolean(t),
  );
  const recentTools = recentIds
    .slice(0, 6)
    .map(getToolById)
    .filter((t): t is ToolDefinition => Boolean(t));
  const favoriteTools = favoriteIds
    .slice(0, 4)
    .map(getToolById)
    .filter((t): t is ToolDefinition => Boolean(t));

  const visibleCategories: CategoryId[] =
    activeCategoryFilter === "all"
      ? STUDIO_8_CATEGORIES
      : STUDIO_8_CATEGORIES.includes(activeCategoryFilter)
        ? [activeCategoryFilter]
        : [activeCategoryFilter];

  return (
    <section aria-label="Bento Studio Constellation" className="space-y-6">
      {/* Integrated Quick Actions & Recent Files Bento Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/90 bg-white/75 p-5 shadow-lg backdrop-blur-xl lg:col-span-8">
          <div className="mb-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: activeTheme.primary }}
              />
              <h2 className="font-display text-[17px] font-extrabold tracking-tight text-slate-900">
                Quick Actions
              </h2>
            </div>
            <Link
              href="/tools"
              className="text-[12px] font-bold transition-opacity hover:opacity-80"
              style={{ color: activeTheme.primary }}
            >
              All Tools →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
            {quickTools.map((tool) => (
              <Link
                key={tool.id}
                href={`/tools/${normalizeSlug(tool.id)}`}
                onClick={() => recordToolAccess(tool)}
                className="group flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white/85 p-2.5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--studio-accent)] hover:bg-white hover:shadow-md"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                  style={{
                    background: `linear-gradient(135deg, ${activeTheme.primary}, ${activeTheme.secondary})`,
                  }}
                >
                  <CategoryIcon id={tool.category} className="h-4 w-4" />
                </span>
                <span className="min-w-0 truncate text-[12.5px] font-bold text-slate-800 group-hover:text-[var(--studio-accent)]">
                  {tool.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-white/90 bg-white/75 p-5 shadow-lg backdrop-blur-xl lg:col-span-4">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ClockIcon className="h-4 w-4 text-slate-500" />
                <h2 className="font-display text-[17px] font-extrabold tracking-tight text-slate-900">
                  Recent Files &amp; Pinned
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openShellSearch("recent")}
                className="cursor-pointer text-[12px] font-bold text-slate-600 hover:text-slate-900"
              >
                History →
              </button>
            </div>

            {recentTools.length === 0 && favoriteTools.length === 0 ? (
              <div className="flex min-h-[126px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white/60 p-4 text-center">
                <p className="text-[13px] font-bold text-slate-700">
                  Nothing opened yet
                </p>
                <p className="mt-1 text-[12px] text-slate-500">
                  Launch any tool or star favorites in search for instant return.
                </p>
              </div>
            ) : (
              <div className="space-y-1.5">
                {recentTools.slice(0, 4).map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${normalizeSlug(tool.id)}`}
                    onClick={() => recordToolAccess(tool)}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-white/85 px-3 py-2 text-left transition-colors hover:border-[var(--studio-accent)] hover:bg-white"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-white"
                        style={{ backgroundColor: activeTheme.primary }}
                      >
                        <CategoryIcon id={tool.category} className="h-3.5 w-3.5" />
                      </span>
                      <span className="truncate text-[12.5px] font-bold text-slate-800">
                        {tool.name}
                      </span>
                    </span>
                    <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {favoriteTools.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3">
              {favoriteTools.map((fav) => (
                <Link
                  key={fav.id}
                  href={`/tools/${normalizeSlug(fav.id)}`}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50/90 px-2.5 py-0.5 text-[11px] font-bold text-amber-900"
                >
                  <StarIcon filled className="h-3 w-3 text-amber-500" />
                  {fav.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Category Filter Indicator when filtered */}
      {activeCategoryFilter !== "all" && (
        <div className="flex items-center justify-between rounded-2xl border border-white/90 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-xl">
          <span className="text-[13px] font-semibold text-slate-700">
            Filtering Bento Constellation:{" "}
            <strong className="font-extrabold text-slate-900">
              {getCategoryById(activeCategoryFilter).label}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => setActiveCategoryFilter("all")}
            className="cursor-pointer rounded-full px-3 py-1 text-[12px] font-bold text-white shadow-xs"
            style={{ backgroundColor: activeTheme.primary }}
          >
            Show All 8 Categories
          </button>
        </div>
      )}

      {/* 3-Column / 4-Column Glassmorphic Bento Constellation */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {visibleCategories.map((categoryId) => {
          const cat = getCategoryById(categoryId);
          const leadTool = getLeadTool(categoryId);
          const tools = TOOLS_REGISTRY.filter((t) => t.category === categoryId).slice(0, 6);

          return (
            <article
              key={cat.id}
              id={`cat-${cat.id}`}
              className="flex flex-col justify-between rounded-2xl border border-white/90 bg-white/75 p-5 shadow-lg backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                      style={{
                        background: `linear-gradient(135deg, ${activeTheme.primary}, ${activeTheme.secondary})`,
                      }}
                    >
                      <CategoryIcon id={cat.id} className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="font-mono text-[10.5px] font-bold"
                          style={{ color: activeTheme.primary }}
                        >
                          {cat.number}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          {cat.label}
                        </span>
                      </div>
                      <h3 className="font-display text-[18px] font-extrabold tracking-tight text-slate-900">
                        {cat.heading}
                      </h3>
                    </div>
                  </div>

                  <span
                    className="shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums"
                    style={{
                      backgroundColor: activeTheme.tint,
                      borderColor: activeTheme.soft,
                      color: activeTheme.primary,
                    }}
                  >
                    {cat.count} {cat.count === 1 ? "tool" : "tools"}
                  </span>
                </div>

                <p className="mt-2.5 text-[12.5px] leading-[1.45] text-slate-600">
                  {cat.description}
                </p>

                {/* Optional Visual Preview Stage */}
                {leadTool?.illustration && (
                  <Link
                    href={`/tools/${normalizeSlug(leadTool.id)}`}
                    onClick={() => recordToolAccess(leadTool)}
                    data-cat={cat.dataCat}
                    className="stripes mt-3.5 flex h-[108px] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/70 bg-white/80 transition-transform hover:scale-[1.01]"
                    title={`Open ${leadTool.name}`}
                  >
                    <FeaturedIllustration kind={leadTool.illustration} />
                  </Link>
                )}

                {/* 6 One-Click Quick-Launch Tool Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tools.map((tool) => (
                    <Link
                      key={tool.id}
                      href={`/tools/${normalizeSlug(tool.id)}`}
                      onClick={() => recordToolAccess(tool)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-2.5 py-1 text-[11.5px] font-semibold text-slate-700 shadow-2xs transition-all hover:border-[var(--studio-accent)] hover:bg-white hover:text-[var(--studio-accent)]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: activeTheme.secondary }}
                      />
                      <span>{tool.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-3">
                <Link
                  href={`/category/${cat.id}`}
                  className="inline-flex items-center gap-1 text-[12.5px] font-extrabold transition-opacity hover:opacity-80"
                  style={{ color: activeTheme.primary }}
                >
                  <span>Explore All -&gt;</span>
                </Link>
                <span className="font-mono text-[10.5px] font-semibold text-slate-400">
                  0 BYTES SENT
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
