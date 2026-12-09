import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageShell } from "@/components/info/InfoPageShell";
import { CATEGORIES, allTools } from "@/data/toolsRegistry";

export const metadata: Metadata = {
  title: "Terms of Use — Tatan Utility Studio",
  description:
    "Terms of use, MIT licensing notice, client-side data responsibility, and warranty disclaimers for Tatan Utility Studio.",
};

export default function TermsPage() {
  return (
    <InfoPageShell
      activePath="/terms"
      eyebrow="Terms of Use"
      title="Open terms for a client-side workspace."
      subtitle={`Guidelines governing the use of Tatan Utility Studio's ${allTools.length} browser-local utilities across ${CATEGORIES.length} categories.`}
    >
      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          1. Open-Source License (MIT)
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Tatan Utility Studio is crafted by{" "}
          <strong className="text-[var(--ink)]">Subhadeep Roy (Tatan)</strong> and made available
          under the MIT License. You may inspect, use, modify, and distribute the codebase subject
          to preserving the original copyright and permission notices listed on the{" "}
          <Link href="/licenses" className="font-semibold text-[var(--accent)] hover:underline">
            Licenses page
          </Link>
          .
        </p>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          2. Local Execution & User Responsibility
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Every conversion, compression, cryptographic digest, PDF transformation, and data parser
          executes locally on your hardware. You retain full ownership and responsibility for the
          files you process, and you should verify exported artifacts and retain backups of
          irreplaceable source files prior to publishing or distributing them.
        </p>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          3. No Warranty & Limitation of Liability
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Consistent with the MIT License, the software is provided &ldquo;AS IS&rdquo;, without
          warranty of any kind, express or implied, including merchantability, fitness for a
          particular purpose, or non-infringement. In no event shall the authors or copyright
          holders be liable for any claim, damages, or data loss arising from use of the software.
        </p>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          4. Offline Service Worker & Updates
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Tatan caches visited application routes locally for offline resilience. Features, tool
          collections, and interface themes may evolve across releases as tools are added or
          improved.
        </p>
      </section>
    </InfoPageShell>
  );
}
