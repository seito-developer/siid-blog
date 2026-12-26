import { Fragment } from "react";
import { Inter } from "next/font/google";
import "./article-body.css";

const notoSansJP = Inter({ subsets: ["latin"] });

import InlineCta from "@/components/inline-cta";
import { AuthorProps } from "@/interfaces/common";
import type { InlineCtaPlacement } from "@/libs/article-content";
import type { CtaVariant } from "@/libs/cta-variant";

// 記事本文（Issue #67 / #69）。
// 本文は buildArticleContent で「サニタイズ → 見出し id 付与 → h2 区切り分割」した
// segments を受け取り描画する（サニタイズは必ず経由済み）。
// inlineCtas で指定したセグメントの直後で本文を分け、間に本文途中 CTA（#69 / #145）を
// 差し込む。CTA は .article-body の外に置き、
// 本文用のスコープ済みスタイル（.article-body a など）の影響を受けないようにする。

type ArticleBodyProps = {
  segments: string[];
  author: AuthorProps | null;
  slug: string;
  inlineCtas: InlineCtaPlacement[];
  ctaVariant: CtaVariant;
};

export default function ArticleBody({
  segments,
  slug,
  inlineCtas,
  ctaVariant,
}: ArticleBodyProps) {
  // 最後のセグメントの後ろ（＝記事末）には入れない。重複・逆順も除く
  const valid = inlineCtas
    .filter((c) => c.index >= 0 && c.index < segments.length - 1)
    .sort((x, y) => x.index - y.index)
    .filter((c, i, arr) => i === 0 || arr[i - 1].index !== c.index);

  // CTA の位置で本文をブロックに分ける
  const blocks: { html: string; ctaAfter: InlineCtaPlacement | null }[] = [];
  let start = 0;
  for (const cta of valid) {
    blocks.push({ html: segments.slice(start, cta.index + 1).join(""), ctaAfter: cta });
    start = cta.index + 1;
  }
  blocks.push({ html: segments.slice(start).join(""), ctaAfter: null });

  return (
    <div className={`max-w-4xl mx-auto px-6 lg:px-0 pb-8 ${notoSansJP.className}`}>
      {/* Article Body Content */}
      <article className="prose prose-lg max-w-none space-y-8">
        {blocks.map((block, i) => (
          <Fragment key={i}>
            <div className="article-body">
              <div dangerouslySetInnerHTML={{ __html: block.html }} />
            </div>
            {block.ctaAfter && (
              <InlineCta
                slug={slug}
                position={block.ctaAfter.position}
                variant={ctaVariant}
              />
            )}
          </Fragment>
        ))}
      </article>
    </div>
  );
}
