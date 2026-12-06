"use client";

import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { CATEGORIES, TOOLS_CATALOG, type CategoryId } from "@/components/shell/catalog";
import { CategoryIcon, SearchIcon, StarIcon, ChevronRightIcon } from "@/components/shell/icons";

function readStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export default function AllToolsDirectoryPage() {
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<CategoryId | "all">("all");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setFavorites(readStringArray("tatan:favorites"));
    function onSync() {
      setFavorites(readStringArray("tatan:favorites"));
    }
    window.addEventListener("tatan:storage-sync", onSync);
    return () => window.removeEventListener("tatan:storage-sync", onSync);
  }, []);

  const filteredTools = useMemo(() => {
    let base = TOOLS_CATALOG;
    if (selectedCat !== "all") {
      base = base.filter((t) => t.category === selectedCat);
    }
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [query, selectedCat]);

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
    <div className="mx-auto max-w-[1160px] space-y-8 px-4 py-8 sm:px-6 lg:px-8 anim-rise">
      {/* Header & Search Bar */}
      <div className="space-y-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--edge)] bg-[var(--surface)] px-3 py-1 text-[12px] font-medium text-[var(--ink-2)] shadow-[var(--sh-sm)]">
            <span className="h-2 w-2 rounded-full bg-[var(--mint)]" aria-hidden="true" />
            <span>Complete Directory</span>
          </div>
          <h1 className="display mt-3 text-[32px] sm:text-[42px] font-extrabold tracking-tight text-[var(--ink)]">
            All Tools Directory
          </h1>
          <p className="mt-2 text-[15px] text-[var(--ink-2)] max-w-[60ch]">
            Search instantly across all local categories, filter by workflow, and pin your favorites.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-3)]" />
            <input
              type="search"
              value={query}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
              placeholder="Search tools, descriptions, formats..."
              className="field w-full rounded-[var(--r)] py-2.5 pl-10 pr-4 text-[14px] font-medium placeholder:text-[var(--ink-4)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-[var(--r-sm)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-3)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className={["chip cursor-pointer shrink-0", selectedCat === "all" ? "chip-on" : ""].join(" ")}
          >
            All Categories ({TOOLS_CATALOG.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = TOOLS_CATALOG.filter((t) => t.category === cat.id).length;
            if (count === 0) return null;
            return (
              <button
                key={cat.id}
                type="button"
                data-cat={cat.dataCat}
                onClick={() => setSelectedCat(cat.id)}
                className={["chip cursor-pointer shrink-0", selectedCat === cat.id ? "chip-on" : ""].join(" ")}
              >
                <span className="h-2 w-2 rounded-full border border-[var(--edge-strong)] bg-[var(--cat)]" />
                <span>{cat.label}</span>
                <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Tools */}
      <div>
        {filteredTools.length === 0 ? (
          <div className="card py-16 text-center">
            <p className="text-[15px] font-bold text-[var(--ink)]">No matching tools found</p>
            <p className="mt-1 text-[13px] text-[var(--ink-3)]">Try adjusting your search query or category filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => {
              const cat = CATEGORIES.find((c) => c.id === tool.category);
              const isFav = favorites.includes(tool.id);
              return (
                <div
                  key={tool.id}
                  data-cat={cat?.dataCat ?? tool.category}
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
                          <span className="rounded-[4px] border border-[var(--edge)] bg-[var(--surface-2)] px-1.5 py-0.5 text-[10.5px] font-semibold text-[var(--ink-3)]">
                            {cat?.label}
                          </span>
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
                      className="btn h-8 btn-secondary px-3 text-[12px]"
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
