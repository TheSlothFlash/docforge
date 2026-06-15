import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocForge — 长文转可视化图表",
  description:
    "将产品说明、课程笔记、会议纪要等长文本，一键转化为思维导图、流程图、时间线和知识卡片。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        {children}
      </body>
    </html>
  );
}
