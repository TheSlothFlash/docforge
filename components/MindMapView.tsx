"use client";

// ============================================================
// DocForge — MindMapView Component
// Renders Markdown as interactive mind map using markmap
// ============================================================

import { useEffect, useRef } from "react";
import { Transformer } from "markmap-lib";
import { Markmap } from "markmap-view";

interface MindMapViewProps {
  markdown: string;
}

export default function MindMapView({ markdown }: MindMapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || !markdown.trim()) return;

    const transformer = new Transformer();

    // 1. Parse Markdown → markmap node tree
    const { root } = transformer.transform(markdown);

    // 2. Render into SVG
    if (svgRef.current) {
      svgRef.current.remove();
    }

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.style.display = "block";
    containerRef.current.appendChild(svg);
    svgRef.current = svg;

    const mm = Markmap.create(svg, {
      autoFit: true,
      duration: 500,
      maxWidth: 260,
      paddingX: 16,
      spacingVertical: 8,
    });

    mm.setData(root);
    mm.fit();

    return () => {
      if (svgRef.current) {
        svgRef.current.remove();
        svgRef.current = null;
      }
    };
  }, [markdown]);

  if (!markdown || !markdown.trim()) {
    return (
      <div className="flex items-center justify-center h-96 text-slate-400 dark:text-slate-500">
        暂无思维导图数据
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          🧠 思维导图 — 点击节点可折叠/展开，滚轮缩放
        </span>
      </div>
      <div
        ref={containerRef}
        className="w-full"
        style={{ height: "500px" }}
      />
    </div>
  );
}
