"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { getCategoryBySlug, normalizeSlug } from "@/data/toolsRegistry";
import { STORAGE_KEYS, type CategoryId, type ToolItem } from "./catalog";
import { Header } from "./Header";
import { SearchModal, ShortcutsModal, SupportModal, type SearchFilter } from "./Modals";
import { Sidebar, type ActiveNav } from "./Sidebar";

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

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<ActiveNav>("home");
  const [lang, setLang] = useState("EN");
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchFilter, setSearchFilter] = useState<SearchFilter>("all");
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  // Hydrate persisted state from localStorage after mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
      } else {
        document.documentElement.dataset.theme = "light";
      }

      if (localStorage.getItem(STORAGE_KEYS.sidebarCollapsed) === "1") {
        setCollapsed(true);
      }

      const savedLang = localStorage.getItem(STORAGE_KEYS.lang);
      if (savedLang) setLang(savedLang);
    } catch {
      // Ignore storage access errors
    }

    setRecentIds(readStringArray(STORAGE_KEYS.recent));
    setFavoriteIds(readStringArray(STORAGE_KEYS.favorites));
  }, []);

  useEffect(() => {
    if (pathname === "/") {
      setActiveNav("home");
    } else if (pathname.startsWith("/category/")) {
      const catSlug = pathname.replace("/category/", "").split("/")[0] ?? "";
      const matched = getCategoryBySlug(catSlug);
      if (matched) setActiveNav(matched.id);
    }
  }, [pathname]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEYS.sidebarCollapsed, next ? "1" : "0");
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const handleChangeLang = useCallback((code: string) => {
    setLang(code);
    try {
      localStorage.setItem(STORAGE_KEYS.lang, code);
    } catch {
      // Ignore
    }
  }, []);

  const openSearch = useCallback((filter: SearchFilter = "all") => {
    if (filter === "recent") setActiveNav("recent");
    else if (filter === "favorites") setActiveNav("favorites");
    setSearchFilter(filter);
    setShortcutsOpen(false);
    setSupportOpen(false);
    setSearchOpen(true);
  }, []);

  const handleSelectCategory = useCallback((id: CategoryId) => {
    setActiveNav(id);
  }, []);

  const handleSelectTool = useCallback(
    (tool: ToolItem) => {
      const slug = normalizeSlug(tool.id);
      setRecentIds((prev) => {
        const next = [slug, ...prev.filter((id) => id !== slug)].slice(0, 20);
        try {
          localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(next));
          window.dispatchEvent(new Event("tatan:storage-sync"));
        } catch {
          // Ignore
        }
        return next;
      });
      router.push(`/tools/${slug}`);
    },
    [router],
  );

  const handleToggleFavorite = useCallback((toolId: string) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(toolId)
        ? prev.filter((id) => id !== toolId)
        : [toolId, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(next));
        window.dispatchEvent(new Event("tatan:storage-sync"));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const handleClearSaved = useCallback(() => {
    setRecentIds([]);
    setFavoriteIds([]);
    try {
      localStorage.removeItem(STORAGE_KEYS.recent);
      localStorage.removeItem(STORAGE_KEYS.favorites);
      window.dispatchEvent(new Event("tatan:storage-sync"));
    } catch {
      // Ignore
    }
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
    function onStorageSync() {
      setRecentIds(readStringArray(STORAGE_KEYS.recent));
      setFavoriteIds(readStringArray(STORAGE_KEYS.favorites));
    }

    window.addEventListener("tatan:open-search", onOpenSearch);
    window.addEventListener("tatan:open-support", onOpenSupport);
    window.addEventListener("tatan:open-shortcuts", onOpenShortcuts);
    window.addEventListener("tatan:storage-sync", onStorageSync);
    return () => {
      window.removeEventListener("tatan:open-search", onOpenSearch);
      window.removeEventListener("tatan:open-support", onOpenSupport);
      window.removeEventListener("tatan:open-shortcuts", onOpenShortcuts);
      window.removeEventListener("tatan:storage-sync", onStorageSync);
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
          activeNav={activeNav}
          recentCount={recentIds.length}
          favoritesCount={favoriteIds.length}
          onToggleCollapse={toggleCollapsed}
          onCloseMobile={() => setMobileOpen(false)}
          onSelectHome={() => setActiveNav("home")}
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

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Header
            theme={theme}
            lang={lang}
            activeNav={activeNav}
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
