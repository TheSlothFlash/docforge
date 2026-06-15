// ============================================================
// DocForge v2 — Claude API Integration (Diagram Mode)
// ============================================================

import Anthropic from "@anthropic-ai/sdk";
import type { DiagramData } from "./types";

const SYSTEM_PROMPT = `You are DocForge, an expert at transforming raw text into visual diagrams.

Your task: analyze the user's raw text and produce structured data for FOUR diagram types.

## Output must be valid JSON with these exact keys:

{
  "title": "文档标题",
  "mindmap": "Markdown string",
  "flowchart": { "nodes": [...], "edges": [...] },
  "timeline": [{ "date": "...", "title": "...", "summary": "..." }],
  "cards": [{ "title": "...", "emoji": "...", "content": "..." }]
}

## Rules for each diagram:

### 1. mindmap (思维导图)
- Generate a Markdown string with hierarchical headings (H1, H2, H3, H4 using #, ##, ###, ####)
- H1 = main topic, H2 = major categories, H3 = sub-points, H4 = details
- Keep each heading concise (under 20 characters)
- Include ALL key concepts from the text — be comprehensive
- Example:
  \`\`\`
  # 产品发布计划
  ## 市场调研
  ### 用户画像
  #### 目标人群特征
  ### 竞品分析
  ## 产品开发
  ### 核心功能
  ### 技术架构
  ## 推广策略
  \`\`\`

### 2. flowchart (流程图)
- Extract processes, workflows, decision trees, or cause-effect chains
- nodes: array of { "id": "unique_id", "label": "节点名称", "type": "start"|"process"|"decision"|"end" }
- edges: array of { "from": "node_id", "to": "node_id", "label": "连接说明(可选)" }
- Use descriptive IDs like "开始", "步骤1", "判断1", "结束"
- Connect all nodes logically — every node (except start) must have at least one incoming edge
- Keep labels under 15 characters for readability
- If the text has no clear process flow, create a simplified 3-5 node flow summarizing the main logic

### 3. timeline (时间线)
- Extract all time-related events (dates, milestones, deadlines, historical events)
- Each event: { "date": "2024-03-15 或 3月15日 或 第一季度", "title": "事件标题(简短)", "summary": "一句话描述" }
- Sort chronologically
- If no explicit dates exist, create a logical sequence of key events/steps (numbered)
- Generate at least 2 events if any temporal information exists

### 4. cards (知识卡片)
- Extract 4-8 key takeaways as swipeable knowledge cards
- Each card: { "title": "卡片标题(简短)", "emoji": "匹配的表情符号", "content": "1-3句要点，Markdown格式" }
- Choose emojis that visually represent the content (📊 📝 ⚠️ 💡 🎯 🔧 📅 etc.)
- Cover diverse topics across the text — don't repeat the same point
- Content should be concise and self-contained

## Global rules:
- Match the output language to the input text language
- Be comprehensive but concise — the goal is VISUAL clarity, not long reading
- All text content should be short and scannable

Respond with ONLY valid JSON — no markdown code fences, no other text.`;

/**
 * Calls Claude API to transform raw text into diagram data.
 */
export async function processText(
  text: string,
  instructions?: string,
  apiKeyOverride?: string
): Promise<DiagramData> {
  const apiKey = apiKeyOverride || process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("未配置 API Key。请在设置中填入你的 Anthropic API Key。");
  }

  const anthropic = new Anthropic({ apiKey });

  const userPrompt = instructions
    ? `Custom instructions: ${instructions}\n\n---\n\nText to process:\n\n${text}`
    : `Text to process:\n\n${text}`;

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: userPrompt,
      },
    ],
  });

  const content = response.content.find((block) => block.type === "text");
  if (!content || content.type !== "text") {
    throw new Error("Claude returned an unexpected response format");
  }

  const rawText = content.text.trim();
  let parsed: DiagramData;

  try {
    const jsonStr = rawText
      .replace(/^```(?:json)?\s*\n?/, "")
      .replace(/\n?```\s*$/, "");
    parsed = JSON.parse(jsonStr) as DiagramData;
  } catch {
    throw new Error(
      "Failed to parse AI response. The model did not return valid JSON. Please try again."
    );
  }

  // Validate required fields
  if (
    !parsed.title ||
    typeof parsed.mindmap !== "string" ||
    !parsed.flowchart ||
    !Array.isArray(parsed.flowchart.nodes) ||
    !Array.isArray(parsed.flowchart.edges) ||
    !Array.isArray(parsed.timeline) ||
    !Array.isArray(parsed.cards)
  ) {
    throw new Error(
      "AI response is missing required fields (title, mindmap, flowchart, timeline, cards)."
    );
  }

  return parsed;
}
