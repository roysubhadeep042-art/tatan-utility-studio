import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import type { FileLimitViolation } from "@/lib/proLimits";

interface VerifyLicenseResponse {
  ok?: boolean;
  error?: string;
  activatedAt?: string;
  instanceId?: string;
  productId?: string;
}

interface ProState {
  isPro: boolean;
  licenseKey: string | null;
  activatedAt: string | null;
  instanceId: string | null;
  upgradeModalOpen: boolean;
  limitViolation: FileLimitViolation | null;
  activating: boolean;
  activationError: string | null;
  activateLicense: (key: string) => Promise<{ ok: boolean; error?: string }>;
  deactivateLicense: () => void;
  openUpgradeModal: (violation?: FileLimitViolation | null) => void;
  closeUpgradeModal: () => void;
  clearActivationError: () => void;
}

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const safeLocalStorage = createJSONStorage(() =>
  typeof window !== "undefined" ? window.localStorage : noopStorage,
);

export const useProStore = create<ProState>()(
  persist(
    (set) => ({
      isPro: false,
      licenseKey: null,
      activatedAt: null,
      instanceId: null,
      upgradeModalOpen: false,
      limitViolation: null,
      activating: false,
      activationError: null,

      activateLicense: async (rawKey: string) => {
        const key = rawKey.trim();
        if (!key) {
          const message = "Please enter your Dodo Payments license key.";
          set({ activationError: message });
          return { ok: false, error: message };
        }

        set({ activating: true, activationError: null });

        try {
          const res = await fetch("/api/verify-license", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ licenseKey: key }),
          });

          const data = (await res.json().catch(() => ({}))) as VerifyLicenseResponse;
          if (!res.ok || !data.ok) {
            const error = data.error || "Unable to verify license key. Please try again.";
            set({ activating: false, activationError: error });
            return { ok: false, error };
          }

          set({
            isPro: true,
            licenseKey: key,
            activatedAt: data.activatedAt ?? new Date().toISOString(),
            instanceId: data.instanceId ?? null,
            activating: false,
            activationError: null,
            limitViolation: null,
          });
          return { ok: true };
        } catch {
          const error =
            "Network error while contacting license verification. Check your connection and try again.";
          set({ activating: false, activationError: error });
          return { ok: false, error };
        }
      },

      deactivateLicense: () =>
        set({
          isPro: false,
          licenseKey: null,
          activatedAt: null,
          instanceId: null,
          activationError: null,
        }),

      openUpgradeModal: (violation = null) =>
        set({
          upgradeModalOpen: true,
          limitViolation: violation,
          activationError: null,
        }),

      closeUpgradeModal: () =>
        set({
          upgradeModalOpen: false,
          limitViolation: null,
          activationError: null,
        }),

      clearActivationError: () => set({ activationError: null }),
    }),
    {
      name: "tatan:pro-license",
      storage: safeLocalStorage,
      partialize: (state) => ({
        isPro: state.isPro,
        licenseKey: state.licenseKey,
        activatedAt: state.activatedAt,
        instanceId: state.instanceId,
      }),
    },
  ),
);
