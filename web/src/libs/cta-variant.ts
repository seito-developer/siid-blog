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
  "AIプログラミングスクールSiiDの公式LINEで、AI活用プログラミング学習の始め方、電子書籍『180日でITエンジニアになる方法』など、11の特典を受け取れます。転職の相談は無料カウンセリングで。";
// 相談が主の記事（本文の中・サイドバー）の説明文。ボタンの文言は1行に収めるため短くし、
// SiiD とは何か・2つのボタンが何かは、この説明文で伝える。
export const COUNSELING_CTA_DESCRIPTION =
  "AIプログラミングスクールSiiDの現役エンジニア＆元人事のプロに、無料カウンセリングで相談できます。公式LINEでは11の特典も受け取れます。";
// 相談が主の記事の記事末カードで、SiiD の紹介文の後ろに足す一文
export const LINE_CTA_SUFFIX = "公式LINEでは11の特典も受け取れます。";
export const LINE_CTA_LABEL = "LINEで特典を受け取る";
