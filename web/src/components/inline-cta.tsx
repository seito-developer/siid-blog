import { ArrowRight } from "lucide-react";
import CtaLink from "./cta-link";
import { COUNSELING_BOOKING_URL } from "@/app/links";

// 本文途中のインライン CTA（Issue #69）。
// 文脈接続型の控えめなカード。ポップアップは使わない多点配置の一つ。
// utm_content で位置を識別（1つ目は cta_position="inline"、長い記事の2つ目は "inline_mid"。#145）。GA4 送信は CtaLink に集約。

export default function InlineCta({
  slug,
  position = "inline",
}: {
  slug: string;
  position?: "inline" | "inline_mid";
}) {
  return (
    <aside className="not-prose rounded-xl border border-siid-main/30 bg-white p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
      <div>
        <p className="font-bold text-siid-text">
          「本気で学んでみたい」と思ったら
        </p>
        <p className="mt-1 text-sm text-gray-600">
          現役エンジニア＆元人事のプロに、無料カウンセリングで相談できます。
        </p>
      </div>
      <CtaLink
        baseUrl={COUNSELING_BOOKING_URL}
        ctaType="counseling"
        ctaPosition={position}
        articleSlug={slug}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-siid-cta px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg sm:mt-0 sm:w-auto sm:shrink-0"
      >
        SiiD無料カウンセリング
        <ArrowRight className="h-4 w-4" aria-hidden />
      </CtaLink>
    </aside>
  );
}
