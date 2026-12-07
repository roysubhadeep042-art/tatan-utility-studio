"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ViewModeSwitcher } from "@/components/spatial/ViewModeSwitcher";
import { getCategoryBySlug, normalizeSlug } from "@/data/toolsRegistry";
import {
  notifyStorageSync,
  useLocalString,
  useLocalStringArray,
} from "@/lib/useLocalStorage";
import { STORAGE_KEYS, type CategoryId, type ToolItem } from "./catalog";
import { Header } from "./Header";
import { SearchModal, ShortcutsModal, SupportModal, type SearchFilter } from "./Modals";
import { Sidebar, type ActiveNav } from "./Sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [storedTheme, setStoredTheme] = useLocalString(STORAGE_KEYS.theme, "light");
  const theme: "light" | "dark" = storedTheme === "dark" ? "dark" : "light";

  const [storedCollapsed, setStoredCollapsed] = useLocalString(
    STORAGE_KEYS.sidebarCollapsed,
    "0",
  );
  const collapsed = storedCollapsed === "1";

  const [lang, setLang] = useLocalString(STORAGE_KEYS.lang, "EN");
  const [recentIds, setRecentIds] = useLocalStringArray(STORAGE_KEYS.recent);
  const [favoriteIds, setFavoriteIds] = useLocalStringArray(STORAGE_KEYS.favorites);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [navOverride, setNavOverride] = useState<ActiveNav | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchFilter, setSearchFilter] = useState<SearchFilter>("all");
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  const derivedNav: ActiveNav = (() => {
    if (pathname === "/") return navOverride ?? "home";
    if (pathname.startsWith("/category/")) {
      const catSlug = pathname.replace("/category/", "").split("/")[0] ?? "";
      const matched = getCategoryBySlug(catSlug);
      if (matched) return matched.id;
    }
    return navOverride ?? "home";
  })();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setStoredTheme(next);
  }, [theme, setStoredTheme]);

  const toggleCollapsed = useCallback(() => {
    setStoredCollapsed(collapsed ? "0" : "1");
  }, [collapsed, setStoredCollapsed]);

  const handleChangeLang = useCallback(
    (code: string) => {
      setLang(code);
    },
    [setLang],
  );

  const openSearch = useCallback((filter: SearchFilter = "all") => {
    if (filter === "recent") setNavOverride("recent");
    else if (filter === "favorites") setNavOverride("favorites");
    setSearchFilter(filter);
    setShortcutsOpen(false);
    setSupportOpen(false);
    setSearchOpen(true);
  }, []);

  const handleSelectCategory = useCallback((id: CategoryId) => {
    setNavOverride(id);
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

  // Global keyboard shortcuts: Ctrl/Cmd+K, ?, [, D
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
      } else if (e.key === "[") {
        e.preventDefault();
        toggleCollapsed();
      } else if (e.key.toLowerCase() === "d" && !searchOpen && !shortcutsOpen && !supportOpen) {
        e.preventDefault();
        toggleTheme();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, shortcutsOpen, supportOpen, toggleCollapsed, toggleTheme]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[300] focus:rounded-md focus:border-2 focus:border-[var(--edge)] focus:bg-[var(--yellow)] focus:px-3 focus:py-1.5 focus:font-bold focus:text-[#111]"
      >
        Skip to content
      </a>

      <div className="relative flex h-dvh overflow-hidden bg-[var(--paper)] text-[var(--ink)]">
        <Sidebar
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          activeNav={derivedNav}
          recentCount={recentIds.length}
          favoritesCount={favoriteIds.length}
          onToggleCollapse={toggleCollapsed}
          onCloseMobile={() => setMobileOpen(false)}
          onSelectHome={() => setNavOverride("home")}
          onOpenSearch={openSearch}
          onOpenSupport={() => {
            setSearchOpen(false);
            setShortcutsOpen(false);
            setSupportOpen(true);
          }}
          onOpenShortcuts={() => {
            setSearchOpen(false);
            setSupportOpen(false);
            setShortcutsOpen(true);
          }}
          onSelectCategory={handleSelectCategory}
        />

        <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
          <Header
            theme={theme}
            lang={lang}
            activeNav={derivedNav}
            onToggleTheme={toggleTheme}
            onChangeLang={handleChangeLang}
            onOpenMobileSidebar={() => setMobileOpen(true)}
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

          <main id="main" className="min-h-0 flex-1 overflow-y-auto">
            {children}
          </main>

          {pathname === "/" && (
            <div className="pointer-events-none absolute inset-x-0 bottom-5 z-40 flex justify-center px-4">
              <ViewModeSwitcher />
            </div>
          )}
        </div>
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
    </>
  );
}
