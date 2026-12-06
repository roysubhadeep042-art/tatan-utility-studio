"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { STORAGE_KEYS } from "@/components/shell/catalog";
import { CategoryIcon, StarIcon } from "@/components/shell/icons";
import {
  getToolById,
  normalizeSlug,
  QUICK_ACTION_IDS,
  type ToolDefinition,
} from "@/data/toolsRegistry";
import { openShellSearch, recordToolAccess } from "./shellActions";

function readIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed)
      ? parsed.filter((v): v is string => typeof v === "string")
      : [];
  } catch {
    return [];
  }
}

export function QuickActionsGrid() {
  const quickTools = QUICK_ACTION_IDS.map(getToolById).filter(
    (t): t is ToolDefinition => Boolean(t),
  );

  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    function sync() {
      setRecentIds(readIds(STORAGE_KEYS.recent));
      setFavoriteIds(readIds(STORAGE_KEYS.favorites));
    }
    sync();
    window.addEventListener("tatan:storage-sync", sync);
    return () => window.removeEventListener("tatan:storage-sync", sync);
  }, []);

  const recentTools = recentIds
    .slice(0, 4)
    .map(getToolById)
    .filter((t): t is ToolDefinition => Boolean(t));

  const favoriteTools = favoriteIds
    .slice(0, 4)
    .map(getToolById)
    .filter((t): t is ToolDefinition => Boolean(t));

  return (
    <section className="space-y-8">
      {/* Quick actions 12-pill grid */}
      <div>
        <div className="mb-3.5 flex items-center gap-3">
          <h2 className="font-display text-[17px] font-extrabold tracking-tight text-[var(--ink)]">
            Quick actions
          </h2>
          <span className="h-px flex-1 bg-[var(--line-soft)]" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {quickTools.map((tool) => (
            <Link
              key={tool.id}
              href={`/tools/${normalizeSlug(tool.id)}`}
              data-cat={tool.category === "career" ? "images" : tool.category}
              onClick={() => recordToolAccess(tool)}
              className="card press flex items-center gap-2.5 p-2.5 text-left"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111]">
                <CategoryIcon id={tool.category} className="h-4 w-4" />
              </span>
              <span className="min-w-0 text-[12.5px] font-bold leading-[1.2] text-[var(--ink)]">
                {tool.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent files + Your tools strip */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-3 flex items-center gap-3">
            <h3 className="font-display text-[16px] font-extrabold tracking-tight text-[var(--ink)]">
              Recent files
            </h3>
            <span className="h-px flex-1 bg-[var(--line-soft)]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => openShellSearch("recent")}
              className="cursor-pointer text-[12px] font-semibold text-[var(--ink-2)] hover:text-[var(--ink)]"
            >
              All →
            </button>
          </div>

          <div className="card stripes p-4">
            {recentTools.length === 0 ? (
              <div className="flex min-h-[76px] flex-col items-center justify-center text-center">
                <p className="text-[13.5px] font-bold text-[var(--ink-2)]">
                  Nothing here yet
                </p>
                <p className="mt-0.5 text-[12px] text-[var(--ink-3)]">
                  Tools you open appear here for quick access.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {recentTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${normalizeSlug(tool.id)}`}
                    data-cat={tool.category === "career" ? "images" : tool.category}
                    onClick={() => recordToolAccess(tool)}
                    className="card-flat press flex items-center gap-2.5 p-2.5 text-left"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111]">
                      <CategoryIcon id={tool.category} className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold text-[var(--ink)]">
                        {tool.name}
                      </span>
                      <span className="block truncate text-[11.5px] text-[var(--ink-3)]">
                        {tool.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="mb-3 flex items-center gap-3">
            <h3 className="font-display text-[16px] font-extrabold tracking-tight text-[var(--ink)]">
              Your tools
            </h3>
            <span className="h-px flex-1 bg-[var(--line-soft)]" aria-hidden="true" />
          </div>

          <div className="card p-4">
            {favoriteTools.length === 0 ? (
              <button
                type="button"
                onClick={() => openShellSearch("favorites")}
                className="flex min-h-[76px] w-full cursor-pointer flex-col items-start justify-center text-left"
              >
                <span className="flex items-center gap-2 text-[13.5px] font-bold text-[var(--ink)]">
                  <StarIcon className="h-4 w-4 text-[var(--ink-2)]" />
                  Pin your favorites
                </span>
                <span className="mt-1 text-[12px] text-[var(--ink-3)]">
                  Star tools in Ctrl+K search to keep them handy here.
                </span>
              </button>
            ) : (
              <div className="space-y-1.5">
                {favoriteTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${normalizeSlug(tool.id)}`}
                    data-cat={tool.category === "career" ? "images" : tool.category}
                    onClick={() => recordToolAccess(tool)}
                    className="flex w-full items-center justify-between gap-2 rounded-[var(--r-sm)] px-2 py-1.5 text-left hover:bg-[var(--hover)]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111]">
                        <CategoryIcon id={tool.category} className="h-3 w-3" />
                      </span>
                      <span className="truncate text-[12.5px] font-bold text-[var(--ink)]">
                        {tool.name}
                      </span>
                    </span>
                    <StarIcon filled className="h-3.5 w-3.5 shrink-0 text-[var(--warning)]" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
