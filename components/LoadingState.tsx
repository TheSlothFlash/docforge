"use client";

// ============================================================
// DocForge — LoadingState Component
// Skeleton / animation shown while AI processes text
// ============================================================

export default function LoadingState() {
  return (
    <div className="w-full max-w-3xl mx-auto py-12 animate-pulse">
      {/* Title skeleton */}
      <div className="h-9 bg-slate-200 dark:bg-slate-800 rounded-lg w-2/3 mb-6" />

      {/* Summary skeleton */}
      <div className="space-y-2.5 mb-10 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800">
        <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-full" />
        <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-11/12" />
        <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-4/5" />
      </div>

      {/* TOC skeleton */}
      <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 mb-10">
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-16 mb-4" />
        <div className="space-y-2">
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/5 ml-4" />
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/3 ml-4" />
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-3/5" />
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/5 ml-4" />
        </div>
      </div>

      {/* Section skeletons */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="mb-8">
          <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-1/3 mb-4" />
          <div className="space-y-2">
            <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full" />
            <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full" />
            <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
          </div>
        </div>
      ))}

      {/* Status text */}
      <div className="flex items-center justify-center gap-3 mt-8 text-sm text-slate-400 dark:text-slate-500">
        <div className="flex gap-1">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "150ms" }} />
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
        AI 正在分析文本结构，生成章节、摘要和 FAQ...
      </div>
    </div>
  );
}
