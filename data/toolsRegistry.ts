export type CategoryId =
  | "images"
  | "pdf"
  | "data"
  | "developer"
  | "text"
  | "design"
  | "career"
  | "files"
  | "utilities"
  | "security"
  | "media"
  | "business"
  | "social";

export interface CategoryMeta {
  id: CategoryId;
  dataCat: string;
  number: string;
  label: string;
  heading: string;
  count: number;
  description: string;
  inDirectory?: boolean;
}

export interface ToolDefinition {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  featured?: boolean;
  illustration?:
    | "photo-editor"
    | "screenshot-studio"
    | "image-compressor"
    | "pdf-editor"
    | "pdf-studio"
    | "compress-pdf"
    | "csv-studio"
    | "json-studio"
    | "regex-tester"
    | "markdown-editor"
    | "latex-editor"
    | "text-cleaner"
    | "color-picker"
    | "gradient-generator"
    | "invoice-generator"
    | "receipt-generator"
    | "social-image-maker"
    | "social-char-counter"
    | "caption-formatter"
    | "audio-inspector"
    | "audio-trimmer"
    | "video-frame-extractor";
  tag?: string;
}

export type ShowcaseVariant =
  | "featured-3"
  | "banner-accent"
  | "featured-2-list"
  | "split-grid";

export interface ShowcaseSection {
  categoryId: CategoryId;
  variant: ShowcaseVariant;
  featuredIds: string[];
  secondaryIds: string[];
}

type BaseCategoryMeta = Omit<CategoryMeta, "count">;

const BASE_CATEGORIES: BaseCategoryMeta[] = [
  {
    id: "images",
    dataCat: "images",
    number: "01",
    label: "Images",
    heading: "Image Lab",
    description: "Crop, resize, frame, convert, and optimize visual assets locally in memory.",
    inDirectory: true,
  },
  {
    id: "pdf",
    dataCat: "pdf",
    number: "02",
    label: "PDF",
    heading: "PDF Studio",
    description: "Merge, split, sign, redact, and compress PDF documents with zero server uploads.",
    inDirectory: true,
  },
  {
    id: "data",
    dataCat: "data",
    number: "03",
    label: "Data",
    heading: "Data Workbench",
    description: "Profile, clean, chart, and transform CSV and JSON datasets inside your browser.",
    inDirectory: true,
  },
  {
    id: "developer",
    dataCat: "developer",
    number: "04",
    label: "Developer",
    heading: "Developer Suite",
    description: "Formatters, encoders, regex testers, diff viewers, and token inspectors.",
    inDirectory: true,
  },
  {
    id: "text",
    dataCat: "text",
    number: "05",
    label: "Text",
    heading: "Text & Docs",
    description: "Author Markdown, compile LaTeX, compare drafts, and clean structured text.",
    inDirectory: true,
  },
  {
    id: "design",
    dataCat: "design",
    number: "06",
    label: "Design",
    heading: "Design Tokens",
    description: "Convert OKLCH colors, build CSS gradients, test WCAG contrast, and pair type.",
    inDirectory: true,
  },
  {
    id: "career",
    dataCat: "images",
    number: "13",
    label: "Career",
    heading: "Career Builder",
    description: "Draft ATS-clean resumes locally with instant browser PDF export.",
    inDirectory: false,
  },
  {
    id: "files",
    dataCat: "files",
    number: "07",
    label: "Files",
    heading: "File & Archive",
    description: "Inspect binary signatures, batch-process assets, and create or extract ZIPs.",
    inDirectory: true,
  },
  {
    id: "utilities",
    dataCat: "utilities",
    number: "08",
    label: "Utilities",
    heading: "Core Utilities",
    description: "Precision unit converters, calculators, and instant QR generators.",
    inDirectory: true,
  },
  {
    id: "business",
    dataCat: "business",
    number: "09",
    label: "Business",
    heading: "Business Ledger",
    description: "Generate printable invoices, receipts, packing slips, and margin models.",
    inDirectory: true,
  },
  {
    id: "social",
    dataCat: "social",
    number: "10",
    label: "Social",
    heading: "Social Studio",
    description: "Frame multi-aspect post visuals and track platform character limits live.",
    inDirectory: true,
  },
  {
    id: "security",
    dataCat: "security",
    number: "12",
    label: "Security",
    heading: "Security & Privacy",
    description: "Generate Web Crypto keys and passwords, inspect JWTs, and scrub EXIF data.",
    inDirectory: true,
  },
  {
    id: "media",
    dataCat: "media",
    number: "11",
    label: "Media",
    heading: "Audio & Video",
    description: "Inspect waveforms, trim audio clips to WAV, and extract video frames locally.",
    inDirectory: true,
  },
];

