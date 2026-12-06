import { STORAGE_KEYS } from "@/components/shell/catalog";
import type { CategoryId, ToolDefinition } from "@/data/toolsRegistry";

export function openShellSearch(filter: "all" | "recent" | "favorites" | CategoryId = "all") {
  window.dispatchEvent(new CustomEvent("tatan:open-search", { detail: { filter } }));
}

export function openShellSupport() {
  window.dispatchEvent(new Event("tatan:open-support"));
}

export function openToolFromHome(tool: ToolDefinition, payload?: { text?: string; file?: File }) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.recent);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    const prev = Array.isArray(parsed)
      ? parsed.filter((v): v is string => typeof v === "string")
      : [];
    const next = [tool.id, ...prev.filter((id) => id !== tool.id)].slice(0, 20);
    localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(next));
    window.dispatchEvent(new Event("tatan:storage-sync"));

    if (payload?.text) {
      sessionStorage.setItem(`tatan:input:${tool.id}`, payload.text);
    }
  } catch {
    // Ignore storage errors
  }

  window.location.href = `/tools/${tool.id}`;
}
