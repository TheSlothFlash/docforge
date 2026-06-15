// ============================================================
// DocForge v2 — POST /api/process
// Raw text → Diagram data (mindmap, flowchart, timeline, cards)
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { processText } from "@/lib/claude";
import type { ProcessRequest, ProcessResponse } from "@/lib/types";

const MAX_TEXT_LENGTH = 50000;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ProcessRequest;

    if (!body.text || typeof body.text !== "string") {
      return NextResponse.json<ProcessResponse>(
        { success: false, error: "请提供要处理的文本内容。" },
        { status: 400 }
      );
    }

    const text = body.text.trim();

    if (text.length < 50) {
      return NextResponse.json<ProcessResponse>(
        {
          success: false,
          error: "文本太短（少于50个字符）。请提供更长的内容以获得有意义的结果。",
        },
        { status: 400 }
      );
    }

    if (text.length > MAX_TEXT_LENGTH) {
      return NextResponse.json<ProcessResponse>(
        {
          success: false,
          error: `文本过长（${text.length} 字符）。目前最大支持 ${MAX_TEXT_LENGTH} 字符。`,
        },
        { status: 400 }
      );
    }

    // Accept API key from request header (user-provided) or .env.local (dev fallback)
    const apiKey = request.headers.get("x-api-key") || undefined;

    if (!apiKey && !process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json<ProcessResponse>(
        {
          success: false,
          error: "未配置 API Key。请点击右上角 🔑 按钮设置你的 Anthropic API Key。",
        },
        { status: 400 }
      );
    }

    const diagram = await processText(text, body.instructions, apiKey);

    return NextResponse.json<ProcessResponse>({ success: true, diagram });
  } catch (error) {
    console.error("Process API error:", error);
    const message =
      error instanceof Error ? error.message : "处理文本时发生未知错误。";
    return NextResponse.json<ProcessResponse>(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export const runtime = "nodejs";
