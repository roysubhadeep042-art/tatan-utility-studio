import Link from "next/link";
import {
  TOOLS_REGISTRY,
  getCategoryById,
  allTools,
  type CategoryId,
  type ToolDefinition,
} from "@/data/toolsRegistry";

interface CategoryGuideProfile {
  inputSummary: string;
  engineLabel: string;
  steps: [string, string, string];
  useCases: { title: string; detail: string }[];
  formatAnswer: string;
}

const DEFAULT_GUIDE: CategoryGuideProfile = {
  inputSummary: "Files, structured text payloads, or configuration snippets",
  engineLabel: "Browser Memory & Web APIs",
  steps: [
    "Drop a file or paste your text/data payload directly into the workspace input panel.",
    "Adjust any processing options or parameters and click Run to execute locally in browser memory.",
    "Copy the result to your clipboard or download the generated output file directly to disk.",
  ],
  useCases: [
    {
      title: "Private client work",
      detail: "Handle proprietary payloads or internal drafts without exposing data to remote endpoints.",
    },
    {
      title: "Offline & travel workflows",
      detail: "Run transformations immediately inside installed PWA mode even without network access.",
    },
    {
      title: "Zero-setup debugging",
      detail: "Skip CLI installs or account logins when you need quick formatting, inspection, or conversion.",
    },
    {
      title: "Repeatable exports",
      detail: "Switch inputs rapidly and copy or download clean results with consistent formatting.",
    },
  ],
  formatAnswer:
    "Plain text, structured documents, and common local file formats supported natively by modern browsers.",
};

