"use client";

import { useEffect, useState } from "react";
import { CategoryIcon, ChevronRightIcon } from "@/components/shell/icons";
import {
  COLLECTION_TABS,
  getCategoryById,
  TOOLS_REGISTRY,
  type CategoryId,
  type CollectionTabId,
  type ToolDefinition,
} from "@/data/toolsRegistry";
import { FeaturedIllustration } from "./FeaturedIllustrations";
import { openShellSearch, openToolFromHome } from "./shellActions";

const ALL_TAB_CATEGORIES: CategoryId[] = [
  "images",
  "pdf",
  "data",
  "developer",
  "text",
  "design",
  "files",
  "utilities",
  "business",
  "social",
  "security",
  "media",
];

function getFeaturedToolForCategory(categoryId: CategoryId): ToolDefinition | undefined {
  return (
    TOOLS_REGISTRY.find((t) => t.category === categoryId && t.illustration) ??
    TOOLS_REGISTRY.find((t) => t.category === categoryId)
  );
}

function getCategoryTools(categoryId: CategoryId, limit: number): ToolDefinition[] {
  return TOOLS_REGISTRY.filter((t) => t.category === categoryId).slice(0, limit);
}

export function TabbedCollections() {
  const [activeTab, setActiveTab] = useState<CollectionTabId>("all");

  useEffect(() => {
    function onHashOrScroll() {
      const hash = window.location.hash;
      if (hash.startsWith("#cat-")) {
        setActiveTab("all");
      }
    }
    window.addEventListener("hashchange", onHashOrScroll);
    return () => window.removeEventListener("hashchange", onHashOrScroll);
  }, []);

  const visibleCategories: CategoryId[] =
    activeTab === "all"
      ? ALL_TAB_CATEGORIES
      : activeTab === "media-pdf"
        ? ["images", "pdf", "media"]
        : activeTab === "dev-data"
          ? ["developer", "data", "security", "files", "utilities"]
          : ["text", "design", "business", "social", "career"];

  return (
    <section aria-labelledby="collections-heading" className="space-y-5">
      {/* Header + Filterable Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="collections-heading"
            className="font-display text-[22px] font-extrabold tracking-tight text-[var(--ink)]"
          >
            Studio Collections
          </h2>
          <p className="mt-0.5 text-[13px] text-[var(--ink-3)]">
            Filter curated tool suites by workflow or explore the full bento catalog.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Tool collections"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] p-1 shadow-[var(--sh-sm)]"
        >
          {COLLECTION_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={[
                  "cursor-pointer rounded-[var(--r-sm)] px-3 py-1.5 text-[12.5px] font-semibold transition-colors",
                  isSelected
                    ? "bg-[var(--accent)] text-[var(--accent-fg)] shadow-[var(--sh-sm)]"
                    : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]",
                ].join(" ")}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((categoryId) => {
          const cat = getCategoryById(categoryId);
          const leadTool = getFeaturedToolForCategory(categoryId);
          const isWide =
            (activeTab === "dev-data" && categoryId === "developer") ||
            (activeTab === "text-design" && categoryId === "text");
          const tools = getCategoryTools(categoryId, isWide ? 6 : 4);

          return (
            <article
              key={cat.id}
              id={`cat-${cat.id}`}
              data-cat={cat.dataCat}
              className={[
                "card press flex scroll-mt-6 flex-col justify-between p-5",
                isWide ? "md:col-span-2" : "",
              ].join(" ")}
            >
              <div>
                {/* Bento Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--edge-strong)] bg-[var(--surface-2)] text-[var(--ink)]">
                      <CategoryIcon id={cat.id} className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold tabular-nums text-[var(--ink-3)]">
                          {cat.number}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-[var(--ink-4)]" aria-hidden="true" />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
                          {cat.label}
                        </span>
                      </div>
                      <h3 className="font-display text-[18px] font-extrabold tracking-tight text-[var(--ink)]">
                        {cat.heading}
                      </h3>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-[var(--edge)] bg-[var(--surface-2)] px-2.5 py-0.5 text-[11.5px] font-semibold tabular-nums text-[var(--ink-2)]">
                    {cat.count} {cat.count === 1 ? "tool" : "tools"}
                  </span>
                </div>

                <p className="mt-2.5 text-[13px] leading-[1.45] text-[var(--ink-2)]">
                  {cat.description}
                </p>

                {/* Visual Illustration Stage when available */}
                {leadTool?.illustration && (
                  <button
                    type="button"
                    onClick={() => openToolFromHome(leadTool)}
                    className="stripes mt-4 flex h-[126px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[var(--r)] border border-[var(--line-soft)] bg-[var(--cat-tint)] transition-transform hover:scale-[1.01]"
                    title={`Open ${leadTool.name}`}
                  >
                    <FeaturedIllustration kind={leadTool.illustration} />
                  </button>
                )}

                {/* Quick-launch tool links inside bento card */}
                <div
                  className={[
                    "mt-4 grid gap-1.5",
                    isWide ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1",
                  ].join(" ")}
                >
                  {tools.map((tool) => (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => openToolFromHome(tool)}
                      className="group flex cursor-pointer items-center justify-between gap-2 rounded-[var(--r-sm)] border border-[var(--line-soft)] bg-[var(--paper)] px-3 py-2 text-left transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface)]"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[12.5px] font-bold text-[var(--ink)]">
                          {tool.name}
                        </span>
                        <span className="block truncate text-[11px] text-[var(--ink-3)]">
                          {tool.description}
                        </span>
                      </span>
                      <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[var(--ink-4)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-4 flex items-center justify-between border-t border-[var(--line-soft)] pt-3">
                <button
                  type="button"
                  onClick={() => openShellSearch(cat.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-bold text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  <span>Browse all {cat.count} {cat.label}</span>
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </button>
                <span className="text-[11px] font-medium text-[var(--ink-4)]">
                  Local-only
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
