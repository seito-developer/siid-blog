import { describe, expect, it } from "vitest";
import { ctaVariantFor } from "./cta-variant";
import { CATEGORIES } from "@/app/category/categories";

const idOf = (slug: string) => CATEGORIES.find((c) => c.slug === slug)!.id;

describe("ctaVariantFor", () => {
  it("プログラミング・マーケティングの記事は LINE が主", () => {
    expect(ctaVariantFor(idOf("programming"), "claude-code-guide")).toBe("line");
    expect(ctaVariantFor(idOf("marketing"), "abc")).toBe("line");
  });

  it("キャリア・受講生様実績・コラムは無料カウンセリングが主", () => {
    expect(ctaVariantFor(idOf("career"), "abc")).toBe("counseling");
    expect(ctaVariantFor(idOf("interview"), "abc")).toBe("counseling");
    expect(ctaVariantFor(idOf("column"), "abc")).toBe("counseling");
  });

  it("スクール選びの記事（slug に school）はプログラミングでも無料カウンセリングが主", () => {
    expect(ctaVariantFor(idOf("programming"), "programming-school-yametoke")).toBe("counseling");
    expect(ctaVariantFor(idOf("programming"), "ai-school-subsidy")).toBe("counseling");
  });

  it("カテゴリなし・対応表に無いカテゴリは無料カウンセリングが主", () => {
    expect(ctaVariantFor(undefined, "abc")).toBe("counseling");
    expect(ctaVariantFor("unknown-id", "abc")).toBe("counseling");
  });
});