const CATEGORY_GUIDES: Record<CategoryId, CategoryGuideProfile> = {
  images: {
    inputSummary: "PNG, JPEG, WebP, AVIF, GIF, or SVG visual assets",
    engineLabel: "HTML5 Canvas & Object URL Memory",
    steps: [
      "Drop an image file onto the studio dropzone or click to pick a visual asset from your device.",
      "Tune quality, dimensions, rotation, tonal adjustments, or target output format locally.",
      "Preview the processed image size and download the rendered asset directly from browser memory.",
    ],
    useCases: [
      {
        title: "Web performance optimization",
        detail: "Shrink hero graphics and convert screenshots to WebP or AVIF before shipping builds.",
      },
      {
        title: "Unreleased product assets",
        detail: "Crop, resize, or frame confidential mockups without uploading them to third-party image hosts.",
      },
      {
        title: "Clean metadata exports",
        detail: "Strip camera EXIF details or re-encode pictures into standard dimensions quickly.",
      },
      {
        title: "Social & doc thumbnails",
        detail: "Prepare crisp, appropriately sized raster images directly in a single tab.",
      },
    ],
    formatAnswer:
      "Standard browser-supported image formats including PNG, JPEG, WebP, AVIF, GIF, and SVG.",
  },
  pdf: {
    inputSummary: "Single or multi-file PDF documents and page assets",
    engineLabel: "Client-Side pdf-lib & Memory Buffers",
    steps: [
      "Select or drop one or more PDF files into the local PDF stage.",
      "Choose your document operation (merge, split, inspect, compress, or restructure) inside the workspace.",
      "Run the local processor and download your newly generated PDF without uploading a single byte.",
    ],
    useCases: [
      {
        title: "Contracts & legal packets",
        detail: "Combine signed appendices, split clauses, or prepare PDFs safely on your own machine.",
      },
      {
        title: "Financial & HR records",
        detail: "Process invoices, tax statements, and resumes without leaving sensitive PII on external servers.",
      },
      {
        title: "Submission size limits",
        detail: "Trim or reorganize multi-page scans before uploading to portals with strict MB caps.",
      },
      {
        title: "Academic & technical handouts",
        detail: "Assemble lab reports or extract specific reference chapters instantaneously.",
      },
    ],
    formatAnswer:
      "Standard PDF (.pdf) documents processed in-memory via client-side PDF buffers.",
  },
  data: {
    inputSummary: "CSV, TSV, JSON, YAML, or delimited tabular datasets",
    engineLabel: "PapaParse, js-yaml & Local Workers",
    steps: [
      "Upload a CSV/JSON/YAML file or paste raw structured data into the editor panel.",
      "Run formatting, schema validation, cleaning, or tabular profiling in local memory.",
      "Inspect the summary output and copy or export the transformed dataset.",
    ],
    useCases: [
      {
        title: "Customer & analytics exports",
        detail: "Clean spreadsheet exports containing user emails or revenue figures without cloud upload risk.",
      },
      {
        title: "API payload verification",
        detail: "Pretty-print, minify, or convert JSON and YAML fixtures between formats in seconds.",
      },
      {
        title: "Broken delimiter fixes",
        detail: "Normalize malformed CSV rows and verify column counts before importing into databases.",
      },
      {
        title: "Quick data profiling",
        detail: "Check row counts, headers, and structure before writing ETL or notebook scripts.",
      },
    ],
    formatAnswer:
      "Delimited text (CSV, TSV), JSON objects/arrays, and YAML configuration payloads.",
  },
  developer: {
    inputSummary: "Code snippets, tokens, URLs, diffs, regexes, and encoded payloads",
    engineLabel: "Web Crypto API, diff & Browser JS Runtime",
    steps: [
      "Paste code, encoded strings, timestamps, or query payloads into the input area.",
      "Select the relevant encoding, hashing, formatting, or comparison action.",
      "Verify the decoded or formatted result and copy it directly into your editor or terminal.",
    ],
    useCases: [
      {
        title: "JWT & token debugging",
        detail: "Inspect bearer claims or Base64 secrets locally instead of pasting credentials into public sites.",
      },
      {
        title: "Cryptographic verification",
        detail: "Compute SHA hashes or generate secure strings with the native Web Crypto API.",
      },
      {
        title: "SQL, regex & diff checks",
        detail: "Validate regular expressions, format queries, or compare revisions side by side.",
      },
      {
        title: "URL & webhook encoding",
        detail: "Safely encode or decode query parameters during API integration testing.",
      },
    ],
    formatAnswer:
      "UTF-8 source strings, JSON/SQL snippets, Base64/Hex encodings, JWT tokens, and URLs.",
  },
  text: {
    inputSummary: "Markdown drafts, LaTeX snippets, notes, and raw prose",
    engineLabel: "Client Text Parser & Browser Memory",
    steps: [
      "Paste draft text, Markdown, or structured prose into the workspace editor.",
      "Run cleaning, word/reading statistics, line transformations, or markup formatting.",
      "Copy the polished output or export a clean text file directly to your device.",
    ],
    useCases: [
      {
        title: "Editorial & docs cleanup",
        detail: "Strip stray whitespace, duplicate lines, or smart formatting before publishing.",
      },
      {
        title: "Draft length checks",
        detail: "Verify exact word, sentence, character, and reading-time counts offline.",
      },
      {
        title: "Markdown & technical notes",
        detail: "Author and clean structured documentation without syncing drafts to third-party clouds.",
      },
      {
        title: "Copy-paste normalization",
        detail: "Flatten rich-text artifacts exported from emails or PDFs into clean plain text.",
      },
    ],
    formatAnswer:
      "Plain UTF-8 text, Markdown, LaTeX blocks, and multi-line document extracts.",
  },
  design: {
    inputSummary: "HEX, RGB, HSL, OKLCH color values and CSS design tokens",
    engineLabel: "Browser CSS Color & Layout Engine",
    steps: [
      "Enter a color code, contrast pair, or gradient stop configuration in the workspace.",
      "Preview conversions, token palettes, or layout values immediately in the browser.",
      "Copy production-ready CSS or design token values straight into your stylesheet.",
    ],
    useCases: [
      {
        title: "Design system token authoring",
        detail: "Convert HEX and RGB palettes into modern OKLCH or CSS custom properties.",
      },
      {
        title: "Accessibility contrast QA",
        detail: "Check foreground/background pairs against WCAG AA and AAA legibility thresholds.",
      },
      {
        title: "UI gradient & shadow tuning",
        detail: "Dial in crisp multi-stop gradients or spacing values with instant CSS output.",
      },
      {
        title: "Rapid frontend prototyping",
        detail: "Generate clean CSS snippets without switching out to heavy desktop design apps.",
      },
    ],
    formatAnswer:
      "CSS color notations (HEX, RGB, HSL, OKLCH) and standard stylesheet token strings.",
  },
  security: {
    inputSummary: "Passwords, hashes, JWTs, certificates, or local secrets",
    engineLabel: "Native Web Crypto API (Zero Network Egress)",
    steps: [
      "Configure length, character rules, or paste a token/digest input locally.",
      "Execute cryptographic generation or inspection using browser-native Web Crypto APIs.",
      "Copy generated credentials or verification output without transmitting secrets online.",
    ],
    useCases: [
      {
        title: "Zero-trust password creation",
        detail: "Generate high-entropy credentials using window.crypto randomness directly on device.",
      },
      {
        title: "Checksum & file integrity",
        detail: "Verify SHA-256 or SHA-512 digests locally before deploying releases.",
      },
      {
        title: "Safe token inspection",
        detail: "Audit staging or production JWT claims without leaking tokens to external logs.",
      },
      {
        title: "Environment secret prep",
        detail: "Produce random API salts and hex keys offline inside an isolated browser tab.",
      },
    ],
    formatAnswer:
      "UTF-8 strings, hex/Base64 digests, JWT strings, and client-generated entropy.",
  },
  files: {
    inputSummary: "ZIP archives, local files, and binary/text blobs",
    engineLabel: "JSZip & Client FileReader Buffers",
    steps: [
      "Select one or more local files or ZIP archives in the drop panel.",
      "Inspect file metadata, package bundles, or unpack archive entries in browser memory.",
      "Save the processed file or bundled ZIP archive directly to your downloads folder.",
    ],
    useCases: [
      {
        title: "Client-side archive bundling",
        detail: "Package project deliverables or image sets into a single ZIP without desktop utilities.",
      },
      {
        title: "Archive inspection",
        detail: "Check contents and byte sizes inside a compressed archive before extracting locally.",
      },
      {
        title: "MIME & extension checks",
        detail: "Verify file signatures and byte counts safely in memory.",
      },
      {
        title: "Fast asset handoff",
        detail: "Prepare clean file bundles for teammates even in locked-down browser environments.",
      },
    ],
    formatAnswer:
      "ZIP archives and arbitrary local files read through browser FileReader / ArrayBuffer APIs.",
  },
  career: {
    inputSummary: "Resume sections, work history, skills, and project entries",
    engineLabel: "Client Layout Engine & Local PDF Print/Export",
    steps: [
      "Enter or paste your experience, education, and skills into the structured resume editor.",
      "Review formatting and ATS-friendly section hierarchy directly inside the preview canvas.",
      "Export a crisp, upload-ready PDF straight from your browser with zero account sign-in.",
    ],
    useCases: [
      {
        title: "Confidential job searches",
        detail: "Draft and tailor resumes locally without storing personal contact details on third-party clouds.",
      },
      {
        title: "ATS compliance cleanup",
        detail: "Keep clean single-column structure and readable typography for applicant tracking systems.",
      },
      {
        title: "Role-specific variants",
        detail: "Quickly customize bullet points for frontend, AI, or engineering applications offline.",
      },
      {
        title: "Instant PDF handoff",
        detail: "Generate clean print-ready PDF exports in seconds from any browser tab.",
      },
    ],
    formatAnswer:
      "Structured plain text resume sections and JSON/text profile drafts exported to PDF.",
  },
  utilities: {
    inputSummary: "Numeric values, units, timezones, and everyday calculation inputs",
    engineLabel: "Deterministic Browser JS & Intl APIs",
    steps: [
      "Enter numeric values, unit pairs, or calculation parameters into the workspace controls.",
      "Click Run or adjust inputs to compute exact conversions and formatted breakdowns instantly.",
      "Copy calculated figures or summary outputs cleanly for reports or quick lookups.",
    ],
    useCases: [
      {
        title: "Engineering unit checks",
        detail: "Convert length, mass, temperature, and technical measurements rapidly in one view.",
      },
      {
        title: "Cross-timezone planning",
        detail: "Compare global meeting times and UNIX/ISO timestamps accurately using browser Intl APIs.",
      },
      {
        title: "Offline travel math",
        detail: "Run quick conversions without network dependency when commuting or working remotely.",
      },
      {
        title: "Rapid sanity checks",
        detail: "Verify percentages, ratios, or metrics cleanly without opening spreadsheet software.",
      },
    ],
    formatAnswer:
      "Numbers, measurement unit codes, ISO dates, and plain configuration strings.",
  },
  media: {
    inputSummary: "Browser-playable audio tracks and video files",
    engineLabel: "HTML5 Media Elements, Web Audio & Canvas Capture",
    steps: [
      "Load an audio clip or video file from local disk into the media workspace.",
      "Inspect metadata/streams, set trim markers, or seek to a target frame timestamp.",
      "Extract frames or save trimmed local clips directly to your device.",
    ],
    useCases: [
      {
        title: "Video thumbnail capture",
        detail: "Extract crisp still PNG/JPEG frames from recordings without desktop editing suites.",
      },
      {
        title: "Private recording review",
        detail: "Inspect codecs, duration, and audio tracks of raw footage safely offline.",
      },
      {
        title: "Quick clip trimming",
        detail: "Cut intro/outro silence or isolate snippets directly in browser memory.",
      },
      {
        title: "Podcast & stream prep",
        detail: "Check media properties locally before publishing assets online.",
      },
    ],
    formatAnswer:
      "Browser-supported media formats including MP3, WAV, OGG, MP4, and WebM.",
  },
  business: {
    inputSummary: "Client billing rows, invoice line items, pricing, and margin figures",
    engineLabel: "Client Calculation Engine & Local Document Export",
    steps: [
      "Fill in line items, unit prices, tax rates, or cost/revenue inputs locally.",
      "Calculate totals, profit margins, or formatted invoice/receipt blocks inside the workspace.",
      "Copy formatted summaries or export printable PDFs directly from your browser.",
    ],
    useCases: [
      {
        title: "Private client invoicing",
        detail: "Keep client names, rates, and billing addresses exclusively on your own hardware.",
      },
      {
        title: "Unit economics modeling",
        detail: "Verify markup, gross margin, and break-even thresholds before quoting projects.",
      },
      {
        title: "Freelance receipt prep",
        detail: "Produce clean itemized receipts offline without paid accounting SaaS seats.",
      },
      {
        title: "Quick proposal math",
        detail: "Double-check subtotals and tax breakdowns immediately in a single tab.",
      },
    ],
    formatAnswer:
      "Numeric pricing inputs, currency rates, and structured line-item text fields.",
  },
  social: {
    inputSummary: "Social post captions, hashtags, character counts, and share graphics",
    engineLabel: "Browser Text Layout & Canvas Graphics",
    steps: [
      "Write your post copy or upload a visual asset into the social workspace.",
      "Check platform character thresholds, format spacing/hashtags, or tune share frame dimensions.",
      "Copy polished captions or download formatted post images straight to disk.",
    ],
    useCases: [
      {
        title: "Launch announcement formatting",
        detail: "Verify LinkedIn, X, and Threads character limits before hitting publish.",
      },
      {
        title: "Consistent caption line breaks",
        detail: "Clean spacing and organize hashtag blocks locally without third-party schedulers.",
      },
      {
        title: "Custom OpenGraph & share cards",
        detail: "Crop and style social preview graphics quickly inside browser Canvas memory.",
      },
      {
        title: "Offline content batching",
        detail: "Draft and measure multiple social threads offline while traveling.",
      },
    ],
    formatAnswer:
      "UTF-8 post captions, emoji/hashtag text, and PNG/JPEG/WebP share images.",
  },
};

