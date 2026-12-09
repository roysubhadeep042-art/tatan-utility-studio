import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageShell } from "@/components/info/InfoPageShell";

export const metadata: Metadata = {
  title: "Contact — Tatan Utility Studio",
  description:
    "Reach Subhadeep Roy (Tatan) via GitHub issues, source repositories, or portfolio links for bug reports and tool requests.",
};

const CHANNELS = [
  {
    title: "GitHub Repository & Issue Tracker",
    description:
      "Report a tool bug, request a new client-side utility, or contribute improvements directly in the repository.",
    href: "https://github.com/roysubhadeep042-art/tatan-utility-studio",
    cta: "Open Repository →",
  },
  {
    title: "Creator 3D Portfolio",
    description:
      "Explore Subhadeep Roy (Tatan)'s interactive 3D showcase, engineering projects, and direct contact links.",
    href: "https://subhadeep-in-three-dimensions.vercel.app/",
    cta: "Visit 3D Portfolio →",
  },
  {
    title: "GitHub Developer Profile",
    description:
      "Follow ongoing open-source work, spatial UI experiments, and full-stack releases by roysubhadeep042-art.",
    href: "https://github.com/roysubhadeep042-art",
    cta: "View GitHub Profile →",
  },
  {
    title: "Companion Projects",
    description:
      "Visit AshuAITosh and Bharat Knowledge Hub — sibling projects from the same developer ecosystem.",
    href: "https://ashuaitosh.vercel.app/",
    cta: "Open AshuAITosh →",
  },
] as const;

export default function ContactPage() {
  return (
    <InfoPageShell
      activePath="/contact"
      eyebrow="Contact & Support"
      title="Get in touch with the creator."
      subtitle="To preserve our zero-server architecture, Tatan has no hosted contact form backend — connect directly through GitHub or the developer portfolio below."
    >
      <section className="grid gap-4 sm:grid-cols-2">
        {CHANNELS.map((channel) => (
          <a
            key={channel.title}
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)] transition-colors hover:border-[var(--accent)]"
          >
            <div>
              <h2 className="font-display text-[17px] font-bold text-[var(--ink)] group-hover:text-[var(--accent)]">
                {channel.title}
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-2)]">
                {channel.description}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center text-[13px] font-semibold text-[var(--accent)]">
              {channel.cta}
            </span>
          </a>
        ))}
      </section>

      <section className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h2 className="font-display text-[18px] font-bold text-[var(--ink)]">
          Reporting a Bug Effectively
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] text-[var(--ink-2)]">
          <li>
            Include the exact tool route (for example{" "}
            <code className="font-mono text-[13px]">/tools/photo-editor</code>) and active view mode.
          </li>
          <li>Mention your browser name/version and whether the app was running offline as a PWA.</li>
          <li>Describe the expected output vs. actual behavior with a minimal non-sensitive sample payload.</li>
          <li>Check our <Link href="/privacy" className="font-semibold text-[var(--accent)] hover:underline">Privacy Policy</Link> before sharing anything — never attach private files to public GitHub issues.</li>
        </ul>
      </section>
    </InfoPageShell>
  );
}
