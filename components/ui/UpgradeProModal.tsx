"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Crown, ExternalLink, KeyRound, ShieldCheck, Sparkles, X } from "lucide-react";
import { FREE_MAX_FILES_PER_BATCH, FREE_MAX_FILE_SIZE_MB } from "@/lib/proLimits";
import { getStudioTheme } from "@/lib/studioThemes";
import { useProStore } from "@/store/useProStore";
import { useViewModeStore } from "@/store/useViewModeStore";

const DEFAULT_CHECKOUT_URL =
  "https://checkout.dodopayments.com/buy/pdt_0Nti6vWp2zDUqvhTeQMl0?quantity=1";

const PRO_BENEFITS = [
  {
    title: "Unlimited Batch Processing",
    detail: `Drop 4, 50, or 500+ images, PDFs, or archives at once (beyond the ${FREE_MAX_FILES_PER_BATCH}-file free batch limit).`,
  },
  {
    title: `Large Files Over ${FREE_MAX_FILE_SIZE_MB} MB`,
    detail: "Handle high-res media, multi-page PDFs, and oversized datasets locally in memory.",
  },
  {
    title: "100% Zero-Upload Privacy",
    detail: "All Pro workflows still execute exclusively inside your browser — zero server uploads.",
  },
  {
    title: "Instant Offline Activation",
    detail: "Verify once with your Dodo Payments license key and stay unlocked across sessions.",
  },
] as const;

function maskKey(key: string): string {
  if (key.length <= 10) return key;
  return `${key.slice(0, 6)}••••••${key.slice(-4)}`;
}

