// ============================================================
// DocForge — File Parser (.txt, .md, .docx)
// ============================================================

import type { ParseResult, SupportedFileType } from "./types";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_EXTENSIONS: Record<string, SupportedFileType> = {
  txt: "txt",
  md: "md",
  docx: "docx",
};

/**
 * Parse an uploaded File object and extract its text content.
 */
export async function parseFile(file: File): Promise<ParseResult> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "";
  const fileType = ALLOWED_EXTENSIONS[ext];

  if (!fileType) {
    throw new Error(
      `Unsupported file type ".${ext}". Please upload a .txt, .md, or .docx file.`
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error(`File is too large (${(file.size / 1024 / 1024).toFixed(1)}MB). Maximum size is 5MB.`);
  }

  let text: string;

  switch (fileType) {
    case "txt":
      text = await file.text();
      break;

    case "md":
      text = await file.text();
      break;

    case "docx": {
      // Dynamically import mammoth (client-side only)
      const mammoth = await import("mammoth");
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      text = result.value;

      if (result.messages.length > 0) {
        console.warn("Mammoth parse warnings:", result.messages);
      }
      break;
    }

    default:
      throw new Error(`Unsupported file type: ${fileType}`);
  }

  // Clean up excessive whitespace
  text = text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();

  if (!text) {
    throw new Error("The file appears to be empty. Please check and try again.");
  }

  return { text, fileName: file.name, fileType };
}

/**
 * Check if a file type is supported.
 */
export function isSupportedFile(file: File): boolean {
  const ext = file.name.split(".").pop()?.toLowerCase() || "";
  return ext in ALLOWED_EXTENSIONS;
}

/**
 * Get a human-readable list of supported formats.
 */
export function getSupportedFormats(): string {
  return Object.keys(ALLOWED_EXTENSIONS).join(", ").toUpperCase();
}