export const TOOLS_REGISTRY: ToolDefinition[] = [
  // Images
  {
    id: "photo-editor",
    name: "Photo Editor",
    category: "images",
    description: "Crop, adjust, filter, annotate and layer photos",
    featured: true,
    illustration: "photo-editor",
  },
  {
    id: "screenshot-studio",
    name: "Screenshot Studio",
    category: "images",
    description: "Frame screenshots with backgrounds, shadows and annotations",
    featured: true,
    illustration: "screenshot-studio",
  },
  {
    id: "image-compressor",
    name: "Image Compressor",
    category: "images",
    description: "Make images smaller with a live quality preview",
    featured: true,
    illustration: "image-compressor",
  },
  {
    id: "image-converter",
    name: "Image Converter",
    category: "images",
    description: "Convert between PNG, JPEG, WebP and AVIF",
    tag: "Image · SVG",
  },
  {
    id: "image-resizer",
    name: "Image Resizer",
    category: "images",
    description: "Resize by pixels or percentage locally",
    tag: "Image",
  },
  {
    id: "image-cropper",
    name: "Image Cropper",
    category: "images",
    description: "Aspect-ratio crop, straighten and export locally",
    tag: "Image",
  },

  // PDF
  {
    id: "pdf-editor",
    name: "PDF Editor",
    category: "pdf",
    description: "Add text, images and signatures, fill forms, organize pages and redact PDFs",
    featured: true,
    illustration: "pdf-editor",
  },
  {
    id: "pdf-studio",
    name: "PDF Studio",
    category: "pdf",
    description: "Organize, annotate, sign and watermark, all in one workspace",
    featured: true,
    illustration: "pdf-studio",
  },
  {
    id: "compress-pdf",
    name: "Compress PDF",
    category: "pdf",
    description: "Reduce PDF file size locally",
    featured: true,
    illustration: "compress-pdf",
  },
  {
    id: "images-to-pdf",
    name: "Images to PDF",
    category: "pdf",
    description: "Combine images into a single PDF",
  },
  {
    id: "pdf-viewer",
    name: "PDF Viewer",
    category: "pdf",
    description: "Fast, private PDF reading with zoom and search",
  },
  {
    id: "merge-pdf",
    name: "Merge PDF",
    category: "pdf",
    description: "Combine multiple PDF files in order",
  },
  {
    id: "split-pdf",
    name: "Split PDF",
    category: "pdf",
    description: "Split by ranges, every page or every N pages",
  },
  {
    id: "extract-pages",
    name: "Extract Pages",
    category: "pdf",
    description: "Pick pages and save them as a new PDF",
  },

  // Data
  {
    id: "csv-studio",
    name: "CSV Studio",
    category: "data",
    description: "Explore, profile, clean, chart and export tabular data",
    featured: true,
    illustration: "csv-studio",
  },
  {
    id: "json-studio",
    name: "JSON Studio",
    category: "data",
    description: "Format, validate, explore and convert JSON",
    featured: true,
    illustration: "json-studio",
  },
  {
    id: "csv-analyzer",
    name: "CSV Analyzer",
    category: "data",
    description: "Column types, statistics, distributions and outliers",
  },
  {
    id: "csv-cleaner",
    name: "CSV Cleaner",
    category: "data",
    description: "Trim, dedupe, rename, split and normalize columns",
  },
  {
    id: "csv-charts",
    name: "CSV Charts",
    category: "data",
    description: "Bar, line, histogram, scatter and area charts",
  },
  {
    id: "duplicate-row-finder",
    name: "Duplicate Row Finder",
    category: "data",
    description: "Count and remove exact duplicate rows",
  },
  {
    id: "missing-value-analyzer",
    name: "Missing Value Analyzer",
    category: "data",
    description: "Find empty cells per column at a glance",
  },
  {
    id: "column-splitter",
    name: "Column Splitter",
    category: "data",
    description: "Split one column into several by delimiter",
  },

  // Developer
  {
    id: "regex-tester",
    name: "Regex Tester",
    category: "developer",
    description: "Live matching, capture groups and replace",
    featured: true,
    illustration: "regex-tester",
  },
  {
    id: "diff-checker",
    name: "Diff Checker",
    category: "developer",
    description: "Compare text, JSON or code side by side",
  },
  {
    id: "jwt-decoder",
    name: "JWT Decoder",
    category: "developer",
    description: "Decode header and claims, verify HMAC signatures",
  },
  {
    id: "regex-patterns",
    name: "Regex Patterns",
    category: "developer",
    description: "Ready-made patterns for emails, URLs, dates and more",
  },
  {
    id: "base64-encoder",
    name: "Base64 Encoder",
    category: "developer",
    description: "Encode text or files as Base64 and data URLs",
  },
  {
    id: "base64-decoder",
    name: "Base64 Decoder",
    category: "developer",
    description: "Decode Base64 back to text or a file",
  },
  {
    id: "url-encoder",
    name: "URL Encoder",
    category: "developer",
    description: "Percent-encode text and parse query strings",
  },
  {
    id: "url-decoder",
    name: "URL Decoder",
    category: "developer",
    description: "Decode percent-encoded URLs and parameters",
  },
  {
    id: "html-encoder",
    name: "HTML Encoder",
    category: "developer",
    description: "Escape text as HTML entities",
  },
  {
    id: "html-decoder",
    name: "HTML Decoder",
    category: "developer",
    description: "Turn &amp; and &#x27; back into characters",
  },
  {
    id: "hash-generator",
    name: "Hash Generator",
    category: "developer",
    description: "SHA-1, SHA-256, SHA-384, SHA-512 and HMAC",
  },
  {
    id: "uuid-generator",
    name: "UUID Generator",
    category: "developer",
    description: "Generate UUID v4 and time-ordered v7 IDs",
  },
  {
    id: "nanoid-generator",
    name: "Nano ID Generator",
    category: "developer",
    description: "Short, URL-safe random IDs with custom alphabets",
  },
  {
    id: "timestamp-converter",
    name: "Timestamp Converter",
    category: "developer",
    description: "Unix time, ISO 8601 and time zones",
  },
  {
    id: "sql-formatter",
    name: "SQL Formatter",
    category: "developer",
    description: "Format and highlight SQL for many dialects",
  },
  {
    id: "json-formatter",
    name: "JSON Formatter",
    category: "developer",
    description: "Format, minify, validate and sort JSON keys",
  },

  // Text
  {
    id: "markdown-editor",
    name: "Markdown Editor",
    category: "text",
    description: "Write Markdown with a live, sanitized preview",
    featured: true,
    illustration: "markdown-editor",
  },
  {
    id: "latex-editor",
    name: "LaTeX Editor",
    category: "text",
    description: "Write LaTeX and compile real PDFs in your browser with TeX Live",
    featured: true,
    illustration: "latex-editor",
  },
  {
    id: "text-cleaner",
    name: "Text Cleaner",
    category: "text",
    description: "Trim, dedupe, sort and clean up messy text",
    featured: true,
    illustration: "text-cleaner",
  },
  {
    id: "word-counter",
    name: "Word Counter",
    category: "text",
    description: "Count words, characters, sentences and reading time",
  },
  {
    id: "case-converter",
    name: "Case Converter",
    category: "text",
    description: "Convert camelCase, snake_case, kebab-case and Title Case",
  },
  {
    id: "text-diff",
    name: "Text Compare",
    category: "text",
    description: "Spot line and character differences between two drafts",
  },

  // Design
  {
    id: "color-picker",
    name: "Color Picker",
    category: "design",
    description: "Pick and convert HEX, RGB, HSL, HSV and OKLCH",
    featured: true,
    illustration: "color-picker",
  },
  {
    id: "gradient-generator",
    name: "Gradient Generator",
    category: "design",
    description: "Linear, radial and conic CSS gradients",
    featured: true,
    illustration: "gradient-generator",
  },
  {
    id: "palette-generator",
    name: "Palette Generator",
    category: "design",
    description: "Harmonies, shades, tints and full color scales",
  },
  {
    id: "shadow-generator",
    name: "Shadow Generator",
    category: "design",
    description: "Layered CSS box-shadows with live preview",
  },
  {
    id: "border-radius",
    name: "Border Radius",
    category: "design",
    description: "Per-corner border-radius CSS builder",
  },
  {
    id: "contrast-checker",
    name: "Contrast Checker",
    category: "design",
    description: "WCAG 2 contrast ratio for text and surfaces",
  },
  {
    id: "type-scale",
    name: "Type Scale",
    category: "design",
    description: "Modular typographic scale as CSS tokens",
  },
  {
    id: "font-pairing",
    name: "Font Pairing",
    category: "design",
    description: "Try heading and body font combinations",
  },

  // Files
  {
    id: "file-inspector",
    name: "File Inspector",
    category: "files",
    description: "Type, signature, metadata and hex for any file",
  },
  {
    id: "zip-extractor",
    name: "ZIP Extractor",
    category: "files",
    description: "Browse a ZIP and extract selected files",
    tag: "ZIP archive",
  },
  {
    id: "batch-image-processor",
    name: "Batch Image Processor",
    category: "files",
    description: "Resize, convert and compress many images to a ZIP",
    tag: "Image",
  },
  {
    id: "zip-creator",
    name: "ZIP Creator",
    category: "files",
    description: "Bundle files and folders into a ZIP",
  },
  {
    id: "file-type-detector",
    name: "File Type Detector",
    category: "files",
    description: "Identify a file by its contents, not its name",
  },
  {
    id: "batch-renamer",
    name: "Batch File Renamer",
    category: "files",
    description: "Preview regex & prefix renames across multiple local files",
  },

  // Utilities
  {
    id: "scientific-calculator",
    name: "Scientific Calculator",
    category: "utilities",
    description: "Full scientific calculator: trig, logs, powers and history",
  },
  {
    id: "unit-converter",
    name: "Unit Converter",
    category: "utilities",
    description: "Length, mass, temperature, data, speed and more",
  },
  {
    id: "compound-interest",
    name: "Compound Interest",
    category: "utilities",
    description: "Growth with contributions, year by year",
  },
  {
    id: "qr-code-generator",
    name: "QR Code Generator",
    category: "utilities",
    description: "Links, text, Wi-Fi, contacts and more, PNG or SVG",
  },

  // Business
  {
    id: "invoice-generator",
    name: "Invoice Generator",
    category: "business",
    description: "Professional invoices with line items, tax and discounts, saved as PDF",
    featured: true,
    illustration: "invoice-generator",
  },
  {
    id: "receipt-generator",
    name: "Receipt Generator",
    category: "business",
    description: "Payment receipts as printable PDFs",
    featured: true,
    illustration: "receipt-generator",
  },
  {
    id: "simple-bill-generator",
    name: "Simple Bill Generator",
    category: "business",
    description: "A quick bill for a customer",
  },
  {
    id: "expense-report",
    name: "Expense Report",
    category: "business",
    description: "Itemized expenses for reimbursement",
  },
  {
    id: "packing-slip",
    name: "Packing Slip",
    category: "business",
    description: "Shipment contents without prices",
  },
  {
    id: "profit-margin-calculator",
    name: "Profit Margin Calculator",
    category: "business",
    description: "Margin, markup and profit from cost and price",
  },
  {
    id: "markup-calculator",
    name: "Markup Calculator",
    category: "business",
    description: "Selling price from cost and markup %",
  },
  {
    id: "break-even-calculator",
    name: "Break-even Calculator",
    category: "business",
    description: "Units and revenue needed to cover costs",
  },

  // Social
  {
    id: "social-image-maker",
    name: "Social Image Maker",
    category: "social",
    description: "Post images for every platform, photo, background, headline",
    featured: true,
    illustration: "social-image-maker",
  },
  {
    id: "social-char-counter",
    name: "Social Character Counter",
    category: "social",
    description: "Live limits for X, Instagram, LinkedIn, TikTok, YouTube and SMS",
    featured: true,
    illustration: "social-char-counter",
  },
  {
    id: "caption-formatter",
    name: "Caption Formatter",
    category: "social",
    description: "Instagram-safe line breaks and tidy hashtags",
    featured: true,
    illustration: "caption-formatter",
  },

  // Security
  {
    id: "password-generator",
    name: "Password Generator",
    category: "security",
    description: "Cryptographically random passwords and passphrases",
  },
  {
    id: "secret-key-generator",
    name: "Secret Key Generator",
    category: "security",
    description: "256-bit keys as hex, Base64 or Base64URL",
  },
  {
    id: "exif-viewer",
    name: "EXIF Viewer",
    category: "security",
    description: "See exactly what your photos reveal",
  },
  {
    id: "exif-remover",
    name: "EXIF Remover",
    category: "security",
    description: "Remove location and camera data from photos",
  },
  {
    id: "token-inspector",
    name: "Token Inspector",
    category: "security",
    description: "Check a JWT's claims and expiry before using it",
  },

  // Media
  {
    id: "audio-inspector",
    name: "Audio Inspector",
    category: "media",
    description: "Format, duration, sample rate, tags and waveform",
    featured: true,
    illustration: "audio-inspector",
  },
  {
    id: "audio-trimmer",
    name: "Audio Trimmer",
    category: "media",
    description: "Cut a section of audio and save it as WAV",
    featured: true,
    illustration: "audio-trimmer",
  },
  {
    id: "video-frame-extractor",
    name: "Video Frame Extractor",
    category: "media",
    description: "Save frames at any time or interval as images",
    featured: true,
    illustration: "video-frame-extractor",
  },
  // Career
  {
    id: "resume-builder",
    name: "Resume Builder",
    category: "career",
    description: "Clean local resume builder with instant PDF export",
    featured: true,
  },
];

