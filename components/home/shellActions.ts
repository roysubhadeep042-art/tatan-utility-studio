import { STORAGE_KEYS } from "@/components/shell/catalog";
import { normalizeSlug, type CategoryId, type ToolDefinition } from "@/data/toolsRegistry";

export function openShellSearch(filter: "all" | "recent" | "favorites" | CategoryId = "all") {
  window.dispatchEvent(new CustomEvent("tatan:open-search", { detail: { filter } }));
}

export function openShellSupport() {
  window.dispatchEvent(new Event("tatan:open-support"));
}

export function recordToolAccess(
  tool: Pick<ToolDefinition, "id">,
  payload?: { text?: string; file?: File },
) {
  const slug = normalizeSlug(tool.id);
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.recent);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    const prev = Array.isArray(parsed)
      ? parsed.filter((v): v is string => typeof v === "string")
      : [];
    const next = [slug, ...prev.filter((id) => id !== slug)].slice(0, 20);
    localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(next));
    window.dispatchEvent(new Event("tatan:storage-sync"));

    if (payload?.text) {
      sessionStorage.setItem(`tatan:input:${slug}`, payload.text);
    }
  } catch {
    // Ignore storage errors
  }
}

export function openToolFromHome(tool: ToolDefinition, payload?: { text?: string; file?: File }) {
  recordToolAccess(tool, payload);
  window.location.assign(`/tools/${normalizeSlug(tool.id)}`);
}
