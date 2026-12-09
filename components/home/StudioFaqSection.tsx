"use client";

import { useState } from "react";
import { allTools, CATEGORIES } from "@/data/toolsRegistry";
import { getStudioTheme } from "@/lib/studioThemes";
import { useViewModeStore } from "@/store/useViewModeStore";
import { ChevronDownIcon } from "@/components/shell/icons";

interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

const STUDIO_FAQS: FaqEntry[] = [
  {
    id: "zero-upload",
    question: `How do Tatan's ${allTools.length} utilities run with zero server uploads?`,
    answer:
      "Every workspace in Tatan Utility Studio processes files and text strictly inside browser memory using FileReader, Canvas 2D, Web Crypto, pdf-lib, JSZip, and PapaParse. Your inputs never cross a network boundary—0 bytes are uploaded.",
  },
  {
    id: "offline-pwa",
    question: "Can I install Tatan and run tools completely offline?",
    answer:
      "Yes. Tatan ships with a built-in Progressive Web App manifest and service worker that pre-caches the studio shell, static bundles, and visited tool or category routes so you can work seamlessly without an internet connection.",
  },
  {
    id: "universal-router",
    question: "What does the Quick-Launch Command & Drop Bar detect automatically?",
    answer:
      "Drop images, PDFs, CSV sheets, JSON files, ZIP archives, or audio/video files onto the left pane—or paste JWTs, JSON payloads, Base64 strings, URLs, SQL, HEX/OKLCH colors, or Markdown into the right pane—to jump straight into the matching Tatan workspace.",
  },
  {
    id: "spatial-modes",
    question: `How are the ${CATEGORIES.length} studio categories and 5 spatial dock modes organized?`,
    answer:
      "STUDIO is the default 2D Bento dashboard for maximum speed. The bottom floating dock also lets you switch into TUNNEL (Z-axis 3D depth stations), ORBIT (interactive 3D category carousel), PIPELINE (exploded 3-tier sandbox stack), and BLUEPRINT (wireframe + live telemetry), all styled by your active 10-color studio theme.",
  },
];

export function StudioFaqSection() {
  const [openId, setOpenId] = useState<string>(STUDIO_FAQS[0].id);
  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const activeTheme = getStudioTheme(studioTheme);

  return (
    <section
      aria-labelledby="studio-faq-heading"
      className="rounded-3xl border border-white/90 bg-white/75 p-6 shadow-lg backdrop-blur-xl sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span
            className="font-mono text-[11px] font-bold uppercase tracking-widest"
            style={{ color: activeTheme.primary }}
          >
            Tatan Architecture · FAQ
          </span>
          <h2
            id="studio-faq-heading"
            className="font-display mt-1 text-[22px] font-extrabold tracking-tight text-slate-900 sm:text-[26px]"
          >
            Built for zero-latency local work
          </h2>
        </div>

        <span
          className="rounded-full border px-3 py-1 font-mono text-[11px] font-bold"
          style={{
            backgroundColor: activeTheme.tint,
            borderColor: activeTheme.soft,
            color: activeTheme.primary,
          }}
        >
          {allTools.length} Utilities · {CATEGORIES.length} Categories
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {STUDIO_FAQS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200/80 bg-white/85 transition-all"
              style={
                isOpen
                  ? { borderColor: activeTheme.primary }
                  : undefined
              }
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? "" : item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left"
              >
                <span className="text-[13.5px] font-bold text-slate-900">
                  {item.question}
                </span>
                <ChevronDownIcon
                  className={[
                    "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200",
                    isOpen ? "rotate-180 text-[var(--studio-accent)]" : "",
                  ].join(" ")}
                />
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 px-4 pt-2.5 pb-4 text-[13px] leading-relaxed text-slate-600">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
