import CtaCard from "./cta-card";
import { CtaVariant } from "@/libs/cta-variant";

// 記事末の CTA カード（Issue #57）。共通の CtaCard を記事末位置で使用する。
// variant で主ボタン（LINE／無料カウンセリング）を出し分ける（Issue #160）。
export default function ArticleCtaCard({
  slug,
  variant,
}: {
  slug: string;
  variant: CtaVariant;
}) {
  return (
    <section className="max-w-4xl mx-auto px-6 lg:px-0 pb-12">
      <CtaCard articleSlug={slug} ctaPosition="article_bottom" variant={variant} />
    </section>
  );
}