export const allTools: ToolDefinition[] = TOOLS_REGISTRY;

export const TOTAL_TOOLS_COUNT = allTools.length;

export function getCategoryToolCount(categoryId: CategoryId): number {
  return allTools.filter((t) => t.category === categoryId).length;
}

export const CATEGORIES: CategoryMeta[] = BASE_CATEGORIES.map((cat) => ({
  ...cat,
  count: getCategoryToolCount(cat.id),
}));

export const DIRECTORY_CATEGORIES: CategoryMeta[] = [
  "images",
  "pdf",
  "data",
  "developer",
  "text",
  "design",
  "files",
  "utilities",
  "business",
  "social",
  "security",
  "media",
].map((id) => CATEGORIES.find((c) => c.id === id)!);

export const QUICK_ACTION_IDS: string[] = [
  "photo-editor",
  "image-compressor",
  "image-converter",
  "merge-pdf",
  "split-pdf",
  "compress-pdf",
  "csv-studio",
  "json-formatter",
  "password-generator",
  "unit-converter",
  "zip-creator",
  "word-counter",
];

export const SHOWCASE_SECTIONS: ShowcaseSection[] = [
  {
    categoryId: "images",
    variant: "featured-3",
    featuredIds: ["photo-editor", "screenshot-studio", "image-compressor"],
    secondaryIds: ["image-converter", "image-resizer"],
  },
  {
    categoryId: "pdf",
    variant: "banner-accent",
    featuredIds: ["pdf-editor", "pdf-studio", "compress-pdf"],
    secondaryIds: ["images-to-pdf", "pdf-viewer", "split-pdf", "extract-pages"],
  },
  {
    categoryId: "data",
    variant: "featured-2-list",
    featuredIds: ["csv-studio", "json-studio"],
    secondaryIds: [
      "csv-analyzer",
      "csv-cleaner",
      "csv-charts",
      "duplicate-row-finder",
      "missing-value-analyzer",
      "column-splitter",
    ],
  },
  {
    categoryId: "developer",
    variant: "split-grid",
    featuredIds: ["regex-tester"],
    secondaryIds: [
      "diff-checker",
      "jwt-decoder",
      "regex-patterns",
      "base64-encoder",
      "base64-decoder",
      "url-encoder",
      "url-decoder",
      "html-encoder",
      "html-decoder",
      "hash-generator",
      "uuid-generator",
      "nanoid-generator",
      "timestamp-converter",
      "sql-formatter",
    ],
  },
  {
    categoryId: "text",
    variant: "featured-3",
    featuredIds: ["markdown-editor", "latex-editor", "text-cleaner"],
    secondaryIds: ["word-counter"],
  },
  {
    categoryId: "design",
    variant: "featured-2-list",
    featuredIds: ["color-picker", "gradient-generator"],
    secondaryIds: [
      "palette-generator",
      "shadow-generator",
      "border-radius",
      "contrast-checker",
      "type-scale",
      "font-pairing",
    ],
  },
  {
    categoryId: "business",
    variant: "featured-2-list",
    featuredIds: ["invoice-generator", "receipt-generator"],
    secondaryIds: [
      "simple-bill-generator",
      "expense-report",
      "packing-slip",
      "profit-margin-calculator",
      "markup-calculator",
      "break-even-calculator",
    ],
  },
  {
    categoryId: "social",
    variant: "featured-3",
    featuredIds: ["social-image-maker", "social-char-counter", "caption-formatter"],
    secondaryIds: [],
  },
  {
    categoryId: "media",
    variant: "featured-3",
    featuredIds: ["audio-inspector", "audio-trimmer", "video-frame-extractor"],
    secondaryIds: [],
  },
];

