"use client";

// ============================================================
// DocForge — CardView Component
// Swipeable knowledge cards using Swiper.js
// ============================================================

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { CardItem } from "@/lib/types";

interface CardViewProps {
  cards: CardItem[];
}

export default function CardView({ cards }: CardViewProps) {
  if (!cards || cards.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400 dark:text-slate-500">
        暂无知识卡片数据
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center px-4 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-t-xl">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          🃏 知识卡片 — 左右滑动查看，共 {cards.length} 张
        </span>
      </div>

      <div className="flex justify-center py-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900/30 dark:to-slate-950 border-x border-b border-slate-200 dark:border-slate-700 rounded-b-xl">
        <div className="w-full max-w-sm">
          <Swiper
            effect="cards"
            grabCursor
            modules={[EffectCards, Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            className="w-full"
            style={{ paddingBottom: "2rem" }}
          >
            {cards.map((card, i) => (
              <SwiperSlide
                key={i}
                className="rounded-2xl overflow-hidden shadow-xl"
                style={{
                  background:
                    i % 4 === 0
                      ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                      : i % 4 === 1
                      ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                      : i % 4 === 2
                      ? "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
                      : "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
                }}
              >
                <div className="p-8 h-full flex flex-col justify-center min-h-[340px]">
                  <div className="text-5xl mb-4">{card.emoji}</div>
                  <h3 className="text-xl font-bold text-white mb-3 drop-shadow-sm">
                    {card.title}
                  </h3>
                  <div className="text-sm text-white/90 leading-relaxed prose-sm prose-invert">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {card.content}
                    </ReactMarkdown>
                  </div>
                  <div className="mt-6 text-xs text-white/50">
                    {i + 1} / {cards.length}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Grid overview below */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {cards.map((card, i) => (
          <div
            key={i}
            className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
          >
            <span className="text-2xl">{card.emoji}</span>
            <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-2 mb-1">
              {card.title}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
              {card.content.replace(/[#*`\[\]]/g, "")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
