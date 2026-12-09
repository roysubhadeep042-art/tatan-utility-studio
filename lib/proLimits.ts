export const FREE_MAX_FILES_PER_BATCH = 3;
export const FREE_MAX_FILE_SIZE_MB = 25;
export const FREE_MAX_FILE_SIZE_BYTES = FREE_MAX_FILE_SIZE_MB * 1024 * 1024;

export interface FileLimitViolation {
  kind: "batch" | "size" | "manual";
  message: string;
  fileCount?: number;
  oversizedFileName?: string;
  oversizedFileMb?: string;
}

/**
 * Checks dropped or selected files against Tatan's free-tier limits
 * (single-file usage is free; free batches allow <= 3 files and <= 25 MB per file).
 */
export function checkFreeTierFileLimits(
  files: File[],
  isPro: boolean,
): FileLimitViolation | null {
  if (isPro || files.length === 0) {
    return null;
  }

  if (files.length > FREE_MAX_FILES_PER_BATCH) {
    return {
      kind: "batch",
      fileCount: files.length,
      message: `Free tier supports up to ${FREE_MAX_FILES_PER_BATCH} files per batch (you selected ${files.length}). Single-file tools stay free — upgrade to Tatan Pro for unlimited batch processing.`,
    };
  }

  const oversized = files.find((file) => file.size > FREE_MAX_FILE_SIZE_BYTES);
  if (oversized) {
    const oversizedFileMb = (oversized.size / (1024 * 1024)).toFixed(1);
    return {
      kind: "size",
      oversizedFileName: oversized.name,
      oversizedFileMb,
      message: `"${oversized.name}" is ${oversizedFileMb} MB, exceeding the ${FREE_MAX_FILE_SIZE_MB} MB free-tier file cap. Upgrade to Tatan Pro to process large files locally without limits.`,
    };
  }

  return null;
}
