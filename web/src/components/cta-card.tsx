import { MessageCircle } from "lucide-react";
import CtaLink from "./cta-link";
import { COUNSELING_URL, LINE_URL } from "@/app/links";
import {
  CtaVariant,
  LINE_CTA_DESCRIPTION,
  LINE_CTA_LABEL,
  LINE_CTA_SUFFIX,
  LINE_CTA_TITLE,
} from "@/libs/cta-variant";

// スクール紹介 CTA カード（Issue #57 / #77）。
// 記事末（ArticleCtaCard）と TOP（CtaBand）で共通利用し、デザインを統一する。
// UTM 付与・GA4 送信は CtaLink 側でまとめて行う（docs/ANALYTICS.md）。
// ctaPosition / articleSlug は設置箇所ごとに変えて計測を区別する。
// variant を渡すと LINE 登録の副／主ボタンを加える（記事末のみ・Issue #160）。
// 渡さない TOP は従来どおり無料個別面談の1導線。

const PRIMARY_CLASS =
  "inline-flex w-full items-center justify-center gap-2 sm:w-auto sm:min-w-80 rounded-full bg-siid-cta px-8 py-4 text-lg font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg";
const SECONDARY_CLASS =
  "inline-flex w-full items-center justify-center gap-2 sm:w-auto sm:min-w-80 rounded-full border border-white/50 px-8 py-3 text-base font-bold text-white transition-colors hover:bg-white/10";

export default function CtaCard({
  articleSlug,
  ctaPosition,
  variant,
}: {
  articleSlug: string;
  ctaPosition: string;
  variant?: CtaVariant;
}) {
  const lineFirst = variant === "line";

  const counselingButton = (
    <CtaLink
      key="counseling"
      baseUrl={COUNSELING_URL}
      ctaType="counseling"
      ctaPosition={ctaPosition}
      articleSlug={articleSlug}
      className={lineFirst ? SECONDARY_CLASS : PRIMARY_CLASS}
    >
      SiiDの詳細を見る
    </CtaLink>
  );
  const lineButton = (
    <CtaLink
      key="line"
      baseUrl={LINE_URL}
      ctaType="line"
      ctaPosition={ctaPosition}
      articleSlug={articleSlug}
      utm={false}
      className={lineFirst ? PRIMARY_CLASS : SECONDARY_CLASS}
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      {LINE_CTA_LABEL}
    </CtaLink>
  );

  return (
    <div className="rounded-2xl bg-siid-deep text-white px-6 py-10 sm:px-10 text-center">
      {lineFirst ? (
        <>
          <h2 className="text-xl sm:text-2xl font-bold leading-snug mb-3">
            {LINE_CTA_TITLE}
          </h2>
          <p className="text-sm sm:text-base text-white/90 mb-8 leading-relaxed">
            {LINE_CTA_DESCRIPTION}
          </p>
        </>
      ) : (
        <>
          {/* 長い見出しが語の途中で折り返さないよう、文節ごとに inline-block で区切る。
              PC では「や、」の後で必ず改行し、2行に収める */}
          <h2 className="text-xl sm:text-2xl font-bold leading-snug mb-3">
            <span className="inline-block">AIスキルによる</span>
            <span className="inline-block">キャリアアップや、</span>
            <br className="hidden sm:block" />
            <span className="inline-block">AI/ITエンジニアへの</span>
            <span className="inline-block">転職を目指すなら</span>
            <span className="inline-block">「SiiD」</span>
          </h2>
          <p className="text-sm sm:text-base text-white/90 mb-8 leading-relaxed">
            SiiDはYouTube 13万人のセイト先生が主任講師のAIプログラミングスクール。
            <br className="hidden sm:block" />
            元人事部長＆現役エンジニアによる徹底指導で、生涯年収を大きくアップさせませんか？
            {variant === "counseling" && (
              <>
                <br className="hidden sm:block" />
                {LINE_CTA_SUFFIX}
              </>
            )}
          </p>
        </>
      )}

      {/* CTA オレンジボタン共通スタイル: 白文字 + カードと共通のドロップシャドウ */}
      <div className="flex flex-col items-center gap-3">
        {variant === undefined
          ? counselingButton
          : lineFirst
            ? [lineButton, counselingButton]
            : [counselingButton, lineButton]}
      </div>
    </div>
  );
}
