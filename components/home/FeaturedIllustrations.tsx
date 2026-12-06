import type { ToolDefinition } from "@/data/toolsRegistry";

export function FeaturedIllustration({
  kind,
}: {
  kind: ToolDefinition["illustration"];
}) {
  switch (kind) {
    case "photo-editor":
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 p-5">
          {/* Framed mountain + sun card */}
          <div className="relative aspect-square w-[168px] shrink-0 overflow-hidden rounded-[6px] border-2 border-[#111] bg-[var(--cat)] shadow-[var(--sh-sm)]">
            <div className="absolute top-4 right-5 h-7 w-7 rounded-full bg-[var(--yellow)]" />
            <svg
              viewBox="0 0 160 90"
              className="absolute inset-x-0 bottom-0 w-full"
              aria-hidden="true"
            >
              <polygon points="0,90 52,18 104,90" fill="#fff" stroke="#111" strokeWidth="3" />
              <polygon points="62,90 112,34 160,90" fill="#fff" stroke="#111" strokeWidth="3" />
            </svg>
          </div>
          {/* Three sliders */}
          <div className="hidden w-28 space-y-3 sm:block" aria-hidden="true">
            {[72, 38, 86].map((pct, idx) => (
              <div key={idx} className="relative h-2 rounded-full border border-[var(--edge)] bg-[var(--surface)]">
                <div
                  className="absolute top-1/2 h-3.5 w-2.5 -translate-y-1/2 rounded-[2px] border border-[var(--edge-strong)] bg-[var(--cat)]"
                  style={{ left: `${pct}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      );

    case "screenshot-studio":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="w-36 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--cat)] p-3 shadow-[var(--sh-sm)]">
            <div className="rounded-[6px] border border-[#111] bg-[var(--surface)] p-2">
              <div className="mb-2 flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#111]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#111]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#111]" />
              </div>
              <div className="h-1.5 w-14 rounded bg-[var(--ink-3)]" />
              <div className="mt-1.5 h-1.5 w-20 rounded bg-[var(--ink-2)]" />
              <div className="mt-1.5 h-1.5 w-10 rounded bg-[var(--ink-4)]" />
            </div>
          </div>
        </div>
      );

    case "image-compressor":
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 p-4">
          <div className="flex h-16 w-14 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface)] text-[11px] font-bold text-[var(--ink-2)] shadow-[var(--sh-sm)]">
            4.2MB
          </div>
          <span className="text-[13px] font-bold text-[var(--ink-2)]">→</span>
          <div className="flex h-11 w-11 items-center justify-center rounded-[var(--r-sm)] border border-[var(--edge-strong)] bg-[var(--surface)] text-[10px] font-extrabold text-[var(--ink)] shadow-[var(--sh-sm)]">
            980K
          </div>
        </div>
      );

    case "pdf-editor":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="w-44 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface)] p-3 shadow-[var(--sh-sm)]">
            <svg viewBox="0 0 140 44" className="w-full" aria-hidden="true">
              <path
                d="M8 32 C24 8, 36 38, 52 20 C68 4, 78 34, 96 18 C108 10, 120 26, 132 16"
                fill="none"
                stroke="#111"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="mt-1 border-t border-[var(--edge)] pt-1 text-[9px] font-bold tracking-wider text-[var(--ink-3)]">
              SIGN HERE ×
            </div>
          </div>
        </div>
      );

    case "pdf-studio":
      return (
        <div className="flex h-full w-full items-center justify-center gap-2 p-4">
          <div className="flex h-14 w-10 items-start rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] p-1.5 text-[9px] font-bold text-[var(--ink)] shadow-[var(--sh-sm)]">
            1
          </div>
          <div className="flex h-10 w-14 items-start justify-end rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] p-1.5 text-[9px] font-bold text-[var(--ink)] shadow-[var(--sh-sm)]">
            2
          </div>
          <div className="flex h-14 w-10 items-start rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] p-1.5 text-[9px] font-bold text-[var(--ink)] shadow-[var(--sh-sm)]">
            3
          </div>
          <span className="ml-1 text-[16px] font-bold text-[var(--ink)]">↻</span>
        </div>
      );

    case "compress-pdf":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-4">
          <span className="text-[12px] font-bold text-[var(--ink-2)] line-through">
            12.4 MB
          </span>
          <span className="text-[12px] text-[var(--ink-3)]">↓</span>
          <span className="rounded-[5px] border border-[var(--edge-strong)] bg-[var(--cat)] px-2.5 py-1 text-[12px] font-extrabold text-[#111]">
            3.2 MB
          </span>
        </div>
      );

    case "csv-studio":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="w-48 overflow-hidden rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface)] text-[10px] shadow-[var(--sh-sm)]">
            <div className="grid grid-cols-4 bg-[var(--cat)] px-2 py-1 font-bold text-[#111]">
              <span>id</span>
              <span>name</span>
              <span>city</span>
              <span>qty</span>
            </div>
            <div className="divide-y divide-[var(--line-soft)] px-2 text-[var(--ink-2)]">
              <div className="grid grid-cols-4 py-1"><span>1</span><span>Ada</span><span>Paris</span><span>12</span></div>
              <div className="grid grid-cols-4 py-1"><span>2</span><span>Lin</span><span>Oslo</span><span>8</span></div>
              <div className="grid grid-cols-4 py-1"><span>3</span><span>Mo</span><span>Rome</span><span>21</span></div>
            </div>
          </div>
        </div>
      );

    case "json-studio":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="w-48 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface)] p-2.5 font-mono text-[10px] leading-relaxed text-[var(--ink-2)] shadow-[var(--sh-sm)]">
            <div>{"{"}</div>
            <div className="pl-3">
              <span className="rounded bg-[var(--cat)] px-1 font-bold text-[#111]">
                &quot;tool&quot;
              </span>
              : &quot;json&quot;,
            </div>
            <div className="pl-3">&quot;local&quot;: true</div>
            <div>{"}"}</div>
          </div>
        </div>
      );

    case "regex-tester":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-4">
          <span className="rounded-[5px] bg-[#111] px-2.5 py-1 font-mono text-[11px] font-bold text-[#fff]">
            /\d&#123;4&#125;-\d&#123;2&#125;/g
          </span>
          <div className="font-mono text-[11px] text-[var(--ink-2)]">
            due{" "}
            <span className="rounded-[3px] border border-[#111] bg-[var(--cat)] px-1 font-bold text-[#111]">
              2025-03
            </span>{" "}
            or{" "}
            <span className="rounded-[3px] border border-[#111] bg-[var(--cat)] px-1 font-bold text-[#111]">
              2025-04
            </span>
          </div>
        </div>
      );

    case "markdown-editor":
      return (
        <div className="flex h-full w-full items-center justify-center gap-2.5 p-4">
          <div className="rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface)] p-2 font-mono text-[10px] text-[var(--ink-2)] shadow-[var(--sh-sm)]">
            <div># Title</div>
            <div>**bold** _it_</div>
          </div>
          <span className="text-[var(--ink-3)]">→</span>
          <div className="rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)] shadow-[var(--sh-sm)]">
            <div className="text-[12px] font-extrabold">Title</div>
            <div className="text-[10px]">
              <strong>bold</strong> <em>it</em>
            </div>
          </div>
        </div>
      );

    case "latex-editor":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="flex h-16 w-16 -rotate-6 items-center justify-center rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--cat)] font-serif text-[28px] font-bold text-[#111] shadow-[var(--sh-sm)]">
            Σ
          </div>
        </div>
      );

    case "text-cleaner":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="flex h-16 w-16 rotate-6 items-center justify-center rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111] shadow-[var(--sh-sm)]">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" />
              <path d="M22 21H7M5 11l9 9" />
            </svg>
          </div>
        </div>
      );

    case "color-picker":
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 p-4">
          <div className="h-14 w-14 rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--cat)] shadow-[var(--sh-sm)]" />
          <div className="font-mono text-[10px] leading-relaxed text-[var(--ink-2)]">
            <div className="font-bold text-[var(--ink)]">#FF8FC7</div>
            <div>rgb(255 143 199)</div>
            <div>oklch(79% .14 350)</div>
          </div>
        </div>
      );

    case "gradient-generator":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div
            className="h-16 w-36 rounded-[var(--r)] border border-[var(--edge-strong)] shadow-[var(--sh-sm)]"
            style={{
              background: "linear-gradient(125deg, var(--yellow), var(--pink), var(--blue))",
            }}
          />
        </div>
      );

    case "invoice-generator":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="w-36 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface)] p-2.5 shadow-[var(--sh-sm)]">
            <div className="flex justify-between text-[9px] font-bold text-[var(--ink-2)]">
              <span>INVOICE</span>
              <span>#001</span>
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-20 rounded bg-[var(--ink-2)]" />
              <div className="h-1.5 w-14 rounded bg-[var(--ink-4)]" />
            </div>
            <div className="mt-2.5 flex justify-end">
              <span className="rounded bg-[var(--cat)] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#111]">
                $3,480
              </span>
            </div>
          </div>
        </div>
      );

    case "receipt-generator":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="w-28 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface)] p-2.5 font-mono text-[9px] text-[var(--ink-2)] shadow-[var(--sh-sm)]">
            <div className="text-center font-bold text-[var(--ink)]">RECEIPT</div>
            <div className="mt-1.5 flex justify-between"><span>Coffee</span><span>4.50</span></div>
            <div className="flex justify-between"><span>Bagel</span><span>3.20</span></div>
            <div className="mt-1.5 flex justify-between border-t border-[var(--line-soft)] pt-1 font-bold text-[var(--ink)]">
              <span>PAID</span>
              <span className="rounded bg-[var(--cat)] px-1 text-[#111]">8.32</span>
            </div>
          </div>
        </div>
      );

    case "social-image-maker":
      return (
        <div className="flex h-full w-full items-end justify-center gap-2 p-4">
          <div className="flex h-12 w-12 items-end rounded-[4px] border border-[var(--edge-strong)] bg-[var(--cat)] p-1 text-[8px] font-bold text-[#111]">1:1</div>
          <div className="flex h-16 w-10 items-end rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] p-1 text-[8px] font-bold text-[var(--ink-2)]">9:16</div>
          <div className="flex h-9 w-16 items-end rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] p-1 text-[8px] font-bold text-[var(--ink-2)]">16:9</div>
        </div>
      );

    case "social-char-counter":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
          <div className="font-display text-[26px] font-extrabold tabular-nums text-[var(--ink)]">
            1,248
          </div>
          <div className="text-[11px] font-medium text-[var(--ink-3)]">
            words · 5 min read
          </div>
        </div>
      );

    case "caption-formatter":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="flex h-14 w-14 rotate-6 items-center justify-center rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111] shadow-[var(--sh-sm)]">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
              <path d="M8 9h8M8 13h5" />
            </svg>
          </div>
        </div>
      );

    case "audio-inspector":
      return (
        <div className="flex h-full w-full items-center justify-center gap-1 p-4" aria-hidden="true">
          {[14, 24, 18, 34, 48, 28, 42, 56, 36, 20, 30, 14].map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-[var(--ink-2)]"
              style={{ height: `${h}px`, opacity: i >= 4 && i <= 7 ? 1 : 0.45 }}
            />
          ))}
        </div>
      );

    case "audio-trimmer":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="flex h-14 w-14 -rotate-6 items-center justify-center rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--cat)] text-[#111] shadow-[var(--sh-sm)]">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
            </svg>
          </div>
        </div>
      );

    case "video-frame-extractor":
      return (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="flex items-center gap-1 rounded-[var(--r-sm)] border-2 border-[#111] bg-[#111] p-1.5 shadow-[var(--sh-sm)]">
            <div className="h-10 w-8 rounded-[2px] bg-[var(--surface)]" />
            <div className="h-10 w-8 rounded-[2px] bg-[var(--surface)]" />
            <div className="h-10 w-8 rounded-[2px] bg-[var(--cat)]" />
            <div className="h-10 w-8 rounded-[2px] bg-[var(--surface)]" />
          </div>
        </div>
      );

    default:
      return null;
  }
}
