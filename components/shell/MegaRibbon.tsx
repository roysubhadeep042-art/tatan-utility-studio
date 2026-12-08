"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getCategoryBySlug,
  normalizeSlug,
  TOOLS_REGISTRY,
  type CategoryId,
} from "@/data/toolsRegistry";
import { getStudioTheme } from "@/lib/studioThemes";
import { useViewModeStore } from "@/store/useViewModeStore";
import { CategoryIcon, ChevronRightIcon, SearchIcon } from "./icons";

const RIBBON_CATEGORIES: { id: CategoryId; label: string; count: number }[] = [
  { id: "images", label: "Images", count: 99 },
  { id: "pdf", label: "PDF", count: 62 },
  { id: "data", label: "Data", count: 38 },
  { id: "developer", label: "Developer", count: 134 },
  { id: "text", label: "Text", count: 69 },
  { id: "design", label: "Design", count: 45 },
  { id: "career", label: "Career", count: 1 },
  { id: "files", label: "Files", count: 17 },
];

export function MegaRibbon() {
  const router = useRouter();
  const pathname = usePathname();
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const activeCategoryFilter = useViewModeStore((s) => s.activeCategoryFilter);
  const setActiveCategoryFilter = useViewModeStore((s) => s.setActiveCategoryFilter);
  const setViewMode = useViewModeStore((s) => s.setViewMode);
  const activeTheme = getStudioTheme(studioTheme);

  const [drawerCat, setDrawerCat] = useState<CategoryId | null>(null);
  const [subFilter, setSubFilter] = useState<"all" | "featured">("all");
  const [drawerQuery, setDrawerQuery] = useState("");
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelClose() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function scheduleClose() {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setDrawerCat(null);
    }, 180);
  }

  function openDrawer(catId: CategoryId) {
    cancelClose();
    setDrawerCat(catId);
    setSubFilter("all");
    setDrawerQuery("");
  }

  const drawerMeta = drawerCat ? getCategoryBySlug(drawerCat) : undefined;

  const drawerTools = useMemo(() => {
    if (!drawerCat) return [];
    let list = TOOLS_REGISTRY.filter((t) => t.category === drawerCat);
    if (subFilter === "featured") {
      const featuredOnly = list.filter((t) => t.featured);
      if (featuredOnly.length > 0) list = featuredOnly;
    }
    const q = drawerQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q),
      );
    }
    return list;
  }, [drawerCat, subFilter, drawerQuery]);

  return (
    <div
      className="relative z-30 border-b border-white/85 bg-white/75 backdrop-blur-xl"
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelClose}
    >
      {/* Horizontal Category Pill Bar */}
      <nav
        aria-label="Category mega-ribbon"
        className="mx-auto flex max-w-[1600px] items-center gap-1.5 overflow-x-auto px-4 py-2 sm:px-6"
      >
        <button
          type="button"
          onClick={() => {
            setDrawerCat(null);
            setActiveCategoryFilter("all");
            if (pathname !== "/") {
              setViewMode("studio");
              router.push("/");
            }
          }}
          className={[
            "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-bold transition-all",
            activeCategoryFilter === "all" && pathname === "/"
              ? "text-white shadow-xs"
              : "border-slate-200/80 bg-white/80 text-slate-700 hover:bg-white",
          ].join(" ")}
          style={
            activeCategoryFilter === "all" && pathname === "/"
              ? { backgroundColor: activeTheme.primary, borderColor: activeTheme.primary }
              : undefined
          }
        >
          All Tools
        </button>

        {RIBBON_CATEGORIES.map((cat) => {
          const isOpen = drawerCat === cat.id;
          const isSelected = activeCategoryFilter === cat.id && pathname === "/";
          return (
            <button
              key={cat.id}
              type="button"
              onMouseEnter={() => openDrawer(cat.id)}
              onClick={() => {
                setActiveCategoryFilter(cat.id);
                setDrawerCat((prev) => (prev === cat.id ? null : cat.id));
                if (pathname !== "/") {
                  setViewMode("studio");
                  router.push("/");
                }
              }}
              className={[
                "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold transition-all",
                isSelected || isOpen
                  ? "text-white shadow-xs"
                  : "border-slate-200/80 bg-white/80 text-slate-700 hover:border-slate-300 hover:bg-white",
              ].join(" ")}
              style={
                isSelected || isOpen
                  ? {
                      backgroundColor: activeTheme.primary,
                      borderColor: activeTheme.primary,
                    }
                  : undefined
              }
            >
              <CategoryIcon id={cat.id} className="h-3.5 w-3.5" />
              <span>{cat.label}</span>
              <span
                className={[
                  "rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none tabular-nums",
                  isSelected || isOpen
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-500",
                ].join(" ")}
              >
                {cat.count}
              </span>
            </button>
          );
        })}

        <Link
          href="/tools"
          className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-[11.5px] font-bold text-slate-700 transition-colors hover:bg-white"
        >
          <span>Full Directory</span>
          <ChevronRightIcon className="h-3.5 w-3.5" />
        </Link>
      </nav>

      {/* Full-Width Frosted-Glass Mega-Drawer */}
      {drawerCat && drawerMeta && (
        <div
          onMouseEnter={cancelClose}
          className="anim-pop absolute inset-x-0 top-full z-50 border-b border-slate-200/80 bg-white/90 shadow-2xl backdrop-blur-2xl"
        >
          <div className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-xs"
                  style={{ backgroundColor: activeTheme.primary }}
                >
                  <CategoryIcon id={drawerMeta.id} className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-[16px] font-extrabold text-slate-900">
                      {drawerMeta.heading}
                    </h3>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600">
                      {drawerMeta.count} total
                    </span>
                  </div>
                  <p className="text-[12.5px] text-slate-500">
                    {drawerMeta.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <SearchIcon className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={drawerQuery}
                    onChange={(e) => setDrawerQuery(e.target.value)}
                    placeholder={`Filter ${drawerMeta.label}...`}
                    className="h-8 w-44 rounded-full border border-slate-200 bg-white pl-8 pr-3 text-[12px] text-slate-800 placeholder:text-slate-400 focus:border-[var(--studio-accent)] focus:outline-none"
                  />
                </div>

                <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-0.5">
                  <button
                    type="button"
                    onClick={() => setSubFilter("all")}
                    className={[
                      "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors",
                      subFilter === "all"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900",
                    ].join(" ")}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubFilter("featured")}
                    className={[
                      "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors",
                      subFilter === "featured"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900",
                    ].join(" ")}
                  >
                    Featured
                  </button>
                </div>

                <Link
                  href={`/category/${drawerMeta.id}`}
                  onClick={() => setDrawerCat(null)}
                  className="inline-flex h-8 items-center gap-1 rounded-full px-3.5 text-[12px] font-bold text-white shadow-xs transition-opacity hover:opacity-90"
                  style={{ backgroundColor: activeTheme.primary }}
                >
                  <span>Open {drawerMeta.label} Studio</span>
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {drawerTools.length === 0 ? (
              <div className="rounded-xl border border-slate-200/70 bg-white/70 py-6 text-center text-[13px] text-slate-500">
                No matching tools in {drawerMeta.label}.
              </div>
            ) : (
              <div className="grid max-h-[280px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-4">
                {drawerTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${normalizeSlug(tool.id)}`}
                    onClick={() => setDrawerCat(null)}
                    className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white/85 px-3 py-2.5 transition-all hover:border-[var(--studio-accent)] hover:bg-white hover:shadow-sm"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold text-slate-900 group-hover:text-[var(--studio-accent)]">
                        {tool.name}
                      </span>
                      <span className="block truncate text-[11px] text-slate-500">
                        {tool.description}
                      </span>
                    </span>
                    <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--studio-accent)]" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
