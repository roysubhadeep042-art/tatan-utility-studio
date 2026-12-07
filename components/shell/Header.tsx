"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGrid, Orbit } from "lucide-react";
import { useViewModeStore } from "@/store/useViewModeStore";
import { CATEGORIES, LANGUAGES } from "./catalog";
import type { ActiveNav } from "./Sidebar";
import {
  ChevronDownIcon,
  KeyboardIcon,
  LanguagesIcon,
  MenuIcon,
  MoonIcon,
  SettingsIcon,
  SunIcon,
} from "./icons";

interface HeaderProps {
  theme: "light" | "dark";
  lang: string;
  activeNav: ActiveNav;
  onToggleTheme: () => void;
  onChangeLang: (code: string) => void;
  onOpenMobileSidebar: () => void;
  onOpenSearch: () => void;
  onOpenShortcuts: () => void;
  onOpenSupport: () => void;
  onClearSaved: () => void;
}

export function Header({
  theme,
  lang,
  activeNav,
  onToggleTheme,
  onChangeLang,
  onOpenMobileSidebar,
  onOpenSearch,
  onOpenShortcuts,
  onOpenSupport,
  onClearSaved,
}: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const viewMode = useViewModeStore((s) => s.viewMode);
  const setViewMode = useViewModeStore((s) => s.setViewMode);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (langOpen && langRef.current && !langRef.current.contains(target)) {
        setLangOpen(false);
      }
      if (settingsOpen && settingsRef.current && !settingsRef.current.contains(target)) {
        setSettingsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [langOpen, settingsOpen]);

  const activeCategory = CATEGORIES.find((c) => c.id === activeNav);
  const breadcrumbLabel =
    activeNav === "home"
      ? "Dashboard"
      : activeNav === "recent"
        ? "Recent"
        : activeNav === "favorites"
          ? "Favorites"
          : activeCategory?.label ?? "Dashboard";

  return (
    <header className="flex h-[var(--header-height)] shrink-0 items-center justify-between gap-3 border-b border-[var(--line-soft)] bg-[var(--paper)] px-4 md:px-6">
      {/* Left: Mobile toggle + Breadcrumb + Ctrl+K Search trigger */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] text-[var(--ink-2)] hover:bg-[var(--hover)] md:hidden"
        >
          <MenuIcon className="h-4 w-4" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px]">
          <span className="font-medium text-[var(--ink-2)]">Dashboard</span>
          {breadcrumbLabel !== "Dashboard" && (
            <>
              <span className="text-[var(--ink-4)]">/</span>
              <span className="font-semibold text-[var(--ink)]">{breadcrumbLabel}</span>
            </>
          )}
        </nav>

        <span className="hidden h-4 w-px bg-[var(--line-mid)] sm:inline-block" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenSearch}
          className="hidden cursor-pointer items-center gap-1.5 rounded-[var(--r-sm)] px-1.5 py-1 text-[13px] text-[var(--ink-3)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--ink)] sm:inline-flex"
        >
          <kbd className="rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 font-sans text-[11px] font-medium leading-none text-[var(--ink-2)] shadow-[var(--sh-sm)]">
            Ctrl
          </kbd>
          <kbd className="rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 font-sans text-[11px] font-medium leading-none text-[var(--ink-2)] shadow-[var(--sh-sm)]">
            K
          </kbd>
          <span className="ml-0.5 text-[var(--ink-3)]">search</span>
        </button>
      </div>

      {/* Right: 3D ORBIT / BACK TO STUDIO toggle + Language selector + Local pill + Theme toggle + Settings */}
      <div className="flex shrink-0 items-center gap-2">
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
          title={viewMode === "studio" || pathname !== "/" ? "Enter 3D Spatial Orbit" : "Return to 2D Utility Studio"}
          className={[
            "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--r)] border px-3 font-mono text-[11px] font-bold tracking-wider shadow-[var(--sh-sm)] transition-all",
            viewMode !== "studio" && pathname === "/"
              ? "border-[#FF5500] bg-[#140a05] text-white shadow-[0_0_16px_rgba(255,85,0,0.3)]"
              : "border-[var(--edge-strong)] bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] text-[var(--ink)] hover:border-[var(--accent)]",
          ].join(" ")}
        >
          {viewMode !== "studio" && pathname === "/" ? (
            <>
              <LayoutGrid className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>BACK TO STUDIO</span>
            </>
          ) : (
            <>
              <Orbit className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>3D ORBIT</span>
            </>
          )}
        </button>

        {/* Language selector */}
        <div className="relative" ref={langRef}>
          <button
            type="button"
            onClick={() => setLangOpen((v) => !v)}
            aria-expanded={langOpen}
            aria-haspopup="listbox"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] px-2.5 text-[12px] font-semibold text-[var(--ink)] shadow-[var(--sh-sm)] transition-colors hover:bg-[var(--hover)]"
          >
            <LanguagesIcon className="h-3.5 w-3.5 text-[var(--ink-2)]" />
            <span>{lang}</span>
            <ChevronDownIcon className="h-3 w-3 text-[var(--ink-3)]" />
          </button>

          {langOpen && (
            <div
              role="listbox"
              aria-label="Language"
              className="glass-floating anim-pop absolute right-0 z-40 mt-1.5 w-36 overflow-hidden rounded-[var(--r)] p-1"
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
                    "flex w-full cursor-pointer items-center justify-between rounded-[var(--r-sm)] px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors",
                    lang === item.code
                      ? "bg-[var(--ink)] text-[var(--paper)]"
                      : "text-[var(--ink)] hover:bg-[var(--hover)]",
                  ].join(" ")}
                >
                  <span>{item.label}</span>
                  <span className="text-[11px] opacity-70">{item.code}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Local pill with .local-note dot */}
        <div
          title="100% browser-local processing. Your files never leave this device."
          style={{
            background:
              theme === "dark"
                ? "color-mix(in srgb, var(--mint) 22%, var(--surface))"
                : "color-mix(in srgb, var(--mint) 55%, var(--surface))",
          }}
          className="inline-flex h-8 items-center rounded-[var(--r)] border border-[var(--edge-strong)] px-3 shadow-[var(--sh-sm)]"
        >
          <span className="local-note text-[var(--ink)]">Local</span>
        </div>

        {/* Light / Dark theme toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          title={theme === "dark" ? "Light mode (D)" : "Dark mode (D)"}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--sh-sm)] transition-colors hover:bg-[var(--hover)]"
        >
          {theme === "dark" ? (
            <SunIcon className="h-4 w-4" />
          ) : (
            <MoonIcon className="h-4 w-4" />
          )}
        </button>

        {/* Settings button */}
        <div className="relative" ref={settingsRef}>
          <button
            type="button"
            onClick={() => setSettingsOpen((v) => !v)}
            aria-label="Settings"
            aria-expanded={settingsOpen}
            title="Settings & Shortcuts (?)"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--sh-sm)] transition-colors hover:bg-[var(--hover)]"
          >
            <SettingsIcon className="h-4 w-4" />
          </button>

          {settingsOpen && (
            <div className="glass-floating anim-pop absolute right-0 z-40 mt-1.5 w-52 overflow-hidden rounded-[var(--r)] p-1.5">
              <div className="px-2 py-1 text-[11px] font-semibold text-[var(--ink-3)]">
                Preferences
              </div>
              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  setSettingsOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[var(--r-sm)] px-2.5 py-1.5 text-left text-[12.5px] font-medium text-[var(--ink)] hover:bg-[var(--hover)]"
              >
                <span className="flex items-center gap-2">
                  {theme === "dark" ? <SunIcon className="h-3.5 w-3.5" /> : <MoonIcon className="h-3.5 w-3.5" />}
                  {theme === "dark" ? "Light theme" : "Dark theme"}
                </span>
                <kbd className="rounded border border-[var(--edge)] px-1 text-[10px] text-[var(--ink-3)]">
                  D
                </kbd>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSettingsOpen(false);
                  onOpenShortcuts();
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[var(--r-sm)] px-2.5 py-1.5 text-left text-[12.5px] font-medium text-[var(--ink)] hover:bg-[var(--hover)]"
              >
                <span className="flex items-center gap-2">
                  <KeyboardIcon className="h-3.5 w-3.5" />
                  Keyboard shortcuts
                </span>
                <kbd className="rounded border border-[var(--edge)] px-1 text-[10px] text-[var(--ink-3)]">
                  ?
                </kbd>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSettingsOpen(false);
                  onOpenSupport();
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-[var(--r-sm)] px-2.5 py-1.5 text-left text-[12.5px] font-medium text-[var(--ink)] hover:bg-[var(--hover)]"
              >
                <span>About Tatan &amp; Creator</span>
              </button>
              <div className="my-1 border-t border-[var(--line-soft)]" />
              <button
                type="button"
                onClick={() => {
                  onClearSaved();
                  setSettingsOpen(false);
                }}
                className="flex w-full cursor-pointer items-center rounded-[var(--r-sm)] px-2.5 py-1.5 text-left text-[12.5px] font-medium text-[var(--danger)] hover:bg-[var(--danger-soft)]"
              >
                Clear recent & favorites
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
