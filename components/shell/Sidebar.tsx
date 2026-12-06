"use client";

import Link from "next/link";
import { CATEGORIES, type CategoryId } from "./catalog";
import {
  CategoryIcon,
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  HomeIcon,
  TatanLogo,
  PanelToggleIcon,
  SearchIcon,
  StarIcon,
} from "./icons";

export type ActiveNav = "home" | "recent" | "favorites" | CategoryId;

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  activeNav: ActiveNav;
  recentCount: number;
  favoritesCount: number;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onSelectHome: () => void;
  onOpenSearch: (filter?: "all" | "recent" | "favorites" | CategoryId) => void;
  onOpenSupport: () => void;
  onOpenShortcuts: () => void;
  onSelectCategory: (id: CategoryId) => void;
}

export function Sidebar({
  collapsed,
  mobileOpen,
  activeNav,
  recentCount,
  favoritesCount,
  onToggleCollapse,
  onCloseMobile,
  onSelectHome,
  onOpenSearch,
  onOpenSupport,
  onOpenShortcuts,
  onSelectCategory,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#11111166] md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary navigation"
        className={[
          "z-50 flex h-full shrink-0 flex-col border-r border-[var(--line-soft)] bg-[var(--paper-2)] transition-[width,transform] duration-[var(--dur)] ease-[var(--ease)]",
          collapsed ? "md:w-[68px]" : "md:w-[var(--sidebar-width)]",
          "max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:w-[var(--sidebar-width)] max-md:shadow-[var(--sh-xl)]",
          mobileOpen ? "max-md:translate-x-0" : "max-md:-translate-x-full",
        ].join(" ")}
      >
        {/* Brand header */}
        <div
          className={[
            "flex h-[var(--header-height)] shrink-0 items-center border-b border-[var(--line-soft)] px-3.5",
            collapsed ? "md:justify-center md:px-2" : "justify-between",
          ].join(" ")}
        >
          <Link
            href="/"
            onClick={() => {
              onSelectHome();
              onCloseMobile();
            }}
            className="flex items-center gap-2.5 rounded-[var(--r-sm)] focus-visible:outline-none"
            title="Tatan Home"
          >
            <TatanLogo className="h-[26px] w-[26px] shrink-0" />
            <span
              className={[
                "font-display text-[15px] font-extrabold tracking-[-0.02em] text-[var(--ink)]",
                collapsed ? "md:hidden" : "",
              ].join(" ")}
            >
              TATAN
            </span>
          </Link>

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar ([)" : "Collapse sidebar ([)"}
            className={[
              "hidden h-7 w-7 items-center justify-center rounded-[var(--r-sm)] text-[var(--ink-3)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--ink)] md:inline-flex",
              collapsed ? "md:hidden" : "",
            ].join(" ")}
          >
            <PanelToggleIcon collapsed={collapsed} className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--r-sm)] text-[var(--ink-3)] hover:bg-[var(--hover)] hover:text-[var(--ink)] md:hidden"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Collapsed expand trigger */}
        {collapsed && (
          <div className="hidden justify-center border-b border-[var(--line-soft)] py-2 md:flex">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar ([)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--r-sm)] text-[var(--ink-3)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--ink)]"
            >
              <PanelToggleIcon collapsed className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Search trigger & Primary nav */}
        <div className="shrink-0 space-y-1.5 px-2.5 pt-2.5 pb-2">
          <button
            type="button"
            onClick={() => {
              onOpenSearch("all");
              onCloseMobile();
            }}
            title="Search everything (Ctrl+K)"
            className={[
              "flex w-full cursor-pointer items-center rounded-[var(--r)] border border-[var(--edge)] bg-[var(--field)] text-left transition-colors hover:border-[var(--edge-strong)]",
              collapsed ? "md:justify-center md:px-0 md:py-2" : "justify-between gap-2 px-2.5 py-2",
            ].join(" ")}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <SearchIcon className="h-4 w-4 shrink-0 text-[var(--ink-3)]" />
              <span
                className={[
                  "text-[12.5px] font-medium leading-[1.2] text-[var(--ink-2)]",
                  collapsed ? "md:hidden" : "",
                ].join(" ")}
              >
                Search everything
              </span>
            </span>
            <span
              className={[
                "flex shrink-0 items-center gap-1",
                collapsed ? "md:hidden" : "",
              ].join(" ")}
            >
              <kbd className="rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 font-sans text-[11px] font-medium leading-none text-[var(--ink-3)]">
                Ctrl
              </kbd>
              <kbd className="rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 font-sans text-[11px] font-medium leading-none text-[var(--ink-3)]">
                K
              </kbd>
            </span>
          </button>

          <nav aria-label="Views" className="space-y-0.5 pt-1">
            <Link
              href="/"
              onClick={() => {
                onSelectHome();
                onCloseMobile();
              }}
              title="Home"
              className={[
                "flex w-full items-center rounded-[var(--r)] py-2 text-[13px] font-semibold transition-colors",
                collapsed ? "md:justify-center md:px-0" : "gap-2.5 px-3",
                activeNav === "home"
                  ? "pill-active"
                  : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]",
              ].join(" ")}
            >
              <HomeIcon className="h-4 w-4 shrink-0" />
              <span className={collapsed ? "md:hidden" : ""}>Home</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                onOpenSearch("recent");
                onCloseMobile();
              }}
              title="Recent tools"
              className={[
                "flex w-full cursor-pointer items-center rounded-[var(--r)] py-2 text-[13px] font-semibold transition-colors",
                collapsed ? "md:justify-center md:px-0" : "justify-between px-3",
                activeNav === "recent"
                  ? "pill-active"
                  : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]",
              ].join(" ")}
            >
              <span className="flex items-center gap-2.5">
                <ClockIcon className="h-4 w-4 shrink-0" />
                <span className={collapsed ? "md:hidden" : ""}>Recent</span>
              </span>
              {recentCount > 0 && (
                <span
                  className={[
                    "rounded-full bg-[var(--surface-2)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--ink-3)]",
                    collapsed ? "md:hidden" : "",
                  ].join(" ")}
                >
                  {recentCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenSearch("favorites");
                onCloseMobile();
              }}
              title="Favorite tools"
              className={[
                "flex w-full cursor-pointer items-center rounded-[var(--r)] py-2 text-[13px] font-semibold transition-colors",
                collapsed ? "md:justify-center md:px-0" : "justify-between px-3",
                activeNav === "favorites"
                  ? "pill-active"
                  : "text-[var(--ink-2)] hover:bg-[var(--hover)] hover:text-[var(--ink)]",
              ].join(" ")}
            >
              <span className="flex items-center gap-2.5">
                <StarIcon className="h-4 w-4 shrink-0" />
                <span className={collapsed ? "md:hidden" : ""}>Favorites</span>
              </span>
              {favoritesCount > 0 && (
                <span
                  className={[
                    "rounded-full bg-[var(--surface-2)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--ink-3)]",
                    collapsed ? "md:hidden" : "",
                  ].join(" ")}
                >
                  {favoritesCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Scrollable Tools Category List */}
        <div className="flex min-h-0 flex-1 flex-col pt-2">
          <div
            className={[
              "px-4 pb-1.5 text-[11px] font-semibold text-[var(--ink-3)]",
              collapsed ? "md:hidden" : "",
            ].join(" ")}
          >
            Tools
          </div>

          <div className="min-h-0 flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeNav === cat.id;
              return (
                <Link
                  key={cat.id}
                  href={`/category/${cat.id}`}
                  data-cat={cat.dataCat}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    onCloseMobile();
                  }}
                  title={`${cat.label} (${cat.count})`}
                  className={[
                    "group flex w-full items-center rounded-[var(--r)] py-1.5 text-left transition-colors",
                    collapsed ? "md:justify-center md:px-0" : "justify-between px-2",
                    isActive
                      ? "bg-[var(--surface)] text-[var(--ink)] shadow-[var(--sh-sm)]"
                      : "text-[var(--ink)] hover:bg-[var(--hover)]",
                  ].join(" ")}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={[
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isActive
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                          : "border-[var(--edge-strong)] bg-transparent text-[var(--ink-2)] group-hover:border-[var(--ink-2)] group-hover:bg-[var(--surface)] group-hover:text-[var(--ink)]",
                      ].join(" ")}
                    >
                      <CategoryIcon id={cat.id} className="h-3.5 w-3.5" />
                    </span>
                    <span
                      className={[
                        "truncate text-[13px] font-medium text-[var(--ink)]",
                        collapsed ? "md:hidden" : "",
                      ].join(" ")}
                    >
                      {cat.label}
                    </span>
                  </span>

                  <span
                    className={[
                      "flex shrink-0 items-center gap-1.5",
                      collapsed ? "md:hidden" : "",
                    ].join(" ")}
                  >
                    <span className="rounded-full border border-[var(--line-mid)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold leading-none tabular-nums text-[var(--ink-3)] transition-colors group-hover:border-[var(--edge-strong)] group-hover:text-[var(--ink-2)]">
                      {cat.count}
                    </span>
                    <ChevronRightIcon className="h-3.5 w-3.5 text-[var(--ink-4)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink-2)]" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Footer CTA + Offline badge + Links */}
        <div className="shrink-0 space-y-2 border-t border-[var(--line-soft)] p-2.5">
          <Link
            href="/tools"
            onClick={onCloseMobile}
            title="All Tools Directory"
            className={[
              "tactile-primary flex w-full items-center rounded-[var(--r)] py-2 text-[13px]",
              collapsed ? "md:justify-center md:px-0" : "justify-between px-3",
            ].join(" ")}
          >
            <span className="flex items-center gap-2">
              <SearchIcon className="h-3.5 w-3.5 shrink-0" />
              <span className={collapsed ? "md:hidden" : ""}>All Tools Directory</span>
            </span>
            <ChevronRightIcon className={["h-3.5 w-3.5 shrink-0 opacity-80", collapsed ? "md:hidden" : ""].join(" ")} />
          </Link>

          <div
            className={[
              "flex items-center gap-2 rounded-[var(--r-sm)] border border-[var(--line-soft)] bg-[var(--surface)] px-2.5 py-1.5 text-[11.5px] font-semibold text-[var(--ink-2)]",
              collapsed ? "md:hidden" : "",
            ].join(" ")}
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--mint)]" aria-hidden="true" />
            <span>100% Offline Ready</span>
          </div>

          <div
            className={[
              "flex items-center gap-3 px-1 pt-0.5 text-[12px] font-medium text-[var(--ink-3)]",
              collapsed ? "md:hidden" : "",
            ].join(" ")}
          >
            <button
              type="button"
              onClick={() => {
                onOpenSupport();
                onCloseMobile();
              }}
              className="cursor-pointer transition-colors hover:text-[var(--ink)]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenSearch("all");
                onCloseMobile();
              }}
              className="cursor-pointer transition-colors hover:text-[var(--ink)]"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenShortcuts();
                onCloseMobile();
              }}
              className="cursor-pointer transition-colors hover:text-[var(--ink)]"
            >
              Settings
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenSupport();
                onCloseMobile();
              }}
              className="ml-auto cursor-pointer transition-colors hover:text-[var(--ink)]"
            >
              About
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
