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

export const CATEGORIES: CategoryDef[] = [
  {
    id: "images",
    dataCat: "images",
    label: "Images",
    count: 99,
    description: "Edit, convert, optimize and transform images locally.",
  },
  {
    id: "pdf",
    dataCat: "pdf",
    label: "PDF",
    count: 62,
    description: "Work with PDFs privately. Merge, split, organize, sign and convert.",
  },
  {
    id: "data",
    dataCat: "data",
    label: "Data",
    count: 38,
    description: "Explore, clean, chart and convert CSV and JSON.",
  },
  {
    id: "developer",
    dataCat: "developer",
    label: "Developer",
    count: 134,
    description: "Formatters, encoders, regex, JWT, diff and code utilities.",
  },
  {
    id: "text",
    dataCat: "text",
    label: "Text",
    count: 69,
    description: "Write, clean, count and transform text.",
  },
  {
    id: "design",
    dataCat: "design",
    label: "Design",
    count: 45,
    description: "Colors, gradients, contrast, typography and CSS tools.",
  },
  {
    id: "career",
    dataCat: "images",
    label: "Career",
    count: 1,
    description: "Resume and career utilities.",
  },
  {
    id: "files",
    dataCat: "files",
    label: "Files",
    count: 17,
    description: "Inspect, archive, rename, compare and analyze files.",
  },
  {
    id: "utilities",
    dataCat: "utilities",
    label: "Utilities",
    count: 91,
    description: "Unit converters and everyday calculators.",
  },
  {
    id: "security",
    dataCat: "security",
    label: "Security",
    count: 36,
    description: "Passwords, secret keys, hashes and EXIF privacy tools.",
  },
  {
    id: "media",
    dataCat: "media",
    label: "Media",
    count: 41,
    description: "Inspect and trim audio, extract video frames, make GIFs.",
  },
  {
    id: "business",
    dataCat: "business",
    label: "Business",
    count: 32,
    description: "Invoices, receipts, quotes and business calculators.",
  },
  {
    id: "social",
    dataCat: "social",
    label: "Social",
    count: 33,
    description: "Post images, captions, hashtags and character limits.",
  },
];

export const TOOLS_CATALOG: ToolItem[] = [
  { id: "photo-editor", name: "Photo Editor", category: "images", description: "Crop, adjust, filter, annotate and layer photos", badge: "Featured" },
  { id: "screenshot-studio", name: "Screenshot Studio", category: "images", description: "Frame screenshots with backgrounds, shadows and annotations", badge: "Featured" },
  { id: "image-compressor", name: "Image Compressor", category: "images", description: "Make images smaller with a live quality preview", badge: "Featured" },
  { id: "image-converter", name: "Image Converter", category: "images", description: "Convert between PNG, JPEG, WebP and AVIF" },
  { id: "image-resizer", name: "Image Resizer", category: "images", description: "Resize by pixels or percentage locally" },
  { id: "pdf-editor", name: "PDF Editor", category: "pdf", description: "Add text, images and signatures, fill forms and redact PDFs", badge: "Featured" },
  { id: "pdf-studio", name: "PDF Studio", category: "pdf", description: "Organize, annotate, sign and watermark in one workspace", badge: "Featured" },
  { id: "compress-pdf", name: "Compress PDF", category: "pdf", description: "Reduce PDF file size locally", badge: "Featured" },
  { id: "merge-pdf", name: "Merge PDF", category: "pdf", description: "Combine multiple PDFs into a single file" },
  { id: "split-pdf", name: "Split PDF", category: "pdf", description: "Split by ranges, every page or every N pages" },
  { id: "csv-studio", name: "CSV Studio", category: "data", description: "Explore, profile, clean, chart and export tabular data", badge: "Featured" },
  { id: "json-studio", name: "JSON Studio", category: "data", description: "Format, validate, explore and convert JSON", badge: "Featured" },
  { id: "csv-cleaner", name: "CSV Cleaner", category: "data", description: "Trim, dedupe, rename, split and normalize columns" },
  { id: "json-formatter", name: "JSON Formatter", category: "developer", description: "Pretty-print, minify, sort keys and validate JSON" },
  { id: "regex-tester", name: "Regex Tester", category: "developer", description: "Test regular expressions with live match highlights" },
  { id: "jwt-inspector", name: "Token Inspector", category: "developer", description: "Check a JWT's claims and expiry locally" },
  { id: "markdown-editor", name: "Markdown Editor", category: "text", description: "Write Markdown with a live, sanitized preview", badge: "Featured" },
  { id: "latex-editor", name: "LaTeX Editor", category: "text", description: "Write LaTeX and compile real PDFs in your browser", badge: "Featured" },
  { id: "text-cleaner", name: "Text Cleaner", category: "text", description: "Trim, dedupe, sort and clean up messy text", badge: "Featured" },
  { id: "word-counter", name: "Word Counter", category: "text", description: "Count words, characters, sentences and reading time" },
  { id: "color-converter", name: "Color Converter", category: "design", description: "Pick and convert HEX, RGB, HSL, HSV and OKLCH" },
  { id: "gradient-generator", name: "Gradient Generator", category: "design", description: "Linear, radial and conic CSS gradients" },
  { id: "font-pairing", name: "Font Pairing", category: "design", description: "Try heading and body font combinations" },
  { id: "resume-builder", name: "Resume Builder", category: "career", description: "Clean local resume builder with instant PDF export" },
  { id: "file-inspector", name: "File Inspector", category: "files", description: "Type, signature, metadata and hex for any file" },
  { id: "zip-extractor", name: "ZIP Extractor", category: "files", description: "Browse a ZIP and extract selected files" },
  { id: "zip-creator", name: "ZIP Creator", category: "files", description: "Bundle files and folders into a ZIP" },
  { id: "unit-converter", name: "Unit Converter", category: "utilities", description: "Length, mass, temperature, data, speed and more" },
  { id: "qr-generator", name: "QR Code Generator", category: "utilities", description: "Links, text, Wi-Fi, contacts as PNG or SVG" },
  { id: "scientific-calculator", name: "Scientific Calculator", category: "utilities", description: "Trig, logs, powers, roots, factorials and history" },
  { id: "password-generator", name: "Password Generator", category: "security", description: "Cryptographically random passwords locally" },
  { id: "exif-viewer", name: "EXIF Viewer", category: "security", description: "See exactly what metadata your photos reveal" },
  { id: "exif-remover", name: "EXIF Remover", category: "security", description: "Remove location and camera data from photos" },
  { id: "audio-inspector", name: "Audio Inspector", category: "media", description: "Format, duration, sample rate, tags and waveform", badge: "Featured" },
  { id: "audio-trimmer", name: "Audio Trimmer", category: "media", description: "Cut a section of audio and save it as WAV", badge: "Featured" },
  { id: "video-frame-extractor", name: "Video Frame Extractor", category: "media", description: "Save frames at any time or interval as images", badge: "Featured" },
  { id: "invoice-generator", name: "Invoice Generator", category: "business", description: "Professional invoices saved as PDF", badge: "Featured" },
  { id: "receipt-generator", name: "Receipt Generator", category: "business", description: "Payment receipts as printable PDFs", badge: "Featured" },
  { id: "social-image-maker", name: "Social Image Maker", category: "social", description: "Post images for every platform, photo and headline", badge: "Featured" },
  { id: "social-char-counter", name: "Social Character Counter", category: "social", description: "Live limits for X, Instagram, LinkedIn and TikTok", badge: "Featured" },
];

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
