import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { Citation } from "../lib/citations";
import { citationEn, citationLabel, sectionEn, WORKS_EN } from "./citations";
import { part } from "./index";

const DIR = path.join(process.cwd(), "docs", "05_philosophy");
const citations = JSON.parse(readFileSync(path.join(DIR, "citations.json"), "utf-8")) as Citation[];
const map = JSON.parse(readFileSync(path.join(DIR, "citation_map.json"), "utf-8")) as Record<string, { id: string }[] | string>;
const usedIds = new Set(Object.entries(map).filter(([k]) => !k.startsWith("_")).flatMap(([, v]) => (v as { id: string }[]).map((p) => p.id)));
const used = citations.filter((c) => usedIds.has(c.id));

// 著作名ではない記述的な項目は、推測で英訳せず日本語表記のままにする。
const DESCRIPTIVE = ["晩年の門流", "陽明の生涯", "同名の編著"];

describe("栞の英語表記（Issue #8）", () => {
  it("配置済みの出典の書名は、記述的な3項目を除き全て英語の標準題を持つ", () => {
    const missing = [...new Set(used.map((c) => c.work))].filter((w) => !WORKS_EN[w] && !DESCRIPTIVE.includes(w));
    expect(missing).toEqual([]);
  });
  it("英語にした栞に日本語（かな・漢字）が残らない。日本語のままのものは言語明示つき", () => {
    for (const c of used) {
      const en = citationEn(c);
      if (en.japaneseOnly) expect(en.text, c.id).toMatch(/\(Japanese\)$/);
      else expect(en.text, c.id).not.toMatch(/[\u3040-\u30ff\u4e00-\u9fff]/);
    }
  });
  it("英語の章節にラテン略記（def・p29s 等）やローマ数字だけの裸の表記が残らない", () => {
    for (const c of used) {
      const en = citationEn(c);
      if (en.japaneseOnly) continue;
      expect(en.text, c.id).not.toMatch(/\bdef\d|\bp\d+[sc]?\d*\b/);
      expect(en.text, c.id).not.toMatch(/^[^,]+, [IVX]+$/);
      expect(en.text, c.id).not.toMatch(/(?<!Books? )(?<!, )(?<!Part )\b[IVX]+\.[ivx\d]/);
    }
  });
  it("記述的な項目は日本語表記に言語明示を添える", () => {
    for (const w of DESCRIPTIVE) {
      const c = used.find((x) => x.work === w);
      if (c) expect(citationEn(c).japaneseOnly).toBe(true);
    }
  });
  it("章節の変換", () => {
    expect(sectionEn("方法序説", "第一部")).toBe("Part I");
    expect(sectionEn("省察", "第二・第六")).toBe("Meditations II, VI");
    expect(sectionEn("ディスコルシ", "1巻11–15章")).toBe("Book I, Ch. 11–15");
    expect(sectionEn("君主論", "12–13章")).toBe("Ch. 12–13");
    expect(sectionEn("エチカ", "I def3")).toBe("Part I, Definition 3");
    expect(sectionEn("エチカ", "III p11s")).toBe("Part III, Proposition 11, Scholium");
    expect(sectionEn("エチカ", "II p40s2")).toBe("Part II, Proposition 40, Scholium 2");
    expect(sectionEn("人間本性論", "I")).toBe("Book I");
    expect(sectionEn("人間本性論", "I.i.4")).toBe("Book I, Part i, Section 4");
    expect(sectionEn("人間本性論", "II.i.11／III")).toBe("Book II, Part i, Section 11 / Book III");
    expect(sectionEn("形而上学", "Γ")).toBe("Book Γ");
    expect(sectionEn("ニコマコス倫理学", "I.7")).toBe("Book I, Ch. 7");
    expect(sectionEn("ニコマコス倫理学", "I・X")).toBe("Books I and X");
    expect(sectionEn("ニコマコス倫理学", "VIII・IX")).toBe("Books VIII and IX");
    expect(sectionEn("エチカ", "III 感情の定義17")).toBe("Part III, Definition of the Affects 17");
    expect(sectionEn("人間知性研究", "第四節／第十二節")).toBe("Sections IV and XII");
    expect(sectionEn("大学", "八条目を陽明流に貫いた大学問の一節")).toBeUndefined();
  });
  it("日本語の表示は従来の組み方のまま", () => {
    const c = used.find((x) => x.work === "省察")!;
    expect(part(citationLabel(c), "ja")).toBe(`『${c.work}（${c.reading}）』${c.display_section}`);
  });
});
