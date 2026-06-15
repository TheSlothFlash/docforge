// ============================================================
// DocForge v2 — POST /api/export
// Generate downloadable content from diagram data
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import type { ExportRequest } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ExportRequest;

    if (!body.diagram) {
      return NextResponse.json(
        { error: "Missing diagram data." },
        { status: 400 }
      );
    }

    const { diagram, format } = body;

    if (format === "markdown") {
      let md = `# ${diagram.title}\n\n`;
      md += `## 思维导图\n\n${diagram.mindmap}\n\n`;
      md += `## 流程图\n\n`;
      diagram.flowchart.nodes.forEach((n) => {
        md += `- [${n.type}] **${n.id}**: ${n.label}\n`;
      });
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

      const safeName = diagram.title.slice(0, 40) || "diagram";
      return new NextResponse(md, {
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Content-Disposition": `attachment; filename="${safeName}.md"`,
        },
      });
    }

    return NextResponse.json(
      { error: `Unsupported format: ${format}` },
      { status: 400 }
    );
  } catch (error) {
    console.error("Export API error:", error);
    return NextResponse.json(
      { error: "Failed to generate export." },
      { status: 500 }
    );
  }
}

export const runtime = "nodejs";
