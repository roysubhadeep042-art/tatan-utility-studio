import type { MetadataRoute } from "next";
import { allTools } from "@/data/toolsRegistry";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tatan — Local-First Utility Studio",
    short_name: "Tatan",
    description: `${allTools.length} zero-upload, browser-local utilities for files, code, PDFs, data, and media`,
    start_url: "/",
    display: "standalone",
    background_color: "#f4f7fc",
    theme_color: "#1d4ed8",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
