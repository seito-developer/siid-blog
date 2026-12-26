import { AuthorProps } from "@/interfaces/common";

// AI 著者「シンディ」かどうかの判定（Issue #60）。
// microCMS 上の表記ゆれ（「SiiD BLOG編集部」）を吸収するため
// 名前に「SiiD BLOG編集部」を含むかで判定する。著者未設定（デフォルト著者）も AI 扱い。
export function isAiAuthor(author: AuthorProps | null | undefined): boolean {
  if (!author) {
    return true;
  }
  return author.name.includes("SiiD BLOG編集部");
}

// 実在著者「セイト先生」かどうか。JSON-LD の sameAs（YouTube / X）を
// 本人のアカウントに限って付与するために使う
export function isSeitoAuthor(author: AuthorProps | null | undefined): boolean {
  return !!author && author.name.includes("セイト");
}

// セイト先生の Person に足す情報（Issue #155 / siid-marketing#356）。
// 採用側の視点を持つ講師であることと著書を、検索・AI が機械的に読めるようにする。
// 表記は siid-marketing の docs/セイト・SiiDパーソナルナレッジ.md に従う。
export const SEITO_PERSON_ID = "https://bug-fix.org/siid/#seito-horiguchi";

export const SEITO_PERSON_EXTRA = {
  "@id": SEITO_PERSON_ID,
  alternateName: ["堀口セイト", "Seito Horiguchi"],
  jobTitle: "AIプログラミングスクールSiiD 主任講師／合同会社BugFix 代表",
  worksFor: {
    "@type": "Organization",
    name: "合同会社BugFix",
    url: "https://bug-fix.org",
  },
  disambiguatingDescription:
    "現役エンジニア。採用側として2,000人以上の選考、150名以上のエンジニア採用に携わる。著書に『セイト先生が教えるプログラミング入門』（日経BP）、『最強のCSS設計』（SBクリエイティブ）。",
};

export const SEITO_BOOKS = [
  {
    "@type": "Book",
    name: "セイト先生が教えるプログラミング入門",
    author: { "@id": SEITO_PERSON_ID },
    publisher: { "@type": "Organization", name: "日経BP" },
    url: "https://bookplus.nikkei.com/atcl/catalog/24/02/27/01282/",
  },
  {
    "@type": "Book",
    name: "最強のCSS設計",
    author: { "@id": SEITO_PERSON_ID },
    publisher: { "@type": "Organization", name: "SBクリエイティブ" },
    url: "https://www.sbcr.jp/product/4797384550/",
  },
];
