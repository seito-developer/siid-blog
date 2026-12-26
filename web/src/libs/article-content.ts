import { sanitizeArticleHtml } from "@/components/article-body/sanitize-article-html";

// 記事本文の後処理（Issue #67 / #69）。サーバーサイド専用。
//
// XSS 対策の絶対要件（#67）: 見出しへの id 付与は必ずサニタイズ「後」に行う。
// sanitizeArticleHtml を通した安全な HTML に対し、本文テキストからは導出しない
// 自前生成の英数字 id（toc-N）を付けるだけなので、サニタイズの安全性を損なわない。

export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type ArticleContent = {
  // 目次生成用の見出し一覧（本文中の h2 / h3）
  headings: TocItem[];
  // 本文を h2 区切りで分割したセグメント（先頭は最初の h2 より前の導入部）。
  // インライン CTA（#69）を本文途中に挿入するために使う。
  // これらを連結すると id 付与済みの本文 HTML 全体になる。
  segments: string[];
};

// h2/h3 に付与する id は英数字固定（toc-0, toc-1, ...）にする。
// 日本語見出しをスラッグ化すると URL エンコードで崩れやすく、
// SSR とクライアントで id が食い違うと目次リンクが機能しなくなるため。
function headingId(index: number): string {
  return `toc-${index}`;
}

export async function buildArticleContent(
  rawHtml: string
): Promise<ArticleContent> {
  const safe = sanitizeArticleHtml(rawHtml);

  // jsdom はサーバーサイドのみ。取得できない場合は目次・分割なしでそのまま返す
  if (typeof window !== "undefined") {
    return { headings: [], segments: [safe] };
  }

  let document: Document;
  try {
    const { JSDOM } = await import("jsdom");
    document = new JSDOM(`<!DOCTYPE html><body>${safe}</body>`).window.document;
  } catch {
    return { headings: [], segments: [safe] };
  }

  const body = document.body;

  // 見出しへ id を付与し、目次項目を収集する
  const headings: TocItem[] = [];
  body.querySelectorAll("h2, h3").forEach((el) => {
    const text = (el.textContent || "").trim();
    if (!text) return;
    const id = headingId(headings.length);
    el.setAttribute("id", id);
    headings.push({ id, text, level: el.tagName === "H2" ? 2 : 3 });
  });

  // トップレベルの h2 直前で本文を区切ってセグメント化する。
  // （見出しが div 等でネストされている記事は分割されず 1 セグメントになる＝安全側）
  const segments: string[] = [];
  let current = "";
  Array.from(body.children).forEach((el) => {
    if (el.tagName === "H2" && current !== "") {
      segments.push(current);
      current = "";
    }
    current += el.outerHTML;
  });
  if (current !== "") segments.push(current);
  if (segments.length === 0) segments.push(safe);

  return { headings, segments };
}

// 本文途中 CTA の差し込み位置（#69 / #145）。
// index は「このセグメントの直後に差し込む」を表す。position は計測用の cta_position。
export type InlineCtaPlacement = {
  index: number;
  position: "inline" | "inline_mid";
};

// 1つ目の CTA を入れる最低限の h2 節の数。CTA の後ろに2節以上残る記事にだけ入れ、
// 記事末の CTA カードと近づきすぎないようにする。
const MIN_H2_SECTIONS = 3;
// 2つ目の CTA（真ん中の h2 の直前）を入れる h2 節の数。
const MID_CTA_MIN_H2_SECTIONS = 6;

// 本文途中 CTA の差し込み位置を決める（#145）。
// - 1つ目: 1つ目の h2 節の後（2つ目の h2 の直前）。cta_position="inline"
// - 2つ目: h2 が6個以上ある記事だけ、真ん中の h2 の直前。cta_position="inline_mid"
// 導入部（最初の h2 より前）が無い記事は segments[0] が1つ目の h2 節になるため、
// 先頭が h2 かどうかで導入部の有無を判定してずらす。
export function inlineCtaPlacements(segments: string[]): InlineCtaPlacement[] {
  const hasIntro = segments.length > 0 && !/^<h2[\s>]/i.test(segments[0]);
  const h2Sections = segments.length - (hasIntro ? 1 : 0);
  if (h2Sections < MIN_H2_SECTIONS) return [];

  // 「k 番目の h2 節の後」のセグメント index
  const afterSection = (k: number) => k - 1 + (hasIntro ? 1 : 0);

  const placements: InlineCtaPlacement[] = [
    { index: afterSection(1), position: "inline" },
  ];
  if (h2Sections >= MID_CTA_MIN_H2_SECTIONS) {
    // 6節→4つ目の直前、7節→4つ目（真ん中）の直前
    placements.push({
      index: afterSection(Math.floor(h2Sections / 2)),
      position: "inline_mid",
    });
  }
  return placements;
}
