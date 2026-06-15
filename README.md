# ⚡ DocForge

**Turn long-form text into visual diagrams — instantly.**

**将长文一键转化为可视化图表。**

---

[English](#english) | [中文](#中文)

---

## English

### 🖥️ Desktop App

Download the standalone `.exe` (Windows) / `.dmg` (macOS) / `.AppImage` (Linux) from [Releases](https://github.com/TheSlothFlash/docforge/releases). No browser, no command line — just launch and go.

### ✨ What It Does

Paste your product specs, lecture notes, meeting minutes, or policy documents. DocForge uses **Anthropic Claude AI** to automatically generate four types of diagrams:

| Mode | Description |
|---|---|
| 🧠 **Mind Map** | Hierarchical breakdown of core concepts |
| 🔀 **Flowchart** | Step-by-step, cause-effect, and decision chains |
| 📅 **Timeline** | Chronological events at a glance |
| 🃏 **Knowledge Cards** | Swipeable key-point summaries |

### 📂 Supported Input

- **Plain Text** (`.txt`)
- **Markdown** (`.md`)
- **Word Documents** (`.docx`)

### 📤 Export

Download your diagrams as **SVG**, **PNG**, **Markdown**, or a self-contained **HTML** report.

### 🔧 Tech Stack

- **Frontend**: Next.js 16 + React 19 + Tailwind CSS 4
- **Visualization**: markmap (mind maps) · @xyflow/react + dagre (flowcharts) · react-chrono (timelines) · Swiper (cards)
- **AI**: Anthropic Claude API
- **Desktop**: Electron 42 (standalone `.exe` / `.dmg` / `.AppImage`)
- **Parsing**: mammoth (DOCX) · react-markdown + remark-gfm (Markdown rendering)

### 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run in browser (development)
npm run dev
# → http://localhost:3000

# Run as desktop app (development)
npm run dev:electron

# Build Windows exe
npm run build:desktop
# → dist-electron/DocForge Setup x.x.x.exe
```

### ⚙️ Requirements

- **Node.js** ≥ 18
- An **Anthropic API Key** ([console.anthropic.com](https://console.anthropic.com)) — set it in-app via the 🔑 button, or create a `.env.local`:

```
ANTHROPIC_API_KEY=sk-ant-...
```

---

## 中文

### 🖥️ 桌面软件

从 [Releases](https://github.com/TheSlothFlash/docforge/releases) 下载独立的 `.exe`（Windows）/ `.dmg`（macOS）/ `.AppImage`（Linux）。无需浏览器、无需命令行——打开即用。

### ✨ 功能

粘贴你的产品说明、课程笔记、会议纪要或政策条文，DocForge 借助 **Anthropic Claude AI** 自动生成四种图表：

| 模式 | 说明 |
|---|---|
| 🧠 **思维导图** | 核心概念的层级结构展示 |
| 🔀 **流程图** | 步骤链 / 因果链 / 决策链 |
| 📅 **时间线** | 时间节点与事件一目了然 |
| 🃏 **知识卡片** | 滑动浏览关键要点 |

### 📂 支持的输入格式

- **纯文本**（`.txt`）
- **Markdown**（`.md`）
- **Word 文档**（`.docx`）

### 📤 导出

可将图表导出为 **SVG**、**PNG**、**Markdown** 或独立 **HTML** 报告。

### 🔧 技术栈

- **前端**：Next.js 16 + React 19 + Tailwind CSS 4
- **可视化**：markmap（思维导图）· @xyflow/react + dagre（流程图）· react-chrono（时间线）· Swiper（卡片）
- **AI**：Anthropic Claude API
- **桌面端**：Electron 42（独立 `.exe` / `.dmg` / `.AppImage`）
- **解析**：mammoth（DOCX）· react-markdown + remark-gfm（Markdown 渲染）

### 🚀 快速开始

```bash
# 安装依赖
npm install

# 浏览器开发模式
npm run dev
# → http://localhost:3000

# 桌面应用开发模式
npm run dev:electron

# 构建 Windows exe
npm run build:desktop
# → dist-electron/DocForge Setup x.x.x.exe
```

### ⚙️ 环境要求

- **Node.js** ≥ 18
- **Anthropic API Key**（[console.anthropic.com](https://console.anthropic.com)）——在应用中点击 🔑 按钮设置，或创建 `.env.local`：

```
ANTHROPIC_API_KEY=sk-ant-...
```

---

<p align="center">
  <strong>Powered by Anthropic Claude</strong> · AI 生成内容仅供参考
</p>
