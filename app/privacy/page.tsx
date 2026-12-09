import type { Metadata } from "next";
import { InfoPageShell } from "@/components/info/InfoPageShell";
import { allTools } from "@/data/toolsRegistry";

export const metadata: Metadata = {
  title: "Privacy Policy — Tatan Utility Studio",
  description:
    "How Tatan Utility Studio processes files strictly in your browser with zero uploads, zero tracking cookies, and transparent localStorage settings.",
};

const STORAGE_KEYS = [
  {
    key: "tatan:theme",
    purpose: "Stores your selected studio color palette or light/dark appearance.",
  },
  {
    key: "tatan:lang",
    purpose: "Remembers your preferred interface language selection.",
  },
  {
    key: "tatan:recent",
    purpose: "Keeps a local history list of recently opened tool slugs on this device.",
  },
  {
    key: "tatan:favorites",
    purpose: "Saves your pinned favorite tools in browser storage for quick access.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <InfoPageShell
      activePath="/privacy"
      eyebrow="Privacy Policy"
      title="Zero-upload privacy by architecture."
      subtitle={`All ${allTools.length} utilities in Tatan Utility Studio run directly inside your browser runtime. Files, text payloads, and exported outputs never leave your device.`}
    >
      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          1. Strictly Client-Side Processing
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          When you drop an image, PDF, spreadsheet, archive, or code snippet into Tatan,
          processing occurs in browser memory via native Web APIs (<code className="font-mono text-[13px]">FileReader</code>,
          HTML5 Canvas, Web Crypto API, <code className="font-mono text-[13px]">Blob</code>, and object URLs) and
          bundled client-side libraries. We do not operate backend ingestion servers for tool inputs,
          and zero bytes of your working files are transmitted over the network.
        </p>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          2. Zero Sign-Up, Zero Tracking Cookies
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Tatan requires no user accounts, email sign-up, or third-party advertising trackers.
          Generated results stay exclusively on your machine until you explicitly download or copy
          them.
        </p>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          3. On-Device Browser Storage (<code className="font-mono text-[16px]">localStorage</code> &amp; PWA Cache)
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Preferences remain local in your browser&apos;s <code className="font-mono text-[13px]">localStorage</code> and
          Progressive Web App cache (<code className="font-mono text-[13px]">public/sw.js</code>) so installed
          users can launch tools offline. You can clear all stored preferences anytime through your
          browser site-data settings.
        </p>
        <div className="mt-4 overflow-hidden rounded-[var(--r)] border border-[var(--edge)]">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead className="bg-[var(--paper)] text-[11.5px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
              <tr>
                <th className="px-4 py-2.5">Storage Key</th>
                <th className="px-4 py-2.5">Local Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line-soft)] bg-[var(--surface)]">
              {STORAGE_KEYS.map((item) => (
                <tr key={item.key}>
                  <td className="px-4 py-2.5 font-mono text-[12.5px] font-semibold text-[var(--ink)]">
                    {item.key}
                  </td>
                  <td className="px-4 py-2.5 text-[var(--ink-2)]">{item.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          4. External Links & Hosting
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Static page assets are served over HTTPS when visited online. Clicking external links to
          GitHub or the creator&apos;s 3D portfolio opens those external websites under their own
          privacy terms.
        </p>
      </section>
    </InfoPageShell>
  );
}