export const TOOL_SLUG_ALIASES: Record<string, string> = {
  "jwt-inspector": "token-inspector",
  "color-converter": "color-picker",
  "qr-generator": "qr-code-generator",
};

export function normalizeSlug(raw: string): string {
  try {
    return decodeURIComponent(raw).trim().toLowerCase();
  } catch {
    return raw.trim().toLowerCase();
  }
}

export function getToolById(id: string): ToolDefinition | undefined {
  return getToolBySlug(id);
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  const normalized = normalizeSlug(slug);
  if (!normalized) return undefined;

  const direct = TOOLS_REGISTRY.find((t) => t.id.toLowerCase() === normalized);
  if (direct) return direct;

  const aliasTarget = TOOL_SLUG_ALIASES[normalized];
  if (aliasTarget) {
    const aliased = TOOLS_REGISTRY.find((t) => t.id.toLowerCase() === aliasTarget);
    if (aliased) return aliased;
  }

  return TOOLS_REGISTRY.find(
    (t) =>
      t.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") === normalized,
  );
}

export const ALL_TOOL_SLUGS: string[] = Array.from(
  new Set([
    ...TOOLS_REGISTRY.map((t) => t.id),
    ...Object.keys(TOOL_SLUG_ALIASES),
  ]),
);

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  const normalized = normalizeSlug(slug);
  if (!normalized) return undefined;
  return CATEGORIES.find((c) => c.id.toLowerCase() === normalized);
}

