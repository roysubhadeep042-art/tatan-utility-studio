import {
  CATEGORIES as REGISTRY_CATEGORIES,
  TOOLS_REGISTRY,
  type CategoryId,
} from "@/data/toolsRegistry";

export type { CategoryId };

export interface CategoryDef {
  id: CategoryId;
  dataCat: string;
  label: string;
  count: number;
  description: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  badge?: string;
}

const SIDEBAR_ORDER: CategoryId[] = [
  "images",
  "pdf",
  "data",
  "developer",
  "text",
  "design",
  "career",
  "files",
  "utilities",
  "security",
  "media",
  "business",
  "social",
];

export const CATEGORIES: CategoryDef[] = SIDEBAR_ORDER.map((id) => {
  const meta = REGISTRY_CATEGORIES.find((c) => c.id === id) ?? REGISTRY_CATEGORIES[0];
  return {
    id: meta.id,
    dataCat: meta.dataCat,
    label: meta.label,
    count: meta.count,
    description: meta.description,
  };
});

export const TOOLS_CATALOG: ToolItem[] = TOOLS_REGISTRY.map((tool) => ({
  id: tool.id,
  name: tool.name,
  category: tool.category,
  description: tool.description,
  badge: tool.featured ? "Featured" : tool.tag,
}));

export const LANGUAGES = [
  { code: "EN", label: "English" },
  { code: "ES", label: "Español" },
  { code: "FR", label: "Français" },
  { code: "DE", label: "Deutsch" },
  { code: "JA", label: "日本語" },
  { code: "HI", label: "हिन्दी" },
] as const;

export const STORAGE_KEYS = {
  theme: "tatan:theme",
  sidebarCollapsed: "tatan:sidebar-collapsed",
  recent: "tatan:recent",
  favorites: "tatan:favorites",
  lang: "tatan:lang",
} as const;
