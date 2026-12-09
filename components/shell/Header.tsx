"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Crown, LayoutGrid, Orbit, Palette, Sparkles } from "lucide-react";
import { allTools, normalizeSlug } from "@/data/toolsRegistry";
import { getStudioTheme, STUDIO_THEMES } from "@/lib/studioThemes";
import { useProStore } from "@/store/useProStore";
import { useViewModeStore } from "@/store/useViewModeStore";
import { CATEGORIES, LANGUAGES, TOOLS_CATALOG, type ToolItem } from "./catalog";
import {
  CategoryIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  KeyboardIcon,
  LanguagesIcon,
  SearchIcon,
  SettingsIcon,
  TatanLogo,
} from "./icons";

const emptySubscribe = () => () => {};

interface HeaderProps {
  lang: string;
  onChangeLang: (code: string) => void;
  onSelectTool: (tool: ToolItem) => void;
  onOpenSearch: () => void;
  onOpenShortcuts: () => void;
  onOpenSupport: () => void;
  onClearSaved: () => void;
}

export function Header({
  lang,
  onChangeLang,
  onSelectTool,
  onOpenSearch,
  onOpenShortcuts,
  onOpenSupport,
  onClearSaved,
}: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const viewMode = useViewModeStore((s) => s.viewMode);
  const setViewMode = useViewModeStore((s) => s.setViewMode);
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const setStudioTheme = useViewModeStore((s) => s.setStudioTheme);
  const activeTheme = getStudioTheme(studioTheme);

  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isPro = useProStore((s) => s.isPro);
  const openUpgradeModal = useProStore((s) => s.openUpgradeModal);
  const showProActive = isHydrated && isPro;

  const [spotlightQuery, setSpotlightQuery] = useState("");
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const [themeOpen, setThemeOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const spotlightRef = useRef<HTMLDivElement>(null);
  const spotlightInputRef = useRef<HTMLInputElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  const spotlightResults = useMemo(() => {
    const q = spotlightQuery.trim().toLowerCase();
    if (!q) return TOOLS_CATALOG.slice(0, 8);
    return TOOLS_CATALOG.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q),
    ).slice(0, 10);
  }, [spotlightQuery]);

  const clampedIndex = Math.min(
    spotlightIndex,
    Math.max(0, spotlightResults.length - 1),
  );

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (spotlightOpen && spotlightRef.current && !spotlightRef.current.contains(target)) {
        setSpotlightOpen(false);
      }
      if (themeOpen && themeRef.current && !themeRef.current.contains(target)) {
        setThemeOpen(false);
      }
      if (langOpen && langRef.current && !langRef.current.contains(target)) {
        setLangOpen(false);
      }
      if (settingsOpen && settingsRef.current && !settingsRef.current.contains(target)) {
        setSettingsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [spotlightOpen, themeOpen, langOpen, settingsOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/90 bg-white/85 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: TATAN Brand + 100% Local • Zero Upload Pill */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/"
            onClick={() => setViewMode("studio")}
            className="flex items-center gap-2 rounded-xl px-1 py-0.5 transition-opacity hover:opacity-90"
            title="Tatan Utility Studio"
          >
            <TatanLogo className="h-7 w-7 shrink-0" />
            <span className="font-display text-[16px] font-extrabold tracking-tight text-slate-900">
              TATAN
            </span>
          </Link>

          <div
            className="hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold shadow-xs sm:inline-flex"
            style={{
              backgroundColor: activeTheme.tint,
              borderColor: activeTheme.soft,
              color: activeTheme.primary,
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: activeTheme.secondary }}
              aria-hidden="true"
            />
            <span>100% Local • Zero Upload</span>
          </div>
        </div>

        {/* Center: Wide Spotlight Command Search Bar */}
        <div className="relative mx-2 max-w-[520px] flex-1" ref={spotlightRef}>
          <div
            className="flex h-9 w-full items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3.5 shadow-xs transition-all focus-within:border-[var(--studio-accent)] focus-within:ring-2 focus-within:ring-[color-mix(in_srgb,var(--studio-accent)_22%,transparent)]"
          >
            <SearchIcon className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              ref={spotlightInputRef}
              type="search"
              value={spotlightQuery}
              onFocus={() => setSpotlightOpen(true)}
              onChange={(e) => {
                setSpotlightQuery(e.target.value);
                setSpotlightIndex(0);
                setSpotlightOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setSpotlightOpen(true);
                  setSpotlightIndex((i) =>
                    Math.min(spotlightResults.length - 1, i + 1),
                  );
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setSpotlightIndex((i) => Math.max(0, i - 1));
                } else if (e.key === "Enter" && spotlightResults[clampedIndex]) {
                  e.preventDefault();
                  const chosen = spotlightResults[clampedIndex];
                  setSpotlightOpen(false);
                  onSelectTool(chosen);
                } else if (e.key === "Escape") {
                  setSpotlightOpen(false);
                  spotlightInputRef.current?.blur();
                }
              }}
              placeholder={`Search ${allTools.length} local tools...`}
              aria-label="Spotlight command search"
              className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={onOpenSearch}
              title="Open full command palette (Ctrl+K)"
              className="hidden shrink-0 cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-slate-500 hover:text-slate-900 sm:inline-flex"
            >
              Ctrl+K
            </button>
          </div>

          {spotlightOpen && (
            <div className="anim-pop absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-white/95 bg-white/95 p-2 shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center justify-between px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                <span>
                  {spotlightQuery.trim()
                    ? `${spotlightResults.length} matching tools`
                    : "Quick Spotlight Results"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSpotlightOpen(false);
                    onOpenSearch();
                  }}
                  className="cursor-pointer font-semibold text-[var(--studio-accent)] hover:underline"
                >
                  Full Search →
                </button>
              </div>

              {spotlightResults.length === 0 ? (
                <div className="py-6 text-center text-[12.5px] text-slate-500">
                  No tools matched &ldquo;{spotlightQuery}&rdquo;.
                </div>
              ) : (
                <ul className="max-h-80 space-y-0.5 overflow-y-auto pt-1">
                  {spotlightResults.map((tool, index) => {
                    const cat = CATEGORIES.find((c) => c.id === tool.category);
                    const isSelected = index === clampedIndex;
                    return (
                      <li key={tool.id}>
                        <Link
                          href={`/tools/${normalizeSlug(tool.id)}`}
                          onMouseEnter={() => setSpotlightIndex(index)}
                          onClick={() => {
                            setSpotlightOpen(false);
                            onSelectTool(tool);
                          }}
                          className={[
                            "flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition-colors",
                            isSelected ? "bg-slate-100" : "hover:bg-slate-50",
                          ].join(" ")}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 text-white shadow-xs"
                              style={{ backgroundColor: activeTheme.primary }}
                            >
                              <CategoryIcon id={tool.category} className="h-3.5 w-3.5" />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-[13px] font-bold text-slate-900">
                                {tool.name}
                              </span>
                              <span className="block truncate text-[11.5px] text-slate-500">
                                {tool.description}
                              </span>
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-1.5">
                            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
                              {cat?.label}
                            </span>
                            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right: 10-Color Theme Switcher, 3D Orbit Toggle, Language, Local, Settings */}
        <div className="flex shrink-0 items-center gap-2">
          {/* 10-Color Studio Theme Switcher */}
          <div className="relative" ref={themeRef}>
            <button
              type="button"
              onClick={() => setThemeOpen((v) => !v)}
              aria-expanded={themeOpen}
              aria-label="Switch studio theme"
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-2.5 text-[12px] font-semibold text-slate-800 shadow-xs transition-colors hover:bg-white"
            >
              <span
                className="h-3 w-3 rounded-full border border-black/10 shadow-xs"
                style={{
                  background: `linear-gradient(135deg, ${activeTheme.primary}, ${activeTheme.secondary})`,
                }}
              />
              <span className="hidden md:inline">{activeTheme.label}</span>
              <Palette className="h-3.5 w-3.5 text-slate-500 md:hidden" />
              <ChevronDownIcon className="h-3 w-3 text-slate-400" />
            </button>

            {themeOpen && (
              <div className="anim-pop absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-white/95 bg-white/95 p-3 shadow-2xl backdrop-blur-2xl">
                <div className="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-[var(--studio-accent)]" />
                    Studio Theme (10)
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {activeTheme.id}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {STUDIO_THEMES.map((item) => {
                    const selected = item.id === studioTheme;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setStudioTheme(item.id);
                          setThemeOpen(false);
                        }}
                        className={[
                          "flex cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left text-[12px] font-semibold transition-all",
                          selected
                            ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                            : "border-slate-200/80 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50",
                        ].join(" ")}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/10"
                          style={{
                            background: `linear-gradient(135deg, ${item.primary}, ${item.secondary})`,
                          }}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 3D ORBIT / BACK TO STUDIO Toggle */}
          <button
            type="button"
            onClick={() => {
              if (pathname !== "/") {
                setViewMode("orbit");
                router.push("/");
                return;
              }
              setViewMode(viewMode === "studio" ? "orbit" : "studio");
            }}
            className="hidden cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider shadow-xs transition-all lg:inline-flex"
            style={
              viewMode !== "studio" && pathname === "/"
                ? {
                    backgroundColor: activeTheme.primary,
                    borderColor: activeTheme.primary,
                    color: "#ffffff",
                  }
                : {
                    backgroundColor: activeTheme.tint,
                    borderColor: activeTheme.soft,
                    color: activeTheme.primary,
                  }
            }
          >
            {viewMode !== "studio" && pathname === "/" ? (
              <>
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>BACK TO STUDIO</span>
              </>
            ) : (
              <>
                <Orbit className="h-3.5 w-3.5" />
                <span>3D ORBIT</span>
              </>
            )}
          </button>

          {/* Language Selector */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-slate-200/90 bg-white/90 px-2.5 text-[12px] font-semibold text-slate-800 shadow-xs transition-colors hover:bg-white"
            >
              <LanguagesIcon className="h-3.5 w-3.5 text-slate-500" />
              <span>{lang}</span>
              <ChevronDownIcon className="h-3 w-3 text-slate-400" />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label="Language"
                className="anim-pop absolute right-0 z-50 mt-2 w-36 overflow-hidden rounded-2xl border border-white/95 bg-white/95 p-1 shadow-2xl backdrop-blur-2xl"
              >
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={lang === item.code}
                    onClick={() => {
                      onChangeLang(item.code);
                      setLangOpen(false);
                    }}
                    className={[
                      "flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors",
                      lang === item.code
                        ? "bg-slate-900 text-white"
                        : "text-slate-700 hover:bg-slate-100",
                    ].join(" ")}
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] opacity-70">{item.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Subtle Pro Badge */}
          <button
            type="button"
            onClick={() =>
              openUpgradeModal(
                showProActive
                  ? null
                  : {
                      kind: "manual",
                      message: "",
                    },
              )
            }
            title={
              showProActive
                ? "Tatan Pro Active — Manage license"
                : "Upgrade to Tatan Pro for unlimited batch & large files"
            }
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[11.5px] font-bold shadow-xs transition-all hover:opacity-90"
            style={
              showProActive
                ? {
                    backgroundColor: "#ecfdf5",
                    borderColor: "#a7f3d0",
                    color: "#047857",
                  }
                : {
                    backgroundColor: activeTheme.tint,
                    borderColor: activeTheme.soft,
                    color: activeTheme.primary,
                  }
            }
          >
            <Crown className="h-3.5 w-3.5" />
            <span>{showProActive ? "Pro Active" : "Pro"}</span>
          </button>

          {/* Local Indicator */}
          <div
            title="100% browser-local processing. Your files never leave this device."
            className="hidden h-8 items-center rounded-full border border-emerald-200 bg-emerald-50/90 px-3 shadow-xs xl:inline-flex"
          >
            <span className="local-note text-emerald-900">Local</span>
          </div>

          {/* Settings & About */}
          <div className="relative" ref={settingsRef}>
            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              aria-label="Settings and About"
              aria-expanded={settingsOpen}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-xs transition-colors hover:bg-white"
            >
              <SettingsIcon className="h-4 w-4" />
            </button>

            {settingsOpen && (
              <div className="anim-pop absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-white/95 bg-white/95 p-1.5 shadow-2xl backdrop-blur-2xl">
                <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Studio Controls
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    onOpenShortcuts();
                  }}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-800 hover:bg-slate-100"
                >
                  <span className="flex items-center gap-2">
                    <KeyboardIcon className="h-3.5 w-3.5" />
                    Keyboard shortcuts
                  </span>
                  <kbd className="rounded border border-slate-200 px-1 text-[10px] text-slate-500">
                    ?
                  </kbd>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    onOpenSupport();
                  }}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-800 hover:bg-slate-100"
                >
                  <span>About Tatan &amp; Creator</span>
                </button>
                <Link
                  href="/tools"
                  onClick={() => setSettingsOpen(false)}
                  className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-800 hover:bg-slate-100"
                >
                  <span>All Tools Directory</span>
                  <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
                </Link>
                <div className="my-1 border-t border-slate-200/80" />
                <button
                  type="button"
                  onClick={() => {
                    onClearSaved();
                    setSettingsOpen(false);
                  }}
                  className="flex w-full cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left text-[12.5px] font-medium text-rose-600 hover:bg-rose-50"
                >
                  Clear recent &amp; favorites
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
