import { describe, expect, it } from "vitest";
import { buildArticleContent, inlineCtaPlacements } from "./article-content";

// 導入部あり: [導入, h2節1, h2節2, ...]
const withIntro = (h2Count: number) => [
  "<p>導入</p>",
  ...Array.from({ length: h2Count }, (_, i) => `<h2>見出し${i + 1}</h2><p>本文</p>`),
];
// 導入部なし（本文が h2 から始まる）: [h2節1, h2節2, ...]
const withoutIntro = (h2Count: number) => withIntro(h2Count).slice(1);

describe("inlineCtaPlacements", () => {
  it("h2 が3個未満の記事には入れない", () => {
    expect(inlineCtaPlacements([])).toEqual([]);
    expect(inlineCtaPlacements(withIntro(0))).toEqual([]);
    expect(inlineCtaPlacements(withIntro(2))).toEqual([]);
    expect(inlineCtaPlacements(withoutIntro(2))).toEqual([]);
  });

  it("1つ目の h2 節の後（2つ目の h2 の直前）に入れる", () => {
    // 導入あり: index 1（= 導入 + h2節1）の直後
    expect(inlineCtaPlacements(withIntro(3))).toEqual([
      { index: 1, position: "inline" },
    ]);
    expect(inlineCtaPlacements(withIntro(5))).toEqual([
      { index: 1, position: "inline" },
    ]);
  });

  it("導入部が無い記事でも1つ目の h2 節の後に入れる", () => {
    expect(inlineCtaPlacements(withoutIntro(3))).toEqual([
      { index: 0, position: "inline" },
    ]);
  });

  it("h2 が6個以上なら真ん中の h2 の直前にもう1つ入れる", () => {
    // 6節: 3節目の後（4つ目の h2 の直前）
    expect(inlineCtaPlacements(withIntro(6))).toEqual([
      { index: 1, position: "inline" },
      { index: 3, position: "inline_mid" },
    ]);
    // 7節: 3節目の後（4つ目＝真ん中の h2 の直前）
    expect(inlineCtaPlacements(withIntro(7))).toEqual([
      { index: 1, position: "inline" },
      { index: 3, position: "inline_mid" },
    ]);
    // 10節: 5節目の後（6つ目の h2 の直前）
    expect(inlineCtaPlacements(withIntro(10))).toEqual([
      { index: 1, position: "inline" },
      { index: 5, position: "inline_mid" },
    ]);
    // 導入なし6節
    expect(inlineCtaPlacements(withoutIntro(6))).toEqual([
      { index: 0, position: "inline" },
      { index: 2, position: "inline_mid" },
    ]);
  });

  it("buildArticleContent の分割結果と組み合わせて、2つ目の h2 の直前を指す", async () => {
    const { segments } = await buildArticleContent(
      "<p>導入</p><h2>A</h2><p>a</p><h2>B</h2><p>b</p><h2>C</h2><p>c</p>"
    );
    const [first] = inlineCtaPlacements(segments);
    expect(segments[first.index]).toContain(">A<");
    expect(segments[first.index + 1]).toContain(">B<");
  });
});

describe("buildArticleContent", () => {
  it("h2/h3 に toc-N の id を付与し、目次項目を収集する", async () => {
    const html = [
      "<p>導入文</p>",
      "<h2>見出しA</h2>",
      "<p>本文A</p>",
      "<h3>小見出しA1</h3>",
      "<p>本文A1</p>",
      "<h2>見出しB</h2>",
      "<p>本文B</p>",
    ].join("");

    const { headings, segments } = await buildArticleContent(html);

    expect(headings).toEqual([
      { id: "toc-0", text: "見出しA", level: 2 },
      { id: "toc-1", text: "小見出しA1", level: 3 },
      { id: "toc-2", text: "見出しB", level: 2 },
    ]);

    // 付与した id が本文 HTML に含まれる
    const joined = segments.join("");
    expect(joined).toContain('id="toc-0"');
    expect(joined).toContain('id="toc-2"');
  });

  it("h2 の直前で本文をセグメントに分割する（先頭は導入部）", async () => {
    const html =
      "<p>導入</p><h2>A</h2><p>a</p><h2>B</h2><p>b</p>";
    const { segments } = await buildArticleContent(html);

    expect(segments).toHaveLength(3);
    expect(segments[0]).toContain("導入");
    expect(segments[1]).toContain(">A<");
    expect(segments[2]).toContain(">B<");
  });

  it("見出しの無い本文は1セグメント・目次なしになる", async () => {
    const { headings, segments } = await buildArticleContent(
      "<p>本文のみ</p>"
    );
    expect(headings).toEqual([]);
    expect(segments).toHaveLength(1);
  });

  it("サニタイズを必ず経由する（script は除去される）", async () => {
    const { segments } = await buildArticleContent(
      "<p>ok</p><script>alert(1)</script>"
    );
    const joined = segments.join("");
    expect(joined).not.toContain("<script>");
  });

  it("空文字でも落ちない", async () => {
    const { headings, segments } = await buildArticleContent("");
    expect(headings).toEqual([]);
    expect(segments.join("")).toBe("");
  });
});
