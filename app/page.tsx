"use client";

// ============================================================
// DocForge v2 — Main Page
// Input → AI Processing → Diagram Preview (4 views)
// ============================================================

import { useState, useCallback } from "react";
import TextInput from "@/components/TextInput";
import DiagramPreview from "@/components/DiagramPreview";
import LoadingState from "@/components/LoadingState";
import ThemeToggle from "@/components/ThemeToggle";
import ApiKeyModal, { getApiKey, hasApiKey } from "@/components/ApiKeyModal";
import type { DiagramData } from "@/lib/types";

type AppState = "input" | "loading" | "preview";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("input");
  const [diagram, setDiagram] = useState<DiagramData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showApiModal, setShowApiModal] = useState(false);

  const handleSubmit = useCallback(async (text: string, instructions?: string) => {
    setAppState("loading");
    setError(null);

    const apiKey = getApiKey();

    if (!apiKey) {
      setShowApiModal(true);
      setAppState("input");
      setError("请先设置 API Key（点击右上角 🔑 按钮）。");
      return;
    }

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        "X-API-Key": apiKey,
      };

      const res = await fetch("/api/process", {
        method: "POST",
        headers,
        body: JSON.stringify({ text, instructions }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "处理失败，请重试。");
      }

      setDiagram(data.diagram);
      setAppState("preview");
    } catch (e) {
      const message = e instanceof Error ? e.message : "发生未知错误。";
      setError(message);
      setAppState("input");
    }
  }, []);

  const handleBack = useCallback(() => {
    setAppState("input");
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚡</span>
            <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              DocForge
            </h1>
            <span className="hidden sm:inline text-xs text-slate-400 dark:text-slate-500 ml-1">
              长文 → 可视化图表
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowApiModal(true)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-colors ${
                hasApiKey()
                  ? "bg-green-100 dark:bg-green-900/30 hover:bg-green-200 dark:hover:bg-green-900/50"
                  : "bg-amber-100 dark:bg-amber-900/30 hover:bg-amber-200 dark:hover:bg-amber-900/50 animate-pulse"
              }`}
              title={hasApiKey() ? "API Key 已设置" : "点击设置 API Key"}
            >
              🔑
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* API Key Modal */}
      <ApiKeyModal isOpen={showApiModal} onClose={() => setShowApiModal(false)} />

      {/* Content */}
      {appState === "loading" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LoadingState />
        </div>
      )}

      {appState === "preview" && diagram && (
        <DiagramPreview diagram={diagram} onBack={handleBack} />
      )}

      {appState === "input" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-3xl mx-auto">
            {/* Hero */}
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-3 tracking-tight">
                长文一键变图表
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-base max-w-lg mx-auto">
                粘贴你的产品说明、课程笔记、会议纪要或政策条文，
                AI 自动生成 <strong>思维导图</strong>、<strong>流程图</strong>、<strong>时间线</strong> 和 <strong>知识卡片</strong>。
              </p>
            </div>

            {/* Input */}
            <TextInput
              onSubmit={handleSubmit}
              isLoading={false}
              hasContent={false}
            />

            {/* Error */}
            {error && (
              <div className="mt-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30">
                <div className="flex items-start gap-3">
                  <span className="text-lg flex-shrink-0">⚠️</span>
                  <div>
                    <p className="font-medium text-red-800 dark:text-red-300 text-sm">
                      处理失败
                    </p>
                    <p className="text-red-600 dark:text-red-400 text-sm mt-0.5">
                      {error}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Features */}
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { emoji: "🧠", title: "思维导图", desc: "核心概念层级展示" },
                { emoji: "🔀", title: "流程图", desc: "步骤/因果/决策链" },
                { emoji: "📅", title: "时间线", desc: "时间节点一目了然" },
                { emoji: "🃏", title: "知识卡片", desc: "关键要点滑动查看" },
              ].map(({ emoji, title, desc }) => (
                <div
                  key={title}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 text-center"
                >
                  <div className="text-2xl mb-2">{emoji}</div>
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                    {title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {desc}
                  </p>
                </div>
              ))}
            </div>

            <footer className="mt-20 text-center text-xs text-slate-400 dark:text-slate-600">
              Powered by <strong>Anthropic Claude</strong> &middot; 内容由 AI 生成，仅供参考
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
