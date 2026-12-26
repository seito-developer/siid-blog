import { ArrowRight, MessageCircle } from "lucide-react";
import CtaLink from "./cta-link";
import { COUNSELING_BOOKING_URL, LINE_URL } from "@/app/links";
import {
  COUNSELING_CTA_DESCRIPTION,
  CtaVariant,
  LINE_CTA_DESCRIPTION,
  LINE_CTA_LABEL,
  LINE_CTA_TITLE,
} from "@/libs/cta-variant";

// 本文途中のインライン CTA（Issue #69）。
// 文脈接続型の控えめなカード。ポップアップは使わない多点配置の一つ。
// utm_content で位置を識別（1つ目は cta_position="inline"、長い記事の2つ目は "inline_mid"。#145）。GA4 送信は CtaLink に集約。
// 主ボタン＋副ボタン。技術記事は LINE 登録が主、それ以外は無料カウンセリングが主（Issue #160）。

const PRIMARY_CLASS =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-siid-cta px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg sm:w-auto";
const SECONDARY_CLASS =
  "inline-flex w-full items-center justify-center gap-2 rounded-full border border-siid-main/40 bg-white px-6 py-3 text-sm font-bold text-siid-text transition-colors hover:bg-siid-bg sm:w-auto";

export default function InlineCta({
  slug,
  position = "inline",
  variant = "counseling",
}: {
  slug: string;
  position?: "inline" | "inline_mid";
  variant?: CtaVariant;
}) {
  const lineFirst = variant === "line";

  const counselingButton = (
    <CtaLink
      key="counseling"
      baseUrl={COUNSELING_BOOKING_URL}
      ctaType="counseling"
      ctaPosition={position}
      articleSlug={slug}
      className={lineFirst ? SECONDARY_CLASS : PRIMARY_CLASS}
    >
      SiiD無料カウンセリング
      <ArrowRight className="h-4 w-4" aria-hidden />
    </CtaLink>
  );
  const lineButton = (
    <CtaLink
      key="line"
      baseUrl={LINE_URL}
      ctaType="line"
      ctaPosition={position}
      articleSlug={slug}
      utm={false}
      className={lineFirst ? PRIMARY_CLASS : SECONDARY_CLASS}
    >
      <MessageCircle className="h-4 w-4" aria-hidden />
      {LINE_CTA_LABEL}
    </CtaLink>
  );

  return (
    <aside className="not-prose rounded-xl border border-siid-main/30 bg-white p-5">
      <p className="font-bold text-siid-text">
        {lineFirst ? LINE_CTA_TITLE : "「本気で学んでみたい」と思ったら"}
      </p>
      <p className="mt-1 text-sm text-gray-600">
        {lineFirst
          ? LINE_CTA_DESCRIPTION
          : COUNSELING_CTA_DESCRIPTION}
      </p>
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
        {lineFirst
          ? [lineButton, counselingButton]
          : [counselingButton, lineButton]}
      </div>
    </aside>
  );
}
