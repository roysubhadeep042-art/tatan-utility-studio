"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ViewModeSwitcher } from "@/components/spatial/ViewModeSwitcher";
import { normalizeSlug } from "@/data/toolsRegistry";
import { getStudioTheme, STUDIO_THEMES, type StudioThemeId } from "@/lib/studioThemes";
import {
  notifyStorageSync,
  useLocalString,
  useLocalStringArray,
} from "@/lib/useLocalStorage";
import { UpgradeProModal } from "@/components/ui/UpgradeProModal";
import { useViewModeStore } from "@/store/useViewModeStore";
import { STORAGE_KEYS, type ToolItem } from "./catalog";
import { Header } from "./Header";
import { MegaRibbon } from "./MegaRibbon";
import { SearchModal, ShortcutsModal, SupportModal, type SearchFilter } from "./Modals";

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const setStudioTheme = useViewModeStore((s) => s.setStudioTheme);

  const [lang, setLang] = useLocalString(STORAGE_KEYS.lang, "EN");
  const [recentIds, setRecentIds] = useLocalStringArray(STORAGE_KEYS.recent);
  const [favoriteIds, setFavoriteIds] = useLocalStringArray(STORAGE_KEYS.favorites);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchFilter, setSearchFilter] = useState<SearchFilter>("all");
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  const activeTheme = getStudioTheme(studioTheme);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem("tatan:studio-theme");
        const valid = STUDIO_THEMES.find((t) => t.id === saved);
        if (valid) setStudioTheme(valid.id as StudioThemeId);
      } catch {
        // Ignore
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [setStudioTheme]);

  useEffect(() => {
    document.documentElement.dataset.theme = "light";
    const root = document.documentElement.style;
    root.setProperty("--studio-accent", activeTheme.primary);
    root.setProperty("--studio-accent-2", activeTheme.secondary);
    root.setProperty("--studio-soft", activeTheme.soft);
    root.setProperty("--accent", activeTheme.primary);
    root.setProperty("--focus", activeTheme.primary);
  }, [activeTheme]);

  const handleChangeLang = useCallback(
    (code: string) => {
      setLang(code);
    },
    [setLang],
  );

  const openSearch = useCallback((filter: SearchFilter = "all") => {
    setSearchFilter(filter);
    setShortcutsOpen(false);
    setSupportOpen(false);
    setSearchOpen(true);
  }, []);

  const handleSelectTool = useCallback(
    (tool: ToolItem) => {
      const slug = normalizeSlug(tool.id);
      setRecentIds((prev) => [slug, ...prev.filter((id) => id !== slug)].slice(0, 20));
      router.push(`/tools/${slug}`);
    },
    [router, setRecentIds],
  );

  const handleToggleFavorite = useCallback(
    (toolId: string) => {
      setFavoriteIds((prev) =>
        prev.includes(toolId)
          ? prev.filter((id) => id !== toolId)
          : [toolId, ...prev],
      );
    },
    [setFavoriteIds],
  );

  const handleClearSaved = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEYS.recent);
      localStorage.removeItem(STORAGE_KEYS.favorites);
    } catch {
      // Ignore
    }
    notifyStorageSync();
  }, []);

  useEffect(() => {
    function onOpenSearch(e: Event) {
      const detail = (e as CustomEvent<{ filter?: SearchFilter }>).detail;
      openSearch(detail?.filter ?? "all");
    }
    function onOpenSupport() {
      setSearchOpen(false);
      setShortcutsOpen(false);
      setSupportOpen(true);
    }
    function onOpenShortcuts() {
      setSearchOpen(false);
      setSupportOpen(false);
      setShortcutsOpen(true);
    }

    window.addEventListener("tatan:open-search", onOpenSearch);
    window.addEventListener("tatan:open-support", onOpenSupport);
    window.addEventListener("tatan:open-shortcuts", onOpenShortcuts);
    return () => {
      window.removeEventListener("tatan:open-search", onOpenSearch);
      window.removeEventListener("tatan:open-support", onOpenSupport);
      window.removeEventListener("tatan:open-shortcuts", onOpenShortcuts);
    };
  }, [openSearch]);

  // Global keyboard shortcuts: Ctrl/Cmd+K, ?
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => {
          if (!prev) {
            setShortcutsOpen(false);
            setSupportOpen(false);
            setSearchFilter("all");
          }
          return !prev;
        });
        return;
      }

      const target = e.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;

      if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "?") {
        e.preventDefault();
        setSearchOpen(false);
        setSupportOpen(false);
        setShortcutsOpen((prev) => !prev);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[300] focus:rounded-md focus:border-2 focus:border-[var(--edge)] focus:bg-[var(--yellow)] focus:px-3 focus:py-1.5 focus:font-bold focus:text-[#111]"
      >
        Skip to content
      </a>

      <div
        className="relative flex min-h-dvh w-full flex-col text-slate-900"
        style={{ background: activeTheme.backdrop }}
      >
        <Header
          lang={lang}
          onChangeLang={handleChangeLang}
          onSelectTool={handleSelectTool}
          onOpenSearch={() => openSearch("all")}
          onOpenShortcuts={() => {
            setSearchOpen(false);
            setSupportOpen(false);
            setShortcutsOpen(true);
          }}
          onOpenSupport={() => {
            setSearchOpen(false);
            setShortcutsOpen(false);
            setSupportOpen(true);
          }}
          onClearSaved={handleClearSaved}
        />

        <MegaRibbon />

        <main id="main" className="relative min-h-0 flex-1">
          {children}
        </main>

        {pathname === "/" && (
          <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
            <ViewModeSwitcher />
          </div>
        )}
      </div>

      <SearchModal
        open={searchOpen}
        filter={searchFilter}
        recentIds={recentIds}
        favoriteIds={favoriteIds}
        onFilterChange={setSearchFilter}
        onClose={() => setSearchOpen(false)}
        onSelectTool={handleSelectTool}
        onToggleFavorite={handleToggleFavorite}
      />

      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />

      <UpgradeProModal />
    </>
  );
}
