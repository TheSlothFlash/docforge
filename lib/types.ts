// ============================================================
// DocForge v2 — Diagram-focused Type Definitions
// ============================================================

/** A single node in the flowchart */
export interface FlowNode {
  id: string;
  label: string;
  /** "start" | "process" | "decision" | "end" */
  type: "start" | "process" | "decision" | "end";
}

/** An edge/connection in the flowchart */
export interface FlowEdge {
  from: string;
  to: string;
  label?: string;
}

/** Flowchart data structure */
export interface FlowchartData {
  nodes: FlowNode[];
  edges: FlowEdge[];
}

/** A single event in the timeline */
export interface TimelineEvent {
  date: string;
  title: string;
  summary: string;
}

/** A knowledge card */
export interface CardItem {
  title: string;
  emoji: string;
  content: string; // Markdown
}

/** The complete diagram data returned by AI */
export interface DiagramData {
  title: string;
  /** Mind map as Markdown with hierarchical headings (H1-H4) */
  mindmap: string;
  /** Flowchart with nodes and edges */
  flowchart: FlowchartData;
  /** Timeline events sorted chronologically */
  timeline: TimelineEvent[];
  /** Knowledge cards for swipeable summary */
  cards: CardItem[];
}

/** Input to /api/process */
export interface ProcessRequest {
  text: string;
  instructions?: string;
}

/** Response from /api/process */
export interface ProcessResponse {
  success: boolean;
  diagram?: DiagramData;
  error?: string;
}

/** Export format options */
export type ExportFormat = "svg" | "png" | "markdown" | "html";

/** Input to /api/export */
export interface ExportRequest {
  diagram: DiagramData;
  format: ExportFormat;
  theme?: "light" | "dark";
}

/** Supported file types */
export type SupportedFileType = "txt" | "md" | "docx";

/** Result from lib/parser */
export interface ParseResult {
  text: string;
  fileName: string;
  fileType: SupportedFileType;
}
