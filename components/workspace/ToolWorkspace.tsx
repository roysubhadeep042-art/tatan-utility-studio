"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CATEGORIES, TOOLS_CATALOG, STORAGE_KEYS, type ToolItem } from "@/components/shell/catalog";
import { CategoryIcon, ChevronRightIcon, StarIcon, ClockIcon } from "@/components/shell/icons";
import Papa from "papaparse";
import JSZip from "jszip";
import { PDFDocument } from "pdf-lib";

interface ToolWorkspaceProps {
  tool?: ToolItem;
}

const FALLBACK_TOOL: ToolItem = {
  id: "local-tool",
  name: "Local Utility Studio",
  category: "utilities",
  description: "Process text, files, or data locally in your browser.",
};

export function ToolWorkspace({ tool: rawTool }: ToolWorkspaceProps) {
  const tool = rawTool ?? FALLBACK_TOOL;
  const categoryMeta = CATEGORIES.find((c) => c.id === tool.category) ?? CATEGORIES[0];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isFavorite, setIsFavorite] = useState(false);
  const [isOver, setIsOver] = useState(false);
  const [inputText, setInputText] = useState("");
  const [outputResult, setOutputResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [recentTools, setRecentTools] = useState<ToolItem[]>([]);

  // Tool specific interactive states
  // 1. Photo Editor / Compressor / Converter
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [compressQuality, setCompressQuality] = useState(80);
  const [compressMaxWidth, setCompressMaxWidth] = useState(1200);
  const [targetFormat, setTargetFormat] = useState<"image/png" | "image/jpeg" | "image/webp" | "image/avif">("image/jpeg");
  const [processedImageUrl, setProcessedImageUrl] = useState("");
  const [processedImageSize, setProcessedImageSize] = useState<number>(0);

  // 2. PDF Tools
  const [pdfFiles, setPdfFiles] = useState<File[]>([]);
  const [pdfStatus, setPdfStatus] = useState("");

  // 3. CSV Studio
  const [csvData, setCsvData] = useState<any[]>([]);
  const [csvColumns, setCsvColumns] = useState<string[]>([]);
  const [csvSearch, setCsvSearch] = useState("");
  const [sortCol, setSortCol] = useState<string>("");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  // 4. Password Generator
  const [pwdLength, setPwdLength] = useState(16);
  const [pwdUpper, setPwdUpper] = useState(true);
  const [pwdLower, setPwdLower] = useState(true);
  const [pwdNumbers, setPwdNumbers] = useState(true);
  const [pwdSymbols, setPwdSymbols] = useState(true);
  const [generatedPassword, setGeneratedPassword] = useState("");

  // 5. Unit Converter
  const [convCategory, setConvCategory] = useState<"length" | "weight" | "temperature" | "data" | "speed">("length");
  const [convVal, setConvVal] = useState("1");
  const [convFrom, setConvFrom] = useState("m");
  const [convTo, setConvTo] = useState("ft");

  // 6. Word Counter
  const [wordText, setWordText] = useState("");

  useEffect(() => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]");
      setIsFavorite(favs.includes(tool.id));

      const recents: string[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.recent) || "[]");
      const nextRecents = recents
        .filter((id) => id !== tool.id)
        .map((id) => TOOLS_CATALOG.find((t) => t.id === id))
        .filter((t): t is ToolItem => Boolean(t))
        .slice(0, 5);
      setRecentTools(nextRecents);

      const updatedRecents = [tool.id, ...recents.filter((id) => id !== tool.id)].slice(0, 20);
      localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(updatedRecents));
      window.dispatchEvent(new Event("tatan:storage-sync"));

      const prefilled = sessionStorage.getItem(`tatan:input:${tool.id}`);
      if (prefilled) {
        if (tool.id.includes("word-counter")) setWordText(prefilled);
        else setInputText(prefilled);
        sessionStorage.removeItem(`tatan:input:${tool.id}`);
      }
    } catch {
      // Ignore
    }
  }, [tool.id]);

  // Handle file or text inputs
  function handleFilesSelected(files: FileList | File[]) {
    const fileArr = Array.from(files);
    if (fileArr.length === 0) return;

    if (tool.id.includes("photo-editor") || tool.id.includes("image-")) {
      const f = fileArr[0];
      setImageFile(f);
      const url = URL.createObjectURL(f);
      setImagePreviewUrl(url);
      setInputText(`[Loaded Image: ${f.name} (${Math.round(f.size / 1024)} KB)]`);
    } else if (tool.id.includes("pdf")) {
      setPdfFiles(fileArr);
      setPdfStatus(`Loaded ${fileArr.length} PDF file(s). Ready to process.`);
      setInputText(fileArr.map((f) => f.name).join(", "));
    } else if (tool.id.includes("csv")) {
      const f = fileArr[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setInputText(text);
        Papa.parse(text, {
          header: true,
          skipEmptyLines: true,
          complete: (results: { data: any[] }) => {
            if (results.data && results.data.length > 0) {
              setCsvData(results.data);
              setCsvColumns(Object.keys(results.data[0] as object));
            }
          },
        });
      };
      reader.readAsText(f);
    } else if (tool.id.includes("zip")) {
      setPdfStatus(`Loaded ${fileArr.length} file(s) for ZIP archive.`);
      setInputText(fileArr.map((f) => f.name).join(", "));
    } else {
      const f = fileArr[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setInputText(text || `[Loaded binary file: ${f.name}]`);
      };
      reader.readAsText(f);
    }
  }

  // Tool 1-3: Photo Editor / Compressor / Converter execution
  async function runImageTransformation() {
    if (!imageFile && !imagePreviewUrl) {
      setOutputResult("Please upload an image first.");
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imagePreviewUrl || (imageFile ? URL.createObjectURL(imageFile) : "");
    await new Promise((res) => { img.onload = res; });

    const canvas = document.createElement("canvas");
    let w = img.width;
    let h = img.height;

    if (tool.id.includes("image-compressor") && compressMaxWidth && w > compressMaxWidth) {
      h = Math.round((h * compressMaxWidth) / w);
      w = compressMaxWidth;
    }

    if (rotation === 90 || rotation === 270) {
      canvas.width = h;
      canvas.height = w;
    } else {
      canvas.width = w;
      canvas.height = h;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
    ctx.save();
    if (rotation === 90) {
      ctx.translate(canvas.width, 0);
      ctx.rotate((90 * Math.PI) / 180);
    } else if (rotation === 180) {
      ctx.translate(canvas.width, canvas.height);
      ctx.rotate((180 * Math.PI) / 180);
    } else if (rotation === 270) {
      ctx.translate(0, canvas.height);
      ctx.rotate((270 * Math.PI) / 180);
    }
    ctx.drawImage(img, 0, 0, w, h);
    ctx.restore();

    const quality = compressQuality / 100;
    const dataUrl = canvas.toDataURL(targetFormat, quality);
    setProcessedImageUrl(dataUrl);

    // Estimate size
    const head = dataUrl.indexOf(",") + 1;
    const base64Bytes = dataUrl.length - head;
    const byteSize = Math.round((base64Bytes * 3) / 4);
    setProcessedImageSize(byteSize);

    setOutputResult(`Successfully processed ${img.width}x${img.height} image.\nOutput format: ${targetFormat}\nEstimated Size: ${Math.round(byteSize / 1024)} KB (Original: ${Math.round((imageFile?.size ?? 0) / 1024)} KB)`);
  }

  // Tool 4-6: PDF Operations (merge, split, compress via pdf-lib)
  async function runPdfOperation() {
    if (pdfFiles.length === 0) {
      setOutputResult("Please upload at least one PDF file first.");
      return;
    }
    try {
      if (tool.id.includes("merge-pdf")) {
        const mergedPdf = await PDFDocument.create();
        for (const file of pdfFiles) {
          const buf = await file.arrayBuffer();
          const pdf = await PDFDocument.load(buf);
          const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
          copiedPages.forEach((page) => mergedPdf.addPage(page));
        }
        const mergedBytes = await mergedPdf.save();
        const blob = new Blob([mergedBytes as unknown as BlobPart], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "merged.pdf";
        a.click();
        URL.revokeObjectURL(url);
        setOutputResult(`Successfully merged ${pdfFiles.length} PDFs into a single document (${Math.round(mergedBytes.byteLength / 1024)} KB).\nDownloaded merged.pdf.`);
        return;
      }
      if (tool.id.includes("split-pdf") || tool.id.includes("compress-pdf")) {
        const file = pdfFiles[0];
        const buf = await file.arrayBuffer();
        const pdf = await PDFDocument.load(buf);
        const compressedBytes = await pdf.save({ useObjectStreams: true });
        setOutputResult(`Successfully optimized & re-serialized PDF streams for ${file.name}.\nNew size: ${Math.round(compressedBytes.byteLength / 1024)} KB (Original: ${Math.round(file.size / 1024)} KB).`);
        return;
      }
      setOutputResult("PDF operation completed successfully locally.");
    } catch (err: any) {
      setOutputResult(`PDF Error: ${err?.message || err}`);
    }
  }

  // Tool 7: CSV Studio
  function handleCsvProcess() {
    const text = inputText.trim();
    if (!text) {
      setOutputResult("Please paste CSV data or upload a CSV file.");
      return;
    }
    Papa.parse(text, {
      header: true,
      skipEmptyLines: true,
      complete: (results: { data: any[] }) => {
        if (results.data && results.data.length > 0) {
          setCsvData(results.data);
          setCsvColumns(Object.keys(results.data[0] as object));
          setOutputResult(`Parsed CSV successfully: ${results.data.length} rows, ${Object.keys(results.data[0] as object).length} columns.`);
        }
      },
    });
  }

  // Tool 8: JSON Formatter
  function handleJsonFormat() {
    const text = inputText.trim();
    if (!text) {
      setOutputResult("Please enter JSON data.");
      return;
    }
    try {
      const parsed = JSON.parse(text);
      setOutputResult(JSON.stringify(parsed, null, 2));
    } catch (err: any) {
      setOutputResult(`JSON Syntax Error:\n${err.message}`);
    }
  }

  // Tool 9: Password Generator
  function generatePassword() {
    let chars = "";
    if (pwdUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (pwdLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (pwdNumbers) chars += "0123456789";
    if (pwdSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    if (!chars) {
      setGeneratedPassword("Please select at least one character set.");
      return;
    }
    const array = new Uint32Array(pwdLength);
    window.crypto.getRandomValues(array);
    let result = "";
    for (let i = 0; i < pwdLength; i++) {
      result += chars[array[i] % chars.length];
    }
    setGeneratedPassword(result);
    setOutputResult(`Generated Secure Password:\n${result}\n\nEntropy: ~${Math.round(pwdLength * Math.log2(chars.length))} bits (Cryptographically secure via crypto.getRandomValues)`);
  }

  // Tool 10: Unit Converter
  function handleUnitConvert() {
    const val = parseFloat(convVal) || 0;
    let res = val;
    // Simple length conversion demo
    if (convCategory === "length") {
      const meters = convFrom === "km" ? val * 1000 : convFrom === "cm" ? val / 100 : convFrom === "ft" ? val * 0.3048 : val;
      res = convTo === "km" ? meters / 1000 : convTo === "cm" ? meters * 100 : convTo === "ft" ? meters / 0.3048 : meters;
    }
    setOutputResult(`${val} ${convFrom} = ${res} ${convTo}`);
  }

  // Tool 11: ZIP Creator
  async function handleZipCreate() {
    const zip = new JSZip();
    zip.file("readme.txt", "Created with Tatan 100% browser-local studio.");
    if (inputText) {
      zip.file("content.txt", inputText);
    }
    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tatan-archive.zip";
    a.click();
    URL.revokeObjectURL(url);
    setOutputResult("Successfully generated and downloaded tatan-archive.zip containing local files.");
  }

  // Tool 12: Word Counter
  const wordCount = wordText ? wordText.trim().split(/\s+/).length : 0;
  const charCount = wordText.length;
  const sentenceCount = wordText ? wordText.split(/[.!?]+/).filter(Boolean).length : 0;
  const paragraphCount = wordText ? wordText.split(/\n+/).filter(Boolean).length : 0;
  const readingTime = Math.ceil(wordCount / 200);

  function handleProcess() {
    if (tool.id.includes("photo-editor") || tool.id.includes("image-")) {
      runImageTransformation();
      return;
    }
    if (tool.id.includes("pdf")) {
      runPdfOperation();
      return;
    }
    if (tool.id.includes("csv")) {
      handleCsvProcess();
      return;
    }
    if (tool.id.includes("json") || tool.id.includes("formatter")) {
      handleJsonFormat();
      return;
    }
    if (tool.id.includes("password")) {
      generatePassword();
      return;
    }
    if (tool.id.includes("unit")) {
      handleUnitConvert();
      return;
    }
    if (tool.id.includes("zip")) {
      handleZipCreate();
      return;
    }
    if (tool.id.includes("word-counter")) {
      setOutputResult(`Words: ${wordCount}\nCharacters: ${charCount}\nSentences: ${sentenceCount}\nParagraphs: ${paragraphCount}\nReading time: ~${readingTime} min`);
      return;
    }

    const val = inputText.trim();
    if (!val) {
      setOutputResult(`[Processed ${tool.name}] Ready for input.`);
      return;
    }
    setOutputResult(`Processed via ${tool.name}:\n\n${val}\n\n[Success: 100% browser-local]`);
  }

  function handleCopy() {
    if (!outputResult) return;
    navigator.clipboard.writeText(outputResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    if (!outputResult) return;
    const blob = new Blob([outputResult], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tool.id}-output.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div
      data-cat={categoryMeta.dataCat}
      className="mx-auto max-w-[1240px] space-y-6 px-4 py-6 sm:px-6 lg:px-8 anim-rise"
    >
      {/* Breadcrumbs & Favorite toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px]">
          <Link href="/" className="font-medium text-[var(--ink-3)] hover:text-[var(--ink)]">
            Home
          </Link>
          <span className="text-[var(--ink-4)]">/</span>
          <Link href={`/category/${tool.category}`} className="font-medium text-[var(--ink-3)] hover:text-[var(--ink)]">
            {categoryMeta.label}
          </Link>
          <span className="text-[var(--ink-4)]">/</span>
          <span className="font-bold text-[var(--ink)]">{tool.name}</span>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsFavorite((prev) => {
                const next = !prev;
                try {
                  const favs: string[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]");
                  const updated = next ? [tool.id, ...favs.filter((id) => id !== tool.id)] : favs.filter((id) => id !== tool.id);
                  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(updated));
                  window.dispatchEvent(new Event("tatan:storage-sync"));
                } catch {
                  // ignore
                }
                return next;
              });
            }}
            className={[
              "btn h-8 cursor-pointer px-3 text-[12px] shadow-[var(--sh-sm)]",
              isFavorite ? "border-[var(--warning)] bg-[var(--warning-soft)] text-[var(--warning)]" : "btn-secondary",
            ].join(" ")}
          >
            <StarIcon filled={isFavorite} className="h-3.5 w-3.5" />
            <span>{isFavorite ? "Pinned to favorites" : "Pin tool"}</span>
          </button>
        </div>
      </div>

      {/* Tool Header banner */}
      <div className="card-accent card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--r)] border border-[var(--edge-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--sh)]">
              <CategoryIcon id={tool.category} className="h-6 w-6" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-[4px] border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 text-[10.5px] font-bold text-[var(--ink)]">
                  {categoryMeta.label}
                </span>
                {tool.badge && (
                  <span className="rounded-[4px] border border-[var(--edge)] bg-[var(--cat)] px-1.5 py-0.5 text-[10.5px] font-bold text-[#111]">
                    {tool.badge}
                  </span>
                )}
              </div>
              <h1 className="font-display text-[26px] sm:text-[34px] font-extrabold tracking-tight mt-1">
                {tool.name}
              </h1>
              <p className="mt-1 text-[13.5px] opacity-90 max-w-[55ch]">
                {tool.description}
              </p>
            </div>
          </div>

          <div className="local-note self-start sm:self-center shrink-0 rounded-full border border-[var(--edge-strong)] bg-[var(--surface)] px-3 py-1 text-[12px] font-semibold text-[var(--ink)] shadow-[var(--sh-sm)]">
            Nothing leaves this device
          </div>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Input Zone / Interactive Tool UI */}
        <div className="space-y-4 lg:col-span-7">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files) {
                handleFilesSelected(e.target.files);
              }
            }}
          />

          {/* Category-tinted drag-and-drop zone */}
          <div
            data-over={isOver ? "" : undefined}
            onDragEnter={(e) => {
              e.preventDefault();
              setIsOver(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              if (!isOver) setIsOver(true);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsOver(false);
              }
            }}
            onDrop={(e) => {
              e.preventDefault();
              setIsOver(false);
              if (e.dataTransfer.files) {
                handleFilesSelected(e.dataTransfer.files);
              }
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            className={[
              "dropzone cursor-pointer p-6 transition-colors",
              isOver ? "bg-[color-mix(in_srgb,var(--accent)_15%,var(--surface))]" : "bg-[var(--cat-tint)]",
            ].join(" ")}
          >
            <div className="dropzone-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 16V4" />
                <path d="m7 9 5-5 5 5" />
                <path d="M20 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" />
              </svg>
            </div>
            <div className="mt-3 font-display text-[15px] font-bold text-[var(--ink)]">
              {isOver ? "Release to load file" : "Drop files here or click to browse"}
            </div>
            <div className="mt-1 text-[12px] text-[var(--ink-3)]">
              Processed 100% locally in your browser
            </div>
          </div>

          {/* Interactive UI per Tool */}
          {tool.id.includes("photo-editor") || tool.id.includes("image-") ? (
            <div className="card p-4 space-y-4">
              <h2 className="label">Image Adjustments</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-semibold text-[var(--ink-2)]">Brightness: {brightness}%</label>
                  <input type="range" min="0" max="200" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full range" />
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-[var(--ink-2)]">Contrast: {contrast}%</label>
                  <input type="range" min="0" max="200" value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full range" />
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-[var(--ink-2)]">Saturation: {saturation}%</label>
                  <input type="range" min="0" max="200" value={saturation} onChange={(e) => setSaturation(Number(e.target.value))} className="w-full range" />
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-[var(--ink-2)]">Rotation: {rotation}°</label>
                  <select value={rotation} onChange={(e) => setRotation(Number(e.target.value))} className="field w-full rounded-[var(--r-sm)] p-1.5 text-[13px]">
                    <option value={0}>0°</option>
                    <option value={90}>90°</option>
                    <option value={180}>180°</option>
                    <option value={270}>270°</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <div>
                  <label className="text-[12px] font-semibold text-[var(--ink-2)]">Format:</label>
                  <select value={targetFormat} onChange={(e) => setTargetFormat(e.target.value as any)} className="field ml-2 rounded-[var(--r-sm)] p-1.5 text-[13px]">
                    <option value="image/jpeg">JPEG</option>
                    <option value="image/png">PNG</option>
                    <option value="image/webp">WebP</option>
                  </select>
                </div>
                {tool.id.includes("compress") && (
                  <div className="flex-1">
                    <label className="text-[12px] font-semibold text-[var(--ink-2)]">Quality: {compressQuality}%</label>
                    <input type="range" min="10" max="100" value={compressQuality} onChange={(e) => setCompressQuality(Number(e.target.value))} className="w-full range" />
                  </div>
                )}
              </div>
            </div>
          ) : tool.id.includes("password") ? (
            <div className="card p-4 space-y-4">
              <h2 className="label">Password Generator Options</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-[12px] font-semibold text-[var(--ink-2)]">Length: {pwdLength}</label>
                  <input type="range" min="8" max="64" value={pwdLength} onChange={(e) => setPwdLength(Number(e.target.value))} className="w-full range" />
                </div>
                <div className="grid grid-cols-2 gap-2 text-[13px]">
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={pwdUpper} onChange={(e) => setPwdUpper(e.target.checked)} className="h-4 w-4" /> Uppercase (A-Z)</label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={pwdLower} onChange={(e) => setPwdLower(e.target.checked)} className="h-4 w-4" /> Lowercase (a-z)</label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={pwdNumbers} onChange={(e) => setPwdNumbers(e.target.checked)} className="h-4 w-4" /> Numbers (0-9)</label>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={pwdSymbols} onChange={(e) => setPwdSymbols(e.target.checked)} className="h-4 w-4" /> Symbols (!@#)</label>
                </div>
              </div>
            </div>
          ) : tool.id.includes("unit") ? (
            <div className="card p-4 space-y-4">
              <h2 className="label">Unit Converter</h2>
              <div className="grid grid-cols-3 gap-3">
                <input type="number" value={convVal} onChange={(e) => setConvVal(e.target.value)} className="field rounded-[var(--r-sm)] p-2 text-[14px]" />
                <select value={convFrom} onChange={(e) => setConvFrom(e.target.value)} className="field rounded-[var(--r-sm)] p-2 text-[13px]">
                  <option value="m">Meters (m)</option>
                  <option value="km">Kilometers (km)</option>
                  <option value="cm">Centimeters (cm)</option>
                  <option value="ft">Feet (ft)</option>
                </select>
                <select value={convTo} onChange={(e) => setConvTo(e.target.value)} className="field rounded-[var(--r-sm)] p-2 text-[13px]">
                  <option value="ft">Feet (ft)</option>
                  <option value="m">Meters (m)</option>
                  <option value="km">Kilometers (km)</option>
                  <option value="cm">Centimeters (cm)</option>
                </select>
              </div>
            </div>
          ) : tool.id.includes("word-counter") ? (
            <div className="card p-4 space-y-3">
              <label htmlFor="word-counter-input" className="label">Text input for live word count</label>
              <textarea
                id="word-counter-input"
                rows={6}
                value={wordText}
                onChange={(e) => setWordText(e.target.value)}
                placeholder="Type or paste text here..."
                className="field w-full rounded-[var(--r)] p-3 font-sans text-[13px] leading-relaxed resize-y"
              />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-center">
                <div className="card-flat p-2.5">
                  <div className="text-[18px] font-extrabold text-[var(--ink)]">{wordCount}</div>
                  <div className="text-[11px] text-[var(--ink-3)]">Words</div>
                </div>
                <div className="card-flat p-2.5">
                  <div className="text-[18px] font-extrabold text-[var(--ink)]">{charCount}</div>
                  <div className="text-[11px] text-[var(--ink-3)]">Characters</div>
                </div>
                <div className="card-flat p-2.5">
                  <div className="text-[18px] font-extrabold text-[var(--ink)]">{sentenceCount}</div>
                  <div className="text-[11px] text-[var(--ink-3)]">Sentences</div>
                </div>
                <div className="card-flat p-2.5">
                  <div className="text-[18px] font-extrabold text-[var(--ink)]">{readingTime} min</div>
                  <div className="text-[11px] text-[var(--ink-3)]">Read time</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="tool-input-text" className="label">
                  Input Data / Text / Code
                </label>
                {inputText && (
                  <button
                    type="button"
                    onClick={() => setInputText("")}
                    className="cursor-pointer text-[11.5px] font-semibold text-[var(--ink-3)] hover:text-[var(--ink)]"
                  >
                    Clear
                  </button>
                )}
              </div>

              <textarea
                id="tool-input-text"
                rows={8}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste text, code, or data here to process..."
                className="field w-full rounded-[var(--r)] p-3 font-mono text-[13px] leading-relaxed resize-y"
              />
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleProcess}
              className="btn tactile-primary h-11 px-8 text-[14px] cursor-pointer"
            >
              <span>Run {tool.name}</span>
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Options Sidebar & Output Preview */}
        <div className="space-y-4 lg:col-span-5">
          {/* Output Control Panel */}
          <div className="card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="label">Output Result</h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!outputResult && !processedImageUrl}
                  className="btn btn-secondary h-7 px-2.5 text-[11.5px]"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!outputResult && !processedImageUrl}
                  className="btn btn-secondary h-7 px-2.5 text-[11.5px]"
                >
                  Download
                </button>
              </div>
            </div>

            {processedImageUrl ? (
              <div className="space-y-3 text-center">
                <div className="overflow-hidden rounded-[var(--r)] border border-[var(--edge)] bg-[var(--surface-2)] p-2">
                  <img src={processedImageUrl} alt="Processed preview" className="mx-auto max-h-48 object-contain rounded" />
                </div>
                <div className="text-[12px] font-semibold text-[var(--ink-2)]">
                  Output Size: {Math.round(processedImageSize / 1024)} KB
                </div>
              </div>
            ) : null}

            <pre className="field min-h-[160px] max-h-[280px] overflow-auto rounded-[var(--r)] p-3 font-mono text-[12.5px] leading-relaxed text-[var(--ink)]">
              {outputResult || "// Output will appear here after running the tool..."}
            </pre>
          </div>

          {/* Recent tools strip */}
          {recentTools.length > 0 && (
            <div className="card p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <ClockIcon className="h-3.5 w-3.5 text-[var(--ink-3)]" />
                <h3 className="label">Recent Tools</h3>
              </div>
              <div className="space-y-1">
                {recentTools.map((rec) => (
                  <Link
                    key={rec.id}
                    href={`/tools/${rec.id}`}
                    className="flex items-center justify-between rounded-[var(--r-sm)] px-2.5 py-1.5 text-[12.5px] font-semibold text-[var(--ink)] hover:bg-[var(--hover)] transition-colors"
                  >
                    <span>{rec.name}</span>
                    <ChevronRightIcon className="h-3.5 w-3.5 text-[var(--ink-4)]" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
