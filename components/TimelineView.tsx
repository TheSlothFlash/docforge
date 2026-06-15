"use client";

// ============================================================
// DocForge — TimelineView Component
// Vertical timeline using custom CSS (no react-chrono for lighter bundle)
// ============================================================

import type { TimelineEvent } from "@/lib/types";

interface TimelineViewProps {
  events: TimelineEvent[];
}

export default function TimelineView({ events }: TimelineViewProps) {
  if (!events || events.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400 dark:text-slate-500">
        暂无时间线数据
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="flex items-center px-4 py-2 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          📅 时间线 — {events.length} 个节点
        </span>
      </div>
      <div className="p-6">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-400 via-indigo-400 to-purple-400" />

          <div className="space-y-8">
            {events.map((event, i) => (
              <div key={i} className="relative flex gap-6 pl-12">
                {/* Dot on the line */}
                <div
                  className={`absolute left-0 w-[38px] h-[38px] rounded-full border-[3px] flex items-center justify-center z-10
                    ${i === 0
                      ? "border-blue-500 bg-blue-100 dark:bg-blue-900/30"
                      : i === events.length - 1
                      ? "border-purple-500 bg-purple-100 dark:bg-purple-900/30"
                      : "border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20"
                    }
                  `}
                >
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {i + 1}
                  </span>
                </div>

                {/* Content card */}
                <div className="flex-1 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                  <span className="inline-block text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded mb-2">
                    {event.date}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">
                    {event.title}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {event.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
