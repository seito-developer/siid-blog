// サイト外への導線 URL の一元管理。
// CTA カード・JSON-LD（sameAs）で共有する。
export const SIID_SITE_URL = "https://bug-fix.org/siid";
// 記事末 CTA の遷移先。無料個別面談 LP に集約（Issue #57 レビュー反映）
export const COUNSELING_URL = "https://bug-fix.org/siid/lp-career";
// 「SiiD無料カウンセリング」ボタンの遷移先。転職LPの予約枠へ直接飛ばす（Issue #147）
export const COUNSELING_BOOKING_URL = `${COUNSELING_URL}#counselling`;
// TODO(owner): 資料請求の正式 URL が決まり次第差し替える。
// 現状は SiiD サービスサイトへ暫定誘導（Issue #65・オーナー確認済み）。
export const DOCUMENT_URL = SIID_SITE_URL;
// 「LINEで特典を受け取る」の遷移先（Issue #160）。UTAGE の登録経路「SiiD BLOG」。
// 登録経路は mtid で数えるため、UTM は付けない（CtaLink の utm={false}）。
export const LINE_URL =
  "https://siid.bug-fix.org/line/open/YEmsy3M49puN?mtid=4coVyaeThiAC";
export const YOUTUBE_SEITO_URL = "https://www.youtube.com/@webit7652";
export const YOUTUBE_SIID_URL = "https://www.youtube.com/@programming-siid";
export const X_URL = "https://x.com/seito_horiguchi";
