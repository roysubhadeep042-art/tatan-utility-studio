export type StudioThemeId =
  | "deepblue"
  | "skyblue"
  | "magenta"
  | "violet"
  | "pink"
  | "orange"
  | "red"
  | "green"
  | "darkgreen"
  | "purple";

export interface StudioThemeDef {
  id: StudioThemeId;
  label: string;
  primary: string;
  secondary: string;
  soft: string;
  tint: string;
  backdrop: string;
  gridPrimary: string;
  gridSecondary: string;
}

export const STUDIO_THEMES: StudioThemeDef[] = [
  {
    id: "deepblue",
    label: "Deep Blue",
    primary: "#1d4ed8",
    secondary: "#0ea5e9",
    soft: "#dbeafe",
    tint: "#eff6ff",
    backdrop:
      "radial-gradient(circle at 15% 15%, rgba(29, 78, 216, 0.14), transparent 45%), radial-gradient(circle at 85% 20%, rgba(14, 165, 233, 0.12), transparent 42%), linear-gradient(180deg, #f4f7fc 0%, #eaf0fb 100%)",
    gridPrimary: "#1d4ed8",
    gridSecondary: "#93c5fd",
  },
  {
    id: "skyblue",
    label: "Sky Blue",
    primary: "#0284c7",
    secondary: "#38bdf8",
    soft: "#e0f2fe",
    tint: "#f0f9ff",
    backdrop:
      "radial-gradient(circle at 18% 12%, rgba(2, 132, 199, 0.14), transparent 45%), radial-gradient(circle at 82% 24%, rgba(56, 189, 248, 0.16), transparent 42%), linear-gradient(180deg, #f2f9fe 0%, #e7f4fc 100%)",
    gridPrimary: "#0284c7",
    gridSecondary: "#7dd3fc",
  },
  {
    id: "magenta",
    label: "Magenta",
    primary: "#c026d3",
    secondary: "#ec4899",
    soft: "#fae8ff",
    tint: "#fdf4ff",
    backdrop:
      "radial-gradient(circle at 15% 15%, rgba(192, 38, 211, 0.13), transparent 45%), radial-gradient(circle at 85% 20%, rgba(236, 72, 153, 0.12), transparent 42%), linear-gradient(180deg, #fcf4fe 0%, #f6e9fa 100%)",
    gridPrimary: "#c026d3",
    gridSecondary: "#f0abfc",
  },
  {
    id: "violet",
    label: "Violet",
    primary: "#6d28d9",
    secondary: "#06b6d4",
    soft: "#ede9fe",
    tint: "#f5f3ff",
    backdrop:
      "radial-gradient(circle at 15% 15%, rgba(109, 40, 217, 0.14), transparent 45%), radial-gradient(circle at 85% 20%, rgba(6, 182, 212, 0.12), transparent 42%), linear-gradient(180deg, #f6f4fe 0%, #ece8fc 100%)",
    gridPrimary: "#6d28d9",
    gridSecondary: "#c4b5fd",
  },
  {
    id: "pink",
    label: "Pink",
    primary: "#db2777",
    secondary: "#fb7185",
    soft: "#fce7f3",
    tint: "#fdf2f8",
    backdrop:
      "radial-gradient(circle at 15% 15%, rgba(219, 39, 119, 0.13), transparent 45%), radial-gradient(circle at 85% 20%, rgba(251, 113, 133, 0.13), transparent 42%), linear-gradient(180deg, #fef4f8 0%, #fbe9f2 100%)",
    gridPrimary: "#db2777",
    gridSecondary: "#f9a8d4",
  },
  {
    id: "orange",
    label: "Orange",
    primary: "#ea580c",
    secondary: "#f59e0b",
    soft: "#ffedd5",
    tint: "#fff7ed",
    backdrop:
      "radial-gradient(circle at 15% 15%, rgba(234, 88, 12, 0.13), transparent 45%), radial-gradient(circle at 85% 20%, rgba(245, 158, 11, 0.13), transparent 42%), linear-gradient(180deg, #fff8f2 0%, #fdf0e4 100%)",
    gridPrimary: "#ea580c",
    gridSecondary: "#fdba74",
  },
  {
    id: "red",
    label: "Red",
    primary: "#dc2626",
    secondary: "#f97316",
    soft: "#fee2e2",
    tint: "#fef2f2",
    backdrop:
      "radial-gradient(circle at 15% 15%, rgba(220, 38, 38, 0.13), transparent 45%), radial-gradient(circle at 85% 20%, rgba(249, 115, 22, 0.12), transparent 42%), linear-gradient(180deg, #fef5f5 0%, #fbe8e8 100%)",
    gridPrimary: "#dc2626",
    gridSecondary: "#fca5a5",
  },
  {
    id: "green",
    label: "Green",
    primary: "#16a34a",
    secondary: "#10b981",
    soft: "#dcfce7",
    tint: "#f0fdf4",
    backdrop:
      "radial-gradient(circle at 15% 15%, rgba(22, 163, 74, 0.13), transparent 45%), radial-gradient(circle at 85% 20%, rgba(16, 185, 129, 0.13), transparent 42%), linear-gradient(180deg, #f3fcf6 0%, #e6f8ec 100%)",
    gridPrimary: "#16a34a",
    gridSecondary: "#86efac",
  },
  {
    id: "darkgreen",
    label: "Dark Green",
    primary: "#15803d",
    secondary: "#0d9488",
    soft: "#d1fae5",
    tint: "#ecfdf5",
    backdrop:
      "radial-gradient(circle at 15% 15%, rgba(21, 128, 61, 0.14), transparent 45%), radial-gradient(circle at 85% 20%, rgba(13, 148, 136, 0.12), transparent 42%), linear-gradient(180deg, #f2fbf7 0%, #e4f5ed 100%)",
    gridPrimary: "#15803d",
    gridSecondary: "#6ee7b7",
  },
  {
    id: "purple",
    label: "Purple",
    primary: "#9333ea",
    secondary: "#6366f1",
    soft: "#f3e8ff",
    tint: "#faf5ff",
    backdrop:
      "radial-gradient(circle at 15% 15%, rgba(147, 51, 234, 0.14), transparent 45%), radial-gradient(circle at 85% 20%, rgba(99, 102, 241, 0.12), transparent 42%), linear-gradient(180deg, #faf5fe 0%, #f1e9fc 100%)",
    gridPrimary: "#9333ea",
    gridSecondary: "#d8b4fe",
  },
];

export function getStudioTheme(id: string | null | undefined): StudioThemeDef {
  return STUDIO_THEMES.find((t) => t.id === id) ?? STUDIO_THEMES[0];
}
