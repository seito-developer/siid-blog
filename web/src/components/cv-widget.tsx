import { CalendarCheck, MessageCircle } from "lucide-react";
import CtaLink from "./cta-link";
import { COUNSELING_URL, LINE_URL } from "@/app/links";
import {
  COUNSELING_CTA_DESCRIPTION,
  CtaVariant,
  LINE_CTA_DESCRIPTION,
  LINE_CTA_LABEL,
  LINE_CTA_TITLE,
} from "@/libs/cta-variant";

// サイドバーの CV ウィジェット（Issue #66）。UTM 付与・GA4 送信は CtaLink に集約。
// 主ボタン＋副ボタン。技術記事は LINE 登録が主、それ以外は無料カウンセリングが主（Issue #160）。

const CTA_POSITION = "sidebar";

const BASE_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold transition-opacity hover:opacity-85";
const PRIMARY_CLASS = `${BASE_CLASS} bg-white text-siid-text`;
const SECONDARY_CLASS = `${BASE_CLASS} border border-white/40 bg-transparent text-white`;

export default function CvWidget({
  slug,
  variant = "counseling",
}: {
  slug: string;
  variant?: CtaVariant;
}) {
  const lineFirst = variant === "line";

  const counselingButton = (
    <CtaLink
      key="counseling"
      baseUrl={COUNSELING_URL}
      ctaType="counseling"
      ctaPosition={CTA_POSITION}
      articleSlug={slug}
      className={lineFirst ? SECONDARY_CLASS : PRIMARY_CLASS}
    >
      <CalendarCheck className="h-4 w-4" aria-hidden />
      SiiDの詳細を見る
    </CtaLink>
  );
  const lineButton = (
    <CtaLink
      key="line"
      baseUrl={LINE_URL}
      ctaType="line"
      ctaPosition={CTA_POSITION}
      articleSlug={slug}
      utm={false}
      className={lineFirst ? PRIMARY_CLASS : SECONDARY_CLASS}
    >
      <MessageCircle className="h-4 w-4" aria-hidden />
      {LINE_CTA_LABEL}
    </CtaLink>
  );

  return (
    <section
      aria-label={lineFirst ? "LINE特典のご案内" : "SiiD への相談"}
      className="rounded-2xl bg-siid-deep p-5 text-white"
    >
      <p className="text-base font-bold">
        {lineFirst ? LINE_CTA_TITLE : "エンジニア転職の相談はこちら"}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-white/80">
        {lineFirst
          ? LINE_CTA_DESCRIPTION
          : COUNSELING_CTA_DESCRIPTION}
      </p>
      <div className="mt-4 flex flex-col gap-2.5">
        {lineFirst
          ? [lineButton, counselingButton]
          : [counselingButton, lineButton]}
      </div>
    </section>
  );
}
