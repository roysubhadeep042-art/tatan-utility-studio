"use client";

import Link from "next/link";
import { DIRECTORY_CATEGORIES } from "@/data/toolsRegistry";

const INFO_LINKS = [
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
  { href: "/licenses", label: "Licenses" },
] as const;

export function HomeFooter() {
  return (
    <footer className="border-t border-[var(--line-soft)] pt-8 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-[20px] font-extrabold tracking-tight text-[var(--ink)]">
            Tatan.
          </span>
          <span className="text-[13px] text-[var(--ink-3)]">
            Zero-upload local utility studio.
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] bg-[var(--surface)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--ink-2)]">
            <span className="h-2 w-2 rounded-full bg-[var(--mint)]" aria-hidden="true" />
            100% Offline Ready
          </span>
        </div>

        <nav
          aria-label="Footer categories"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] font-medium text-[var(--ink-2)]"
        >
          {DIRECTORY_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="transition-colors hover:text-[var(--ink)]"
            >
              {cat.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line-soft)] pt-5 text-[12.5px] text-[var(--ink-3)]">
        <p>
          Crafted by{" "}
          <span className="font-semibold text-[var(--ink)]">
            Subhadeep Roy (Tatan) · শুভদীপ রায়
          </span>
        </p>

        <nav
          aria-label="Studio information and legal"
          className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-medium text-[var(--ink-2)]"
        >
          {INFO_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[var(--accent)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://subhadeep-in-three-dimensions.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            3D Portfolio →
          </a>
        </nav>
      </div>
    </footer>
  );
}