export function getCategoryById(id: CategoryId): CategoryMeta {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

export interface DetectionResult {
  kindLabel: string;
  summary: string;
  category: CategoryId;
  recommendedTools: ToolDefinition[];
}

export function detectDroppedFiles(files: File[]): DetectionResult {
  const first = files[0];
  const ext = first.name.split(".").pop()?.toLowerCase() ?? "";
  const mime = first.type.toLowerCase();
  const countLabel = files.length > 1 ? `${files.length} files` : first.name;

  if (mime.startsWith("image/") || ["png", "jpg", "jpeg", "webp", "avif", "gif", "svg"].includes(ext)) {
    const ids = files.length > 1
      ? ["batch-image-processor", "image-compressor", "images-to-pdf", "image-converter"]
      : ["photo-editor", "image-compressor", "image-converter", "exif-viewer"];
    return {
      kindLabel: `${ext ? ext.toUpperCase() : "Image"} · ${countLabel}`,
      summary: "Image file detected — ready to edit, compress, convert or strip EXIF.",
      category: "images",
      recommendedTools: ids.map(getToolById).filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  if (mime === "application/pdf" || ext === "pdf") {
    const ids = files.length > 1
      ? ["merge-pdf", "pdf-studio", "compress-pdf", "split-pdf"]
      : ["pdf-editor", "pdf-studio", "compress-pdf", "split-pdf"];
    return {
      kindLabel: `PDF · ${countLabel}`,
      summary: "PDF document detected — edit, sign, compress or split locally.",
      category: "pdf",
      recommendedTools: ids.map(getToolById).filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  if (["csv", "tsv"].includes(ext) || mime === "text/csv") {
    return {
      kindLabel: `CSV · ${countLabel}`,
      summary: "Tabular data detected — explore, clean or chart columns.",
      category: "data",
      recommendedTools: ["csv-studio", "csv-analyzer", "csv-cleaner", "csv-charts"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  if (ext === "json" || mime === "application/json") {
    return {
      kindLabel: `JSON · ${countLabel}`,
      summary: "JSON file detected — format, validate or inspect structure.",
      category: "data",
      recommendedTools: ["json-studio", "json-formatter", "diff-checker"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  if (ext === "zip" || mime.includes("zip")) {
    return {
      kindLabel: `ZIP Archive · ${countLabel}`,
      summary: "Archive detected — browse contents or inspect file signatures.",
      category: "files",
      recommendedTools: ["zip-extractor", "file-inspector", "file-type-detector"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  if (mime.startsWith("audio/") || ["mp3", "wav", "ogg", "m4a", "flac"].includes(ext)) {
    return {
      kindLabel: `Audio · ${countLabel}`,
      summary: "Audio file detected — inspect waveform, tags or trim to WAV.",
      category: "media",
      recommendedTools: ["audio-inspector", "audio-trimmer"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  if (mime.startsWith("video/") || ["mp4", "webm", "mov", "mkv"].includes(ext)) {
    return {
      kindLabel: `Video · ${countLabel}`,
      summary: "Video file detected — extract frames at any timestamp.",
      category: "media",
      recommendedTools: ["video-frame-extractor", "file-inspector"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  if (["md", "markdown", "txt", "tex", "sql"].includes(ext) || mime.startsWith("text/")) {
    const ids = ext === "tex"
      ? ["latex-editor", "text-cleaner", "word-counter"]
      : ext === "sql"
        ? ["sql-formatter", "diff-checker", "text-cleaner"]
        : ["markdown-editor", "text-cleaner", "word-counter", "diff-checker"];
    return {
      kindLabel: `${ext ? ext.toUpperCase() : "Text"} · ${countLabel}`,
      summary: "Text file detected — edit, clean, format or count words.",
      category: "text",
      recommendedTools: ids.map(getToolById).filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  return {
    kindLabel: `File · ${countLabel}`,
    summary: "Inspect binary signatures, metadata or package into a ZIP.",
    category: "files",
    recommendedTools: ["file-inspector", "file-type-detector", "zip-creator", "hash-generator"]
      .map(getToolById)
      .filter((t): t is ToolDefinition => Boolean(t)),
  };
}

export type CollectionTabId = "all" | "media-pdf" | "dev-data" | "text-design";

export interface CollectionTabDef {
  id: CollectionTabId;
  label: string;
  categories: CategoryId[];
}

export const COLLECTION_TABS: CollectionTabDef[] = [
  {
    id: "all",
    label: "All",
    categories: ["images", "pdf", "data", "developer", "text", "design", "business", "social", "media"],
  },
  {
    id: "media-pdf",
    label: "Media & PDF",
    categories: ["images", "pdf", "media"],
  },
  {
    id: "dev-data",
    label: "Dev & Data",
    categories: ["developer", "data", "security", "files", "utilities"],
  },
  {
    id: "text-design",
    label: "Text & Design",
    categories: ["text", "design", "business", "social"],
  },
];

export function detectPastedText(raw: string): DetectionResult {
  const text = raw.trim();

  // Image data URL
  if (/^data:image\/[a-z0-9.+-]+;base64,/i.test(text) || /^https?:\/\/\S+\.(png|jpe?g|webp|avif|gif|svg)(\?\S*)?$/i.test(text)) {
    return {
      kindLabel: "Image Asset",
      summary: "Image data or URL detected — edit, compress, or convert formats.",
      category: "images",
      recommendedTools: ["photo-editor", "image-compressor", "image-converter", "screenshot-studio"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  // JWT check
  if (/^eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/.test(text)) {
    return {
      kindLabel: "JWT Token",
      summary: "JSON Web Token detected — decode header, claims and expiry.",
      category: "security",
      recommendedTools: ["jwt-decoder", "token-inspector", "base64-decoder"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  // JSON check
  if ((text.startsWith("{") && text.endsWith("}")) || (text.startsWith("[") && text.endsWith("]"))) {
    try {
      JSON.parse(text);
      return {
        kindLabel: "JSON Payload",
        summary: "Valid JSON detected — format, explore or convert.",
        category: "data",
        recommendedTools: ["json-studio", "json-formatter", "diff-checker"]
          .map(getToolById)
          .filter((t): t is ToolDefinition => Boolean(t)),
      };
    } catch {
      // Fall through if not valid JSON
    }
  }

  // Base64 check (padded or unpadded >= 12 chars, multiple of 4, no spaces)
  if (
    text.length >= 12 &&
    text.length % 4 === 0 &&
    /^[A-Za-z0-9+/]+={0,2}$/.test(text) &&
    !/^[a-zA-Z]+$/.test(text)
  ) {
    return {
      kindLabel: "Base64 String",
      summary: "Base64-encoded payload detected — decode to text or inspect bytes.",
      category: "developer",
      recommendedTools: ["base64-decoder", "hash-generator", "file-inspector"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  // Color HEX / RGB / OKLCH
  if (/^(#[0-9a-fA-F]{3,8}|rgb\(|hsl\(|oklch\()/i.test(text)) {
    return {
      kindLabel: "Color Value",
      summary: "Color notation detected — convert formats or build a palette.",
      category: "design",
      recommendedTools: ["color-picker", "palette-generator", "contrast-checker"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  // URL / encoded string
  if (/^https?:\/\/\S+/i.test(text) || /%[0-9A-Fa-f]{2}/.test(text)) {
    return {
      kindLabel: "URL / Encoded Text",
      summary: "URL detected — parse query strings, generate QR or decode.",
      category: "developer",
      recommendedTools: ["url-decoder", "url-encoder", "qr-code-generator"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  // SQL
  if (/^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|WITH)\b/i.test(text)) {
    return {
      kindLabel: "SQL Query",
      summary: "SQL statement detected — format or compare queries.",
      category: "developer",
      recommendedTools: ["sql-formatter", "diff-checker"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  // CSV multi-line
  const lines = text.split(/\r?\n/);
  if (lines.length >= 2 && lines[0].includes(",") && lines[1].includes(",")) {
    return {
      kindLabel: `CSV (${lines.length} rows)`,
      summary: "Comma-separated rows detected — inspect, clean or chart.",
      category: "data",
      recommendedTools: ["csv-studio", "csv-analyzer", "csv-cleaner"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  // Markdown
  if (/^#{1,6}\s+|```|\*\*[^*]+\*\*/m.test(text)) {
    return {
      kindLabel: "Markdown",
      summary: "Markdown syntax detected — edit with live preview or clean text.",
      category: "text",
      recommendedTools: ["markdown-editor", "word-counter", "text-cleaner"]
        .map(getToolById)
        .filter((t): t is ToolDefinition => Boolean(t)),
    };
  }

  // Default plain text
  return {
    kindLabel: `Text (${text.length} chars)`,
    summary: "Plain text detected — count words, clean lines, encode or hash.",
    category: "text",
    recommendedTools: ["word-counter", "text-cleaner", "social-char-counter", "hash-generator"]
      .map(getToolById)
      .filter((t): t is ToolDefinition => Boolean(t)),
  };
}