export function UpgradeProModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [keyInput, setKeyInput] = useState("");
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const studioTheme = useViewModeStore((s) => s.studioTheme);
  const activeTheme = getStudioTheme(studioTheme);

  const isPro = useProStore((s) => s.isPro);
  const licenseKey = useProStore((s) => s.licenseKey);
  const activatedAt = useProStore((s) => s.activatedAt);
  const upgradeModalOpen = useProStore((s) => s.upgradeModalOpen);
  const limitViolation = useProStore((s) => s.limitViolation);
  const activating = useProStore((s) => s.activating);
  const activationError = useProStore((s) => s.activationError);
  const activateLicense = useProStore((s) => s.activateLicense);
  const deactivateLicense = useProStore((s) => s.deactivateLicense);
  const closeUpgradeModal = useProStore((s) => s.closeUpgradeModal);
  const clearActivationError = useProStore((s) => s.clearActivationError);

  const checkoutUrl =
    process.env.NEXT_PUBLIC_DODO_CHECKOUT_URL?.trim() || DEFAULT_CHECKOUT_URL;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (upgradeModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!upgradeModalOpen && dialog.open) {
      dialog.close();
    }
  }, [upgradeModalOpen]);

  function handleClose() {
    setSuccessMsg(null);
    closeUpgradeModal();
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccessMsg(null);
    const result = await activateLicense(keyInput);
    if (result.ok) {
      setKeyInput("");
      setSuccessMsg("Tatan Pro unlocked! Batch and file size limits are now removed.");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Upgrade to Tatan Pro"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
      className="glass-floating anim-pop m-auto max-h-[90vh] w-[min(94vw,540px)] overflow-y-auto rounded-2xl border border-white/95 bg-white/95 p-0 text-slate-900 shadow-2xl backdrop-blur-2xl"
    >
      {/* Header */}
      <div
        className="flex items-start justify-between gap-4 border-b border-slate-200/80 px-6 py-5"
        style={{
          background: `linear-gradient(135deg, ${activeTheme.tint}, #ffffff)`,
        }}
      >
        <div className="space-y-1.5">
          <div
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold"
            style={{
              backgroundColor: "#ffffff",
              borderColor: activeTheme.soft,
              color: activeTheme.primary,
            }}
          >
            <Crown className="h-3.5 w-3.5" />
            <span>{isPro ? "TATAN PRO ACTIVE" : "TATAN UTILITY STUDIO PRO"}</span>
          </div>
          <h2 className="font-display text-[22px] font-extrabold tracking-tight text-slate-900">
            {isPro ? "Your Pro License is Active" : "Unlock Unlimited Local Power"}
          </h2>
          <p className="text-[13px] text-slate-600">
            Single-file tools remain 100% free forever. Upgrade for unlimited batches and large files.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Close upgrade modal"
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-5 p-6">
        {/* Contextual free-tier limit notice */}
        {limitViolation?.message && !isPro && (
          <div
            role="status"
            className="rounded-xl border border-amber-300 bg-amber-50/90 px-4 py-3 text-[13px] font-medium text-amber-950"
          >
            <span className="font-bold">Free tier limit reached: </span>
            {limitViolation.message}
          </div>
        )}

        {/* Active Pro Summary */}
        {isPro && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-[13px] text-emerald-950">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Pro features enabled in this browser
              </span>
              <button
                type="button"
                onClick={() => {
                  deactivateLicense();
                  setSuccessMsg(null);
                }}
                className="cursor-pointer text-[11.5px] font-semibold text-rose-700 hover:underline"
              >
                Deactivate
              </button>
            </div>
            {licenseKey && (
              <p className="mt-1.5 font-mono text-[12px] text-emerald-900/90">
                Key: {maskKey(licenseKey)}
                {activatedAt
                  ? ` · Activated ${new Date(activatedAt).toLocaleDateString()}`
                  : ""}
              </p>
            )}
          </div>
        )}

        {/* Benefits */}
        <div className="grid gap-2.5 sm:grid-cols-2">
          {PRO_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5"
            >
              <div className="flex items-center gap-2 text-[13px] font-bold text-slate-900">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: activeTheme.primary }}
                >
                  <Check className="h-3 w-3" />
                </span>
                <span>{benefit.title}</span>
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-slate-600">
                {benefit.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Checkout CTA */}
        {!isPro && (
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs">
            <div>
              <div className="text-[13.5px] font-bold text-slate-900">
                Get a Tatan Pro License Key
              </div>
              <div className="text-[12px] text-slate-500">
                Instant checkout via Dodo Payments — receive your license key immediately.
              </div>
            </div>
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-bold text-white shadow-md transition-opacity hover:opacity-95"
              style={{ backgroundColor: activeTheme.primary }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Get Tatan Pro</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* License Key Activation Form */}
        <form onSubmit={handleSubmit} className="space-y-2.5 border-t border-slate-200/80 pt-4">
          <label
            htmlFor="tatan-pro-license-input"
            className="flex items-center gap-1.5 text-[12.5px] font-bold text-slate-800"
          >
            <KeyRound className="h-3.5 w-3.5 text-slate-500" />
            <span>{isPro ? "Activate a different license key" : "Already purchased? Paste license key"}</span>
          </label>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="tatan-pro-license-input"
              type="text"
              value={keyInput}
              onChange={(e) => {
                if (activationError) clearActivationError();
                if (successMsg) setSuccessMsg(null);
                setKeyInput(e.target.value);
              }}
              placeholder="Paste Dodo Payments license key..."
              disabled={activating}
              className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 font-mono text-[12.5px] text-slate-900 placeholder:text-slate-400 focus:border-[var(--studio-accent)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={activating || !keyInput.trim()}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-900 bg-slate-900 px-4 py-2 text-[12.5px] font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {activating ? "Verifying..." : "Activate Key"}
            </button>
          </div>

          {activationError && (
            <p role="alert" className="text-[12.5px] font-semibold text-rose-600">
              {activationError}
            </p>
          )}
          {successMsg && (
            <p role="status" className="text-[12.5px] font-semibold text-emerald-700">
              {successMsg}
            </p>
          )}
        </form>
      </div>
    </dialog>
  );
}
