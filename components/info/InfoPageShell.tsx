import type { ReactNode } from "react";
import Link from "next/link";
import { HomeFooter } from "@/components/home/HomeFooter";

export const INFO_NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
  { href: "/licenses", label: "Licenses" },
] as const;

interface InfoPageShellProps {
  activePath: (typeof INFO_NAV_LINKS)[number]["href"];
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

/** Shared glassmorphic layout wrapper for Tatan Utility Studio information and legal pages. */
export function InfoPageShell({
  activePath,
  eyebrow,
  title,
  subtitle,
  children,
}: InfoPageShellProps) {
  return (
    <div className="mx-auto max-w-[960px] space-y-8 px-4 py-8 sm:px-6 lg:px-8 anim-rise">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[12.5px] font-medium text-[var(--ink-3)]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] bg-[var(--surface)] px-3 py-1 font-semibold text-[var(--ink-2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span aria-hidden="true">←</span>
            Back to Studio
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[var(--ink)]">{eyebrow}</span>
        </div>

        <nav aria-label="Information pages" className="flex flex-wrap items-center gap-1.5">
          {INFO_NAV_LINKS.map((item) => {
            const isActive = item.href === activePath;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors",
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                    : "border-[var(--edge)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <header className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)] sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--edge)] bg-[var(--paper)] px-3 py-1 text-[11.5px] font-semibold text-[var(--ink-2)]">
          <span className="h-2 w-2 rounded-full bg-[var(--mint)]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h1 className="mt-3 font-display text-[28px] font-extrabold tracking-tight text-[var(--ink)] sm:text-[38px]">
          {title}
        </h1>
        <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-[var(--ink-2)]">
          {subtitle}
        </p>
      </header>

      <div className="space-y-6">{children}</div>

      <HomeFooter />
    </div>
  );
}
