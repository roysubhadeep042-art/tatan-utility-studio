import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tatan — Local-First Utility Studio",
    short_name: "Tatan",
    description:
      "548 zero-upload, browser-local utilities for files, code, PDFs, data, and media",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0f14",
    theme_color: "#4f46e5",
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
