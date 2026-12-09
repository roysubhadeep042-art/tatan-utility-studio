"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { CategoryIcon, ChevronRightIcon } from "@/components/shell/icons";
import {
  detectDroppedFiles,
  detectPastedText,
  normalizeSlug,
  type DetectionResult,
} from "@/data/toolsRegistry";
import {
  FREE_MAX_FILES_PER_BATCH,
  FREE_MAX_FILE_SIZE_MB,
  checkFreeTierFileLimits,
} from "@/lib/proLimits";
import { useProStore } from "@/store/useProStore";
import { recordToolAccess } from "./shellActions";

const emptySubscribe = () => () => {};

export function UniversalDropzone() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const [isOver, setIsOver] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [fileDetection, setFileDetection] = useState<DetectionResult | null>(null);

  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isPro = useProStore((s) => s.isPro);
  const openUpgradeModal = useProStore((s) => s.openUpgradeModal);
  const effectiveIsPro = isHydrated && isPro;

  const textDetection =
    !fileDetection && inputValue.trim().length > 0
      ? detectPastedText(inputValue)
      : null;
  const activeDetection = fileDetection ?? textDetection;

  useEffect(() => {
    function handleWindowPaste(e: ClipboardEvent) {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;
      if (isEditable) return;

      const files = Array.from(e.clipboardData?.files ?? []);
      if (files.length > 0) {
        const violation = checkFreeTierFileLimits(files, useProStore.getState().isPro);
        if (violation) {
          useProStore.getState().openUpgradeModal(violation);
          return;
        }
        setFileDetection(detectDroppedFiles(files));
        return;
      }

      const text = e.clipboardData?.getData("text/plain");
      if (text && text.trim().length > 0) {
        setFileDetection(null);
        setInputValue(text);
      }
    }

    window.addEventListener("paste", handleWindowPaste);
    return () => window.removeEventListener("paste", handleWindowPaste);
  }, []);

  function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    const violation = checkFreeTierFileLimits(files, isPro);
    if (violation) {
      if (inputRef.current) inputRef.current.value = "";
      openUpgradeModal(violation);
      return;
    }

    const detection = detectDroppedFiles(files);
    setFileDetection(detection);
    if (detection.recommendedTools[0]) {
      const first = detection.recommendedTools[0];
      recordToolAccess(first, { text: `[Uploaded file: ${files[0].name}]` });
      router.push(`/tools/${normalizeSlug(first.id)}`);
    }
  }

  function handleReset() {
    setFileDetection(null);
    setInputValue("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <section
      aria-label="Quick-Launch Command and Drop Bar"
      className="anim-rise overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-3 shadow-xl backdrop-blur-xl sm:p-4"
      style={{ animationDelay: "60ms" }}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-12">
        {/* Left Pane: Animated dashed drag-and-drop file target */}
        <div
          data-over={isOver ? "" : undefined}
          onDragEnter={(e) => {
            e.preventDefault();
            setIsOver(true);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (!isOver) setIsOver(true);
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsOver(false);
            }
          }}
          onDrop={(e) => {
            e.preventDefault();
            setIsOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={[
            "group relative flex cursor-pointer items-center justify-between gap-3 rounded-[var(--r)] px-4 py-3.5 transition-colors lg:col-span-5",
            isOver
              ? "bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))]"
              : "bg-[var(--surface-2)] hover:bg-[color-mix(in_srgb,var(--accent)_6%,var(--surface-2))]",
          ].join(" ")}
        >
          {/* Animated dashed SVG border */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <rect
              x="1"
              y="1"
              width="calc(100% - 2px)"
              height="calc(100% - 2px)"
              rx="11"
              fill="none"
              stroke={isOver ? "var(--accent)" : "var(--edge-strong)"}
              strokeWidth="1.5"
              strokeDasharray="6 5"
              className="dash-animate transition-colors"
            />
          </svg>

          <div className="relative z-10 flex min-w-0 items-center gap-3">
            <span
              className={[
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--r-sm)] border transition-colors",
                isOver
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "border-[var(--edge)] bg-[var(--surface)] text-[var(--accent)] shadow-[var(--sh-sm)]",
              ].join(" ")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M12 16V4" />
                <path d="m7 9 5-5 5 5" />
                <path d="M20 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" />
              </svg>
            </span>

            <div className="min-w-0">
              <div className="text-[13.5px] font-bold text-slate-900">
                {isOver ? "Release to inspect locally" : "Drop any file into local memory"}
              </div>
              <div className="truncate text-[11.5px] text-slate-500">
                {effectiveIsPro
                  ? "Images, PDF, CSV, JSON, ZIP · Pro Unlimited Batch & Size"
                  : `Images, PDF, CSV, JSON, ZIP · Free: up to ${FREE_MAX_FILES_PER_BATCH} files, ${FREE_MAX_FILE_SIZE_MB} MB max`}
              </div>
            </div>
          </div>

          <span className="relative z-10 hidden shrink-0 rounded-[var(--r-sm)] border border-[var(--edge)] bg-[var(--surface)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--ink-2)] shadow-[var(--sh-sm)] sm:inline-flex">
            Browse
          </span>
        </div>

        {/* Right Pane: Instant paste / URL / text command input */}
        <div className="flex flex-col justify-between gap-2 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--field)] p-3 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="quick-launch-input"
              className="text-[11.5px] font-semibold text-[var(--ink-3)]"
            >
              Command &amp; Payload Router · Auto-detects JSON, Base64, JWT, CSV, URLs &amp; images
            </label>
            <div className="flex items-center gap-2">
              {activeDetection ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const first = activeDetection.recommendedTools[0];
                      if (first) {
                        recordToolAccess(first, { text: inputValue });
                        router.push(`/tools/${normalizeSlug(first.id)}`);
                      }
                    }}
                    className="cursor-pointer rounded-[var(--r-sm)] bg-[var(--accent)] px-2.5 py-1 text-[11.5px] font-bold text-[var(--accent-fg)] hover:opacity-90"
                  >
                    Open {activeDetection.recommendedTools[0]?.name ?? "Tool"} →
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer text-[11.5px] font-semibold text-[var(--ink-3)] hover:text-[var(--ink)]"
                  >
                    Clear
                  </button>
                </div>
              ) : (
                <span className="hidden text-[11px] text-[var(--ink-4)] sm:inline">
                  or press Ctrl+V
                </span>
              )}
            </div>
          </div>

          <div className="flex items-start gap-2">
            <textarea
              id="quick-launch-input"
              ref={textRef}
              rows={1}
              value={inputValue}
              onChange={(e) => {
                setFileDetection(null);
                setInputValue(e.target.value);
              }}
              onPaste={(e) => {
                const files = Array.from(e.clipboardData?.files ?? []);
                if (files.length > 0) {
                  e.preventDefault();
                  const violation = checkFreeTierFileLimits(files, isPro);
                  if (violation) {
                    openUpgradeModal(violation);
                    return;
                  }
                  setFileDetection(detectDroppedFiles(files));
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && activeDetection?.recommendedTools[0]) {
                  e.preventDefault();
                  const first = activeDetection.recommendedTools[0];
                  recordToolAccess(first, { text: inputValue });
                  router.push(`/tools/${normalizeSlug(first.id)}`);
                }
              }}
              placeholder='Paste {"json": true}, eyJ..., Base64, CSV rows, or https://...'
              className="field min-h-[38px] max-h-[84px] flex-1 resize-none rounded-[var(--r-sm)] px-3 py-2 font-mono text-[12.5px] leading-[1.4]"
            />
          </div>
        </div>
      </div>

      {/* Auto-detected output strip & one-click matching tools */}
      {activeDetection ? (
        <div
          data-cat={activeDetection.category}
          className="mt-3 flex flex-col gap-2.5 rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)] p-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--edge-strong)] bg-[var(--cat)] px-2.5 py-0.5 text-[11.5px] font-bold text-[#0f172a]">
              <CategoryIcon id={activeDetection.category} className="h-3.5 w-3.5" />
              {activeDetection.kindLabel}
            </span>
            <span className="truncate text-[12.5px] font-medium text-[var(--ink-2)]">
              {activeDetection.summary}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeDetection.recommendedTools.map((tool, index) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => {
                  recordToolAccess(tool, { text: inputValue });
                  router.push(`/tools/${normalizeSlug(tool.id)}`);
                }}
                className={[
                  "btn h-8 cursor-pointer px-3 text-[12px]",
                  index === 0 ? "tactile-primary" : "btn-secondary",
                ].join(" ")}
              >
                <span>{tool.name}</span>
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11.5px] text-[var(--ink-3)]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span>Try sample:</span>
            {[
              { label: "JSON", sample: '{"studio":"Tatan","local":true}' },
              { label: "JWT", sample: "eyJhbGciOiJIUzI1NiJ9.eyJhcHAiOiJUYXRhbiJ9.sig" },
              { label: "Base64", sample: "VGF0YW4gbG9jYWwtZmlyc3Qgc3R1ZGlv" },
              { label: "CSV", sample: "name,role,local\nAda,Design,true\nLin,Code,true" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setFileDetection(null);
                  setInputValue(item.sample);
                }}
                className="cursor-pointer rounded-full border border-[var(--edge)] bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {item.label}
              </button>
            ))}
          </div>
          <span className="local-note text-[var(--ink-2)]">
            Nothing leaves this device
          </span>
        </div>
      )}
    </section>
  );
}
