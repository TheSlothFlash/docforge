"use client";

// ============================================================
// DocForge — TextInput Component
// Paste text or upload .txt/.md/.docx files
// ============================================================

import { useState, useRef, useCallback } from "react";
import { parseFile, getSupportedFormats } from "@/lib/parser";

interface TextInputProps {
  onSubmit: (text: string, instructions?: string) => void;
  isLoading: boolean;
  hasContent: boolean;
}

export default function TextInput({ onSubmit, isLoading, hasContent }: TextInputProps) {
  const [text, setText] = useState("");
  const [instructions, setInstructions] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    if (!text.trim()) {
      setError("请输入或上传文本内容。");
      return;
    }
    if (text.trim().length < 50) {
      setError("文本太短，请至少输入50个字符。");
      return;
    }
    setError(null);
    onSubmit(text.trim(), instructions.trim() || undefined);
  };

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    try {
      const result = await parseFile(file);
      setText(result.text);
      setFileName(result.fileName);
    } catch (e) {
      setError(e instanceof Error ? e.message : "文件解析失败。");
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleClear = () => {
    setText("");
    setFileName(null);
    setError(null);
  };

  const charCount = text.length;

  return (
    <div className="w-full space-y-4">
      {/* Text Input Area */}
      <div
        className={`relative rounded-2xl border-2 transition-all ${
          isDragging
            ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
            : error
            ? "border-red-400 dark:border-red-600"
            : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setFileName(null);
            setError(null);
          }}
          placeholder="在此粘贴你的长文...
支持：产品说明 · 课程笔记 · 会议纪要 · 政策条文 · 聊天记录 · 任意长文本

或拖拽上传 .txt / .md / .docx 文件"
          rows={16}
          disabled={isLoading}
          className="w-full resize-y min-h-[300px] p-6 bg-transparent text-base leading-relaxed placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none disabled:opacity-50"
        />

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-6 pb-4">
          <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
            <span>
              {charCount > 0
                ? `${charCount.toLocaleString()} 字符`
                : "等待输入..."}
            </span>
            {fileName && (
              <span className="text-blue-500 font-medium truncate max-w-[200px]">
                📄 {fileName}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
            >
              上传文件
            </button>
            {text && !isLoading && (
              <button
                type="button"
                onClick={handleClear}
                className="px-3 py-1.5 text-xs font-medium rounded-lg text-slate-400 hover:text-red-500 transition-colors"
              >
                清空
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 rounded-lg px-4 py-2.5">
          <span>⚠️</span>
          {error}
        </div>
      )}

      {/* Instructions (optional) */}
      <details className="group">
        <summary className="cursor-pointer text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-400 select-none">
          自定义处理指令（可选）
        </summary>
        <input
          type="text"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder='例如："这是一份产品说明书，请重点突出安全警告和使用步骤"'
          disabled={isLoading}
          className="mt-2 w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50"
        />
      </details>

      {/* Submit Button */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={isLoading || !text.trim()}
        className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-slate-300 disabled:to-slate-400 dark:disabled:from-slate-700 dark:disabled:to-slate-800 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.99]"
      >
        {isLoading ? "AI 正在分析处理中..." : "✨ 生成结构化文档"}
      </button>
    </div>
  );
}
