"use client";

import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { CATEGORIES, TOOLS_CATALOG, type CategoryId } from "@/components/shell/catalog";
import { CategoryIcon, SearchIcon, StarIcon, ChevronRightIcon } from "@/components/shell/icons";

interface CategoryLandingPageClientProps {
  categoryId: CategoryId;
}

export default function CategoryLandingPageClient({ categoryId }: CategoryLandingPageClientProps) {
  const categoryMeta = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];

  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    function loadFavorites() {
      try {
        const raw = localStorage.getItem("tatan:favorites");
        const parsed = raw ? (JSON.parse(raw) as unknown) : [];
        setFavorites(Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : []);
      } catch {
        setFavorites([]);
      }
    }
    loadFavorites();
    window.addEventListener("tatan:storage-sync", loadFavorites);
    return () => window.removeEventListener("tatan:storage-sync", loadFavorites);
  }, []);

  const categoryTools = useMemo(() => {
    return TOOLS_CATALOG.filter((t) => t.category === categoryId);
  }, [categoryId]);

  const filteredTools = useMemo(() => {
    let base = categoryTools;
    const q = query.trim().toLowerCase();
    if (q) {
      base = base.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          (t.badge && t.badge.toLowerCase().includes(q))
      );
    }
    return base;
  }, [categoryTools, query]);

  function toggleFavorite(toolId: string) {
    setFavorites((prev) => {
      const next = prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [toolId, ...prev];
      try {
        localStorage.setItem("tatan:favorites", JSON.stringify(next));
        window.dispatchEvent(new Event("tatan:storage-sync"));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function handleSelectTool(toolId: string) {
    try {
      const raw = localStorage.getItem("tatan:recent");
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      const prev = Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
      const next = [toolId, ...prev.filter((id) => id !== toolId)].slice(0, 20);
      localStorage.setItem("tatan:recent", JSON.stringify(next));
      window.dispatchEvent(new Event("tatan:storage-sync"));
    } catch {
      // ignore
    }
  }

  return (
    <div
      data-cat={categoryMeta.dataCat}
      className="mx-auto max-w-[1160px] space-y-8 px-4 py-8 sm:px-6 lg:px-8 anim-rise"
    >
      {/* Category Header Banner */}
      <div className="card-accent card p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--sh)]">
              <CategoryIcon id={categoryId} className="h-6 w-6" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-bold uppercase tracking-wider opacity-80">
                  Category Studio
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" aria-hidden="true" />
                <span className="text-[12px] font-semibold tabular-nums opacity-80">
                  {categoryTools.length} tools
                </span>
              </div>
              <h1 className="font-display text-[28px] sm:text-[38px] font-extrabold tracking-tight mt-1">
                {categoryMeta.label}
              </h1>
              <p className="mt-1.5 text-[14px] leading-[1.5] max-w-[55ch] opacity-90">
                {categoryMeta.description}
              </p>
            </div>
          </div>

          <Link
            href="/tools"
            className="btn btn-secondary self-start sm:self-center shrink-0 shadow-[var(--sh-sm)]"
          >
            <span>All Tools Directory</span>
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-[420px]">
          <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-3)]" />
          <input
            type="search"
            value={query}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
            placeholder={`Search ${categoryMeta.label} tools...`}
            className="field w-full rounded-[var(--r)] py-2 pl-10 pr-4 text-[13.5px] font-medium placeholder:text-[var(--ink-4)]"
          />
        </div>

        <div className="flex items-center gap-2 text-[12.5px] text-[var(--ink-3)]">
          <span>Showing {filteredTools.length} of {categoryTools.length} tools</span>
        </div>
      </div>

      {/* Tools Grid */}
      <div>
        {filteredTools.length === 0 ? (
          <div className="card py-16 text-center">
            <p className="text-[15px] font-bold text-[var(--ink)]">No tools found in {categoryMeta.label}</p>
            <p className="mt-1 text-[13px] text-[var(--ink-3)]">Try a different search query or clear filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => {
              const isFav = favorites.includes(tool.id);
              return (
                <div
                  key={tool.id}
                  className="card press flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/tools/${tool.id}`}
                        onClick={() => handleSelectTool(tool.id)}
                        className="flex min-w-0 items-center gap-2.5 text-left group"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111] shadow-[var(--sh-sm)]">
                          <CategoryIcon id={tool.category} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[14px] font-extrabold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                            {tool.name}
                          </span>
                          {tool.badge && (
                            <span className="rounded-[4px] border border-[var(--edge)] bg-[var(--cat)] px-1.5 py-0.5 text-[10.5px] font-bold text-[#111]">
                              {tool.badge}
                            </span>
                          )}
                        </span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => toggleFavorite(tool.id)}
                        aria-label={isFav ? `Remove ${tool.name} from favorites` : `Add ${tool.name} to favorites`}
                        className={[
                          "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--r-sm)] transition-colors hover:bg-[var(--surface-2)]",
                          isFav ? "text-[var(--warning)]" : "text-[var(--ink-4)] hover:text-[var(--ink)]",
                        ].join(" ")}
                      >
                        <StarIcon filled={isFav} className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-3 text-[12.5px] leading-[1.45] text-[var(--ink-2)] line-clamp-2">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--line-soft)] pt-3">
                    <span className="local-note text-[11px] text-[var(--ink-3)]">Browser-local</span>
                    <Link
                      href={`/tools/${tool.id}`}
                      onClick={() => handleSelectTool(tool.id)}
                      className="btn h-8 tactile-primary px-3 text-[12px]"
                    >
                      <span>Open tool</span>
                      <ChevronRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
