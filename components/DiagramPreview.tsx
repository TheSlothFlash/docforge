"use client";

// ============================================================
// DocForge — DiagramPreview Component
// Main preview: tabs + diagram views + export
// ============================================================

import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import type { DiagramData } from "@/lib/types";
import type { ViewType } from "./ViewTabs";
import ViewTabs from "./ViewTabs";
import MindMapView from "./MindMapView";
import FlowchartView from "./FlowchartView";
import TimelineView from "./TimelineView";
import CardView from "./CardView";
import ThemeToggle from "./ThemeToggle";

interface DiagramPreviewProps {
  diagram: DiagramData;
  onBack: () => void;
}

export default function DiagramPreview({ diagram, onBack }: DiagramPreviewProps) {
  const [activeView, setActiveView] = useState<ViewType>("mindmap");
  const [isExporting, setIsExporting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleExport = async (format: "png" | "markdown") => {
    if (format === "png") {
      setIsExporting(true);
      try {
        if (contentRef.current) {
          const dataUrl = await toPng(contentRef.current, {
            backgroundColor: "#ffffff",
            pixelRatio: 2,
          });
          const a = globalThis.document.createElement("a");
          a.href = dataUrl;
          a.download = `${diagram.title}-${activeView}.png`;
          a.click();
        }
      } catch {
        alert("截图导出失败，请重试。");
      } finally {
        setIsExporting(false);
      }
    } else {
      // Export Markdown
      let md = `# ${diagram.title}\n\n`;
      md += `## 思维导图\n\n${diagram.mindmap}\n\n`;
      md += `## 流程图节点\n\n`;
      diagram.flowchart.nodes.forEach((n) => {
        md += `- [${n.type}] ${n.id}: ${n.label}\n`;
      });
      md += `\n## 流程图连接\n\n`;
      diagram.flowchart.edges.forEach((e) => {
        md += `- ${e.from} → ${e.to}${e.label ? ` (${e.label})` : ""}\n`;
      });
      md += `\n## 时间线\n\n`;
      diagram.timeline.forEach((e) => {
        md += `- **${e.date}** — ${e.title}: ${e.summary}\n`;
      });
      md += `\n## 知识卡片\n\n`;
      diagram.cards.forEach((c) => {
        md += `- ${c.emoji} **${c.title}**: ${c.content}\n`;
      });

      const blob = new Blob([md], { type: "text/markdown; charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = globalThis.document.createElement("a");
      a.href = url;
      a.download = `${diagram.title.slice(0, 40) || "diagram"}.md`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Top bar */}
      <header className="no-print sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            重新编辑
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleExport("markdown")}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              📝 导出 MD
            </button>
            <button
              onClick={() => handleExport("png")}
              disabled={isExporting}
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {isExporting ? "导出中..." : "📸 截图 PNG"}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 mb-6 tracking-tight">
          {diagram.title}
        </h1>

        {/* View Tabs */}
        <div className="mb-6">
          <ViewTabs active={activeView} onChange={setActiveView} />
        </div>

        {/* Diagram content */}
        <div ref={contentRef}>
          {activeView === "mindmap" && <MindMapView markdown={diagram.mindmap} />}
          {activeView === "flowchart" && <FlowchartView data={diagram.flowchart} />}
          {activeView === "timeline" && <TimelineView events={diagram.timeline} />}
          {activeView === "cards" && <CardView cards={diagram.cards} />}
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-600">
          Generated by <strong>DocForge</strong> &middot; {new Date().toISOString().slice(0, 10)}
        </footer>
      </div>
    </div>
  );
}
