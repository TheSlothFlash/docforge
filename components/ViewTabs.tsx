"use client";

// ============================================================
// DocForge — ViewTabs Component
// Tab bar for switching between the four diagram views
// ============================================================

export type ViewType = "mindmap" | "flowchart" | "timeline" | "cards";

const TABS: { id: ViewType; emoji: string; label: string }[] = [
  { id: "mindmap", emoji: "🧠", label: "思维导图" },
  { id: "flowchart", emoji: "🔀", label: "流程图" },
  { id: "timeline", emoji: "📅", label: "时间线" },
  { id: "cards", emoji: "🃏", label: "知识卡片" },
];

interface ViewTabsProps {
  active: ViewType;
  onChange: (view: ViewType) => void;
}

export default function ViewTabs({ active, onChange }: ViewTabsProps) {
  return (
    <div className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 w-fit">
      {TABS.map(({ id, emoji, label }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            active === id
              ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          <span className="text-base">{emoji}</span>
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
