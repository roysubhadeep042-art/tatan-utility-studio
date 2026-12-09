import { getCategoryToolCount } from "@/data/toolsRegistry";

export interface OrbitCategoryNode {
  id: string;
  label: string;
  subtitle: string;
  count: number;
  href: string;
  accent: string;
}

export interface PipelineTier {
  tier: 1 | 2 | 3;
  code: string;
  title: string;
  subtitle: string;
  detail: string;
  metric: string;
  accent: string;
  y: number;
}

export const ORBIT_CATEGORY_NODES: OrbitCategoryNode[] = [
  {
    id: "pdf-docs",
    label: "PDF & Docs",
    subtitle: "Merge, split, sign & redact",
    count: getCategoryToolCount("pdf"),
    href: "/category/pdf",
    accent: "#FF5500",
  },
  {
    id: "image-media",
    label: "Image & Media",
    subtitle: "Edit, compress, trim & frames",
    count: getCategoryToolCount("images") + getCategoryToolCount("media"),
    href: "/category/images",
    accent: "#00E5FF",
  },
  {
    id: "code-json",
    label: "Code & JSON",
    subtitle: "Regex, AST, diff & encoders",
    count: getCategoryToolCount("developer"),
    href: "/category/developer",
    accent: "#818CF8",
  },
  {
    id: "converters",
    label: "Converters",
    subtitle: "Units, CSV, formats & archives",
    count: getCategoryToolCount("utilities") + getCategoryToolCount("files"),
    href: "/category/utilities",
    accent: "#F59E0B",
  },
  {
    id: "security-hash",
    label: "Security & Hash",
    subtitle: "SHA-256, JWT, EXIF & keys",
    count: getCategoryToolCount("security"),
    href: "/category/security",
    accent: "#10B981",
  },
  {
    id: "ai-helpers",
    label: "AI Helpers",
    subtitle: "Markdown, LaTeX & text studio",
    count: getCategoryToolCount("text"),
    href: "/category/text",
    accent: "#E879F9",
  },
];

export const PIPELINE_TIERS: PipelineTier[] = [
  {
    tier: 1,
    code: "TIER 01 // INGRESS",
    title: "Local File Input",
    subtitle: "FileReader / Drag-and-Drop Memory Buffer",
    detail: "Files stay in an isolated browser ArrayBuffer. Zero multipart uploads or remote buckets.",
    metric: "0 BYTES UPLOADED",
    accent: "#00E5FF",
    y: 2.0,
  },
  {
    tier: 2,
    code: "TIER 02 // SANDBOX COMPUTE",
    title: "WebAssembly & WebWorker Engine",
    subtitle: "FFmpeg.wasm / Canvas 2D / Web Crypto API",
    detail: "Heavy transforms execute inside dedicated local browser threads using native SIMD & Canvas APIs.",
    metric: "100% CLIENT THREAD",
    accent: "#FF5500",
    y: 0.0,
  },
  {
    tier: 3,
    code: "TIER 03 // EGRESS",
    title: "Instant Local Blob Export",
    subtitle: "Zero Network Egress · ObjectURL Stream",
    detail: "Processed artifacts materialize straight into memory for one-click download or clipboard copy.",
    metric: "0 MS NETWORK LATENCY",
    accent: "#10B981",
    y: -2.0,
  },
];
