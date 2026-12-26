import { findCategoryById } from "@/app/category/categories";

// 記事 CTA の主ボタンの種類（Issue #160・GIG 改善案 B）。
// 技術系の記事（プログラミング・マーケティング）は調べ物で来た読者が多いため LINE 登録を主にし、
// それ以外（キャリア・受講生様実績・コラム・カテゴリなし）は無料カウンセリングを主のままにする。
// スクール選びの記事（slug に "school" を含む。例: programming-school-yametoke）は
// プログラミングのカテゴリでも申込み意欲が高いため、無料カウンセリングを主にする（GIG 案Bの区分）。
export type CtaVariant = "line" | "counseling";

const LINE_FIRST_CATEGORY_SLUGS = new Set(["programming", "marketing"]);

export function ctaVariantFor(
  categoryId: string | undefined,
  articleSlug: string
): CtaVariant {
  if (articleSlug.includes("school")) return "counseling";
  const categorySlug = categoryId ? findCategoryById(categoryId)?.slug : undefined;
  return categorySlug && LINE_FIRST_CATEGORY_SLUGS.has(categorySlug)
    ? "line"
    : "counseling";
}

// 技術記事（LINE が主）で使う見出しと説明文。特典の数・名前の正本は LINE 特典の一覧（11個）。
export const LINE_CTA_TITLE = "学習の進め方に迷ったら";
export const LINE_CTA_DESCRIPTION =
  "ショートカットキー42選、JavaScriptおみくじアプリ開発教材など、11の特典をLINEで受け取れます。";
export const LINE_CTA_LABEL = "LINEで特典を受け取る";
