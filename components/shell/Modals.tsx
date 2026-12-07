"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { normalizeSlug } from "@/data/toolsRegistry";
import { CATEGORIES, TOOLS_CATALOG, type CategoryId, type ToolItem } from "./catalog";
import {
  CategoryIcon,
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  KeyboardIcon,
  SearchIcon,
  StarIcon,
} from "./icons";

export type SearchFilter = "all" | "recent" | "favorites" | CategoryId;

interface SearchModalProps {
  open: boolean;
  filter: SearchFilter;
  recentIds: string[];
  favoriteIds: string[];
  onFilterChange: (filter: SearchFilter) => void;
  onClose: () => void;
  onSelectTool: (tool: ToolItem) => void;
  onToggleFavorite: (toolId: string) => void;
}

export function SearchModal({
  open,
  filter,
  recentIds,
  favoriteIds,
  onFilterChange,
  onClose,
  onSelectTool,
  onToggleFavorite,
}: SearchModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  function handleClose() {
    setQuery("");
    setActiveIndex(0);
    onClose();
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const filteredTools = useMemo(() => {
    let base = TOOLS_CATALOG;
    if (filter === "recent") {
      const order = new Map(recentIds.map((id, idx) => [id, idx]));
      base = TOOLS_CATALOG.filter((t) => order.has(t.id)).sort(
        (a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0),
      );
    } else if (filter === "favorites") {
      const favSet = new Set(favoriteIds);
      base = TOOLS_CATALOG.filter((t) => favSet.has(t.id));
    } else if (filter !== "all") {
      base = TOOLS_CATALOG.filter((t) => t.category === filter);
    }

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q),
    );
  }, [filter, query, recentIds, favoriteIds]);

  const clampedIndex = Math.min(activeIndex, Math.max(0, filteredTools.length - 1));

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search tools"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
      className="glass-floating anim-pop m-auto mt-[11vh] w-[min(94vw,720px)] overflow-hidden rounded-xl p-0 text-primary max-md:mt-3"
    >
      {/* Search bar */}
      <div className="flex items-center gap-3 border-b border-[var(--line-soft)] bg-[var(--field)] px-4 py-3">
        <SearchIcon className="h-4 w-4 shrink-0 text-[var(--ink-3)]" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIndex((i) => Math.min(filteredTools.length - 1, i + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIndex((i) => Math.max(0, i - 1));
            } else if (e.key === "Enter" && filteredTools[clampedIndex]) {
              e.preventDefault();
              onSelectTool(filteredTools[clampedIndex]);
              handleClose();
            }
          }}
          placeholder="Search tools, formats, or categories..."
          className="min-w-0 flex-1 bg-transparent text-[14px] font-medium text-[var(--ink)] placeholder:text-[var(--ink-4)] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="cursor-pointer rounded-[var(--r-sm)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-3)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
          >
            Clear
          </button>
        )}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close search"
          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--r-sm)] text-[var(--ink-3)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      {/* Filter chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[var(--line-soft)] bg-[var(--paper)] px-4 py-2">
        <button
          type="button"
          onClick={() => onFilterChange("all")}
          className={["chip cursor-pointer shrink-0", filter === "all" ? "chip-on" : ""].join(" ")}
        >
          All
        </button>
        <button
          type="button"
          onClick={() => onFilterChange("recent")}
          className={["chip cursor-pointer shrink-0", filter === "recent" ? "chip-on" : ""].join(" ")}
        >
          <ClockIcon className="h-3 w-3" />
          Recent ({recentIds.length})
        </button>
        <button
          type="button"
          onClick={() => onFilterChange("favorites")}
          className={["chip cursor-pointer shrink-0", filter === "favorites" ? "chip-on" : ""].join(" ")}
        >
          <StarIcon filled={filter === "favorites"} className="h-3 w-3" />
          Favorites ({favoriteIds.length})
        </button>
        {CATEGORIES.slice(0, 7).map((cat) => (
          <button
            key={cat.id}
            type="button"
            data-cat={cat.dataCat}
            onClick={() => onFilterChange(cat.id)}
            className={["chip cursor-pointer shrink-0", filter === cat.id ? "chip-on" : ""].join(" ")}
          >
            <span className="h-2 w-2 rounded-full border border-[var(--edge-strong)] bg-[var(--cat)]" />
            {cat.label}
          </button>
        ))}
      </div>

      {/* Results list */}
      <div className="max-h-[52vh] overflow-y-auto p-2">
        {filteredTools.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[13px] font-semibold text-[var(--ink-2)]">
              {filter === "recent"
                ? "No recent tools yet"
                : filter === "favorites"
                  ? "No favorite tools pinned yet"
                  : "No matching tools found"}
            </p>
            <p className="mt-1 text-[12px] text-[var(--ink-3)]">
              {filter === "favorites"
                ? "Click the star icon on any tool to save it here."
                : "Try searching by keyword or switch category filters."}
            </p>
          </div>
        ) : (
          <ul className="space-y-1">
            {filteredTools.map((tool, index) => {
              const cat = CATEGORIES.find((c) => c.id === tool.category);
              const isFav = favoriteIds.includes(tool.id);
              const isSelected = index === clampedIndex;
              return (
                <li key={tool.id} data-cat={cat?.dataCat ?? tool.category}>
                  <div
                    className={[
                      "flex items-center justify-between gap-2 rounded-[var(--r)] px-2.5 py-2 transition-colors",
                      isSelected ? "bg-[var(--hover)]" : "hover:bg-[var(--hover)]",
                    ].join(" ")}
                  >
                    <Link
                      href={`/tools/${normalizeSlug(tool.id)}`}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => {
                        onSelectTool(tool);
                        handleClose();
                      }}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111]">
                        <CategoryIcon id={tool.category} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="truncate text-[13.5px] font-bold text-[var(--ink)]">
                            {tool.name}
                          </span>
                          <span className="rounded-[4px] border border-[var(--edge)] bg-[var(--surface-2)] px-1.5 py-0.5 text-[10.5px] font-semibold text-[var(--ink-3)]">
                            {cat?.label}
                          </span>
                        </span>
                        <span className="block truncate text-[12px] text-[var(--ink-3)]">
                          {tool.description}
                        </span>
                      </span>
                    </Link>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(tool.id)}
                        aria-label={isFav ? `Remove ${tool.name} from favorites` : `Add ${tool.name} to favorites`}
                        title={isFav ? "Unpin favorite" : "Pin to favorites"}
                        className={[
                          "inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--r-sm)] transition-colors hover:bg-[var(--surface-2)]",
                          isFav ? "text-[var(--warning)]" : "text-[var(--ink-4)] hover:text-[var(--ink)]",
                        ].join(" ")}
                      >
                        <StarIcon filled={isFav} className="h-3.5 w-3.5" />
                      </button>
                      <ChevronRightIcon className="h-4 w-4 text-[var(--ink-4)]" />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Footer hints */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line-soft)] bg-[var(--paper)] px-4 py-2 text-[11.5px] text-[var(--ink-3)]">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 text-[10.5px] font-medium">
              ↑↓
            </kbd>
            Navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 text-[10.5px] font-medium">
              ↵
            </kbd>
            Open
          </span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 text-[10.5px] font-medium">
              Esc
            </kbd>
            Close
          </span>
        </div>
        <span className="local-note">All tools run locally</span>
      </div>
    </dialog>
  );
}

interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

const SHORTCUT_GROUPS = [
  {
    title: "Navigation",
    items: [
      { label: "Search all tools", keys: ["Ctrl", "K"] },
      { label: "Collapse / expand sidebar", keys: ["["] },
      { label: "Keyboard shortcuts", keys: ["?"] },
      { label: "Close active modal", keys: ["Esc"] },
    ],
  },
  {
    title: "Workspace",
    items: [
      { label: "Toggle light / dark theme", keys: ["D"] },
      { label: "Move between search results", keys: ["↑", "↓"] },
      { label: "Open selected tool", keys: ["↵"] },
    ],
  },
];

export function ShortcutsModal({ open, onClose }: ShortcutsModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Keyboard shortcuts"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="glass-floating anim-pop m-auto max-h-[85vh] w-[min(92vw,520px)] overflow-hidden rounded-xl p-0 text-primary"
    >
      <div className="flex items-center justify-between border-b border-[var(--line-soft)] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface-2)] text-[var(--ink)]">
            <KeyboardIcon className="h-4 w-4" />
          </span>
          <h2 className="font-display text-[15px] font-extrabold tracking-tight text-[var(--ink)]">
            Keyboard shortcuts
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close shortcuts"
          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--r-sm)] text-[var(--ink-3)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-5 overflow-y-auto p-5">
        {SHORTCUT_GROUPS.map((group) => (
          <section key={group.title}>
            <h3 className="label mb-2">{group.title}</h3>
            <div className="divide-y divide-[var(--line-soft)] rounded-[var(--r)] border border-[var(--edge)] bg-[var(--field)]">
              {group.items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-[13px]"
                >
                  <span className="font-medium text-[var(--ink)]">{item.label}</span>
                  <span className="flex items-center gap-1">
                    {item.keys.map((key) => (
                      <kbd
                        key={key}
                        className="min-w-[24px] rounded-[5px] border border-[var(--edge-strong)] bg-[var(--surface)] px-1.5 py-0.5 text-center font-sans text-[11px] font-semibold text-[var(--ink-2)] shadow-[var(--sh-sm)]"
                      >
                        {key}
                      </kbd>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </dialog>
  );
}

interface SupportModalProps {
  open: boolean;
  onClose: () => void;
}

export function SupportModal({ open, onClose }: SupportModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Developer Credentials & About Tatan"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="glass-floating anim-pop m-auto w-[min(92vw,500px)] overflow-hidden rounded-xl p-6 text-primary"
    >
      <div className="flex items-start justify-between gap-3 border-b border-[var(--line-soft)] pb-4">
        <div>
          <span className="rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] px-2 py-0.5 text-[10.5px] font-bold text-[var(--ink)]">
            Developer Credentials
          </span>
          <h2 className="font-display text-[20px] font-extrabold tracking-tight text-[var(--ink)] mt-1.5">
            Subhadeep Roy (Tatan) · শুভদীপ রায়
          </h2>
          <p className="text-[13px] text-[var(--ink-2)] font-medium">
            AI Content Specialist, Prompt Engineer & Full-Stack Developer
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close about dialog"
          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--r-sm)] text-[var(--ink-3)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 space-y-3.5 text-[13px] text-[var(--ink-2)]">
        <p>
          <strong className="text-[var(--ink)]">Education:</strong> B.Tech Electrical Engineering (NIT Silchar)
        </p>
        <p className="leading-relaxed">
          Creator of Tatan — 100% browser-local utility studio. Zero uploads, zero sign-up required, lightning fast privacy-first client engines.
        </p>

        <div className="pt-2">
          <span className="label mb-2 block">Projects & Ecosystem</span>
          <div className="grid grid-cols-1 gap-2">
            <a
              href="https://subhadeep-in-three-dimensions.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] p-2.5 font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>3D Portfolio (Subhadeep Roy)</span>
              <span className="text-[11.5px] opacity-75">Visit →</span>
            </a>
            <a
              href="https://github.com/roysubhadeep042-art"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] p-2.5 font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>GitHub (roysubhadeep042-art)</span>
              <span className="text-[11.5px] opacity-75">Visit →</span>
            </a>
            <a
              href="https://ashuaitosh.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] p-2.5 font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>AshuAITosh</span>
              <span className="text-[11.5px] opacity-75">Visit →</span>
            </a>
            <a
              href="https://bharat-knowledge-hub.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] p-2.5 font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Bharat Knowledge Hub</span>
              <span className="text-[11.5px] opacity-75">Visit →</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--line-soft)] pt-4">
        <a
          href="https://subhadeep-in-three-dimensions.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="btn tactile-primary font-bold"
        >
          View 3D Portfolio
        </a>
        <button
          type="button"
          onClick={onClose}
          className="btn btn-secondary cursor-pointer px-4"
        >
          Close
        </button>
      </div>
    </dialog>
  );
}