function getCategoryGuide(category: CategoryId): CategoryGuideProfile {
  return CATEGORY_GUIDES[category] ?? DEFAULT_GUIDE;
}

interface ToolSeoContentProps {
  tool: ToolDefinition;
}

/**
 * Reusable below-the-fold guide rendering Overview, How to Use, Use Cases, FAQs,
 * and sibling category links sourced dynamically from data/toolsRegistry.ts.
 */
export function ToolSeoContent({ tool }: ToolSeoContentProps) {
  const categoryMeta = getCategoryById(tool.category);
  const guide = getCategoryGuide(tool.category);
  const siblingTools = TOOLS_REGISTRY.filter(
    (item) => item.category === tool.category && item.id !== tool.id,
  ).slice(0, 6);

  const faqs = [
    {
      question: `Does ${tool.name} upload my data or files to a server?`,
      answer: `No. ${tool.name} executes 100% locally in your browser using ${guide.engineLabel}. Zero bytes of your input files or text leave your device.`,
    },
    {
      question: `Can I use ${tool.name} offline?`,
      answer: `Yes. Once cached by Tatan Utility Studio's local service worker, ${tool.name} works offline on desktop and installed PWA devices without an active internet connection.`,
    },
    {
      question: `What inputs are supported by ${tool.name}?`,
      answer: `${guide.formatAnswer} Drop files directly into the workspace dropzone or paste payloads into the text editor.`,
    },
    {
      question: `Are there sign-up requirements, watermarks, or usage limits?`,
      answer: `None. Like all ${allTools.length} utilities across ${categoryMeta.label} and Tatan's studio categories, ${tool.name} runs free of sign-ups, watermarks, and artificial daily quotas (bounded only by your browser memory).`,
    },
  ];

  return (
    <section
      aria-labelledby="tool-guide-heading"
      className="mx-auto max-w-[1160px] space-y-6 px-4 pb-16 pt-2 sm:px-6 lg:px-8"
    >
      {/* Overview */}
      <article className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--edge)] bg-[var(--paper)] px-3 py-1 text-[11.5px] font-semibold text-[var(--ink-2)]">
            <span className="h-2 w-2 rounded-full bg-[var(--mint)]" aria-hidden="true" />
            <span>{categoryMeta.heading} · Local Guide</span>
          </span>
          <span className="font-mono text-[11.5px] font-medium text-[var(--ink-3)]">
            Engine: {guide.engineLabel}
          </span>
        </div>

        <h2
          id="tool-guide-heading"
          className="mt-3 font-display text-[22px] font-extrabold tracking-tight text-[var(--ink)] sm:text-[26px]"
        >
          About {tool.name}
        </h2>
        <p className="mt-2 max-w-[75ch] text-[14.5px] leading-relaxed text-[var(--ink-2)]">
          <strong className="font-semibold text-[var(--ink)]">{tool.name}</strong> is part of
          Tatan&apos;s{" "}
          <Link
            href={`/category/${categoryMeta.id}`}
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            {categoryMeta.label} ({categoryMeta.count} tools)
          </Link>{" "}
          collection: {tool.description} {categoryMeta.description}
        </p>

        <dl className="mt-5 grid gap-3 border-t border-[var(--line-soft)] pt-4 text-[13px] sm:grid-cols-3">
          <div className="rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)] px-3.5 py-2.5">
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
              Accepted Inputs
            </dt>
            <dd className="mt-1 font-medium text-[var(--ink)]">{guide.inputSummary}</dd>
          </div>
          <div className="rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)] px-3.5 py-2.5">
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
              Execution Privacy
            </dt>
            <dd className="mt-1 font-medium text-[var(--ink)]">
              100% client-side · Zero server uploads
            </dd>
          </div>
          <div className="rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)] px-3.5 py-2.5">
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
              Category Suite
            </dt>
            <dd className="mt-1 font-medium text-[var(--ink)]">
              #{categoryMeta.number} {categoryMeta.label} ({tool.tag ?? (tool.featured ? "Featured" : "Local Utility")})
            </dd>
          </div>
        </dl>
      </article>

      {/* How to Use & Use Cases */}
      <div className="grid gap-6 lg:grid-cols-12">
        <article className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)] lg:col-span-5">
          <h3 className="font-display text-[18px] font-bold text-[var(--ink)]">
            How to Use {tool.name}
          </h3>
          <ol className="mt-4 space-y-3.5">
            {guide.steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--edge)] bg-[var(--paper)] font-mono text-[11.5px] font-bold text-[var(--accent)]">
                  0{index + 1}
                </span>
                <span className="text-[13.5px] leading-relaxed text-[var(--ink-2)]">{step}</span>
              </li>
            ))}
          </ol>
        </article>

        <article className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)] lg:col-span-7">
          <h3 className="font-display text-[18px] font-bold text-[var(--ink)]">
            Common Use Cases
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {guide.useCases.map((item) => (
              <div
                key={item.title}
                className="rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)] p-3.5"
              >
                <h4 className="text-[13.5px] font-bold text-[var(--ink)]">{item.title}</h4>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-2)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>

      {/* FAQs */}
      <article className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]">
        <h3 className="font-display text-[18px] font-bold text-[var(--ink)]">
          Frequently Asked Questions
        </h3>
        <div className="mt-4 divide-y divide-[var(--line-soft)] rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)]">
          {faqs.map((faq, idx) => (
            <details key={faq.question} open={idx === 0} className="group px-4 py-3.5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[14px] font-semibold text-[var(--ink)]">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-[14px] text-[var(--ink-3)] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-2)]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </article>

      {/* Related tools in the same category */}
      {siblingTools.length > 0 && (
        <aside
          aria-label={`More tools in ${categoryMeta.label}`}
          className="rounded-[var(--r-lg)] border border-[var(--edge)] bg-[var(--surface)] p-6 shadow-[var(--sh-sm)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-[16px] font-bold text-[var(--ink)]">
              More in {categoryMeta.label}
            </h3>
            <Link
              href={`/category/${categoryMeta.id}`}
              className="text-[12.5px] font-semibold text-[var(--accent)] hover:underline"
            >
              View all {categoryMeta.count} tools →
            </Link>
          </div>
          <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {siblingTools.map((rel) => (
              <Link
                key={rel.id}
                href={`/tools/${rel.id}`}
                className="rounded-[var(--r)] border border-[var(--edge)] bg-[var(--paper)] px-3.5 py-2.5 transition-colors hover:border-[var(--accent)]"
              >
                <div className="text-[13px] font-bold text-[var(--ink)]">{rel.name}</div>
                <div className="mt-0.5 truncate text-[12px] text-[var(--ink-3)]">
                  {rel.description}
                </div>
              </Link>
            ))}
          </div>
        </aside>
      )}
    </section>
  );
}
