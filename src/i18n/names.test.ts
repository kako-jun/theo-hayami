import { describe, expect, it } from "vitest";
import { STORY_TITLES_EN, THEME_CATEGORIES_EN, THEME_TITLES_EN, TEA_TIME_EN, RESIDENT_NAMES_EN } from "./names";
import { RESIDENTS } from "../data/residents";
import { publishedTeaTimeQuestions, teaTimeQuestions } from "../data/teaTime";
import { THEME_CATEGORIES, loadStoryButtons, loadThemes } from "../lib/scripts";
import { UI } from "./ui";
import { pair, pairLines, part, resolve, t, tLocale } from "./index";

describe("英語表記の網羅", () => {
  it("住人8人すべてに英語表記がある", () => {
    for (const r of RESIDENTS) expect(RESIDENT_NAMES_EN[r.slug], r.slug).toBeDefined();
  });
  it("全ての業に英語タイトルがある", () => {
    for (const th of loadThemes()) expect(THEME_TITLES_EN[th.slug], th.slug).toBeTruthy();
  });
  it("全ての業カテゴリに英語表記がある（未分類含む）", () => {
    for (const c of THEME_CATEGORIES) expect(THEME_CATEGORIES_EN[c.slug], c.slug).toBeDefined();
    expect(THEME_CATEGORIES_EN.uncategorized).toBeDefined();
  });
  it("全ての本編・おはこに英語タイトルがある", () => {
    for (const b of loadStoryButtons()) expect(STORY_TITLES_EN[b.slug], b.slug).toBeTruthy();
  });
  it("全てのティータイム話題（公開・待機）に英語の題と相談文がある", () => {
    for (const q of [...publishedTeaTimeQuestions, ...teaTimeQuestions]) {
      expect(TEA_TIME_EN[q.slug]?.title, q.slug).toBeTruthy();
      expect(TEA_TIME_EN[q.slug]?.question, q.slug).toBeTruthy();
    }
  });
});

describe("UI 辞書", () => {
  it("en は ja の全キーを持ち、補間プレースホルダが一致する", () => {
    const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const key of Object.keys(UI.ja) as (keyof typeof UI.ja)[]) {
      expect(UI.en[key], key).toBeDefined();
      if (key.startsWith("scriptJaOnly")) continue; // ja では使わない
      expect(vars(UI.en[key]), key).toEqual(vars(UI.ja[key]));
    }
  });
});

describe("英語の用語方針（Issue #8）", () => {
  it("業ごとの導線は human condition でなく question に統一し、karma は使わない", () => {
    const routeKeys = ["crumbThemes", "anthologyToThemes", "themesTitle", "homeFromThemesLabel", "freeAfterThemes", "mainAskThemes", "residentAnswersHeading"] as const;
    for (const k of routeKeys) expect(UI.en[k].toLowerCase(), k).not.toContain("human condition");
    for (const v of Object.values(UI.en)) expect(v.toLowerCase()).not.toContain("karma");
    expect(UI.en.footerQrAlt).not.toContain("/en/");
  });
  it("住人の英語表示に重複（例: Pantheism (Pantheism)）が無い", () => {
    for (const [slug, r] of Object.entries(RESIDENT_NAMES_EN)) expect(r.ability, slug).not.toBe(r.thought);
  });
});

describe("ja/en の組（同一 URL 切替・Issue #4）", () => {
  it("pair・part・t は両言語を 1 本の文字列で持つ", () => {
    const x = pair("日本語", "English");
    expect(part(x, "ja")).toBe("日本語");
    expect(part(x, "en")).toBe("English");
    expect(pair("12", "12")).toBe("12");
    expect(part(t("readStamp"), "ja")).toBe(UI.ja.readStamp);
    expect(part(t("readStamp"), "en")).toBe(UI.en.readStamp);
  });
  it("補間の値が組なら、各言語にその言語側が入る", () => {
    const s = t("readCount", { n: 1, total: 3 });
    expect(part(s, "en")).toBe(tLocale("en", "readCount", { n: 1, total: 3 }));
    const named = t("residentNameAbility", { name: pair("アリスト", "Aristo"), ability: pair("観察", "Observation") });
    expect(part(named, "en")).toContain("Aristo");
    expect(part(named, "en")).not.toContain("アリスト");
    expect(part(named, "ja")).toContain("アリスト");
  });
  it("resolve は本文を l-ja/l-en の span に、属性を data-ja-*/data-en-* に分ける（既定は en）", () => {
    const html = `<p>${pair("あ", "a")}</p><img alt="${pair("画像", "image")}" src="/x.webp">`;
    const out = resolve(html);
    expect(out).toContain('<span class="l-ja">あ</span><span class="l-en" lang="en">a</span>');
    expect(out).toContain('alt="image"');
    expect(out).toContain('data-ja-alt="画像"');
    expect(out).toContain('data-en-alt="image"');
    expect(out).toContain("data-i18n");
    expect(out).not.toMatch(/[\uE000-\uE002]/);
  });
  it("pairLines は行ごとに組にする", () => {
    expect(pairLines(pair("a\nb", "c\nd")).map((l) => [part(l, "ja"), part(l, "en")])).toEqual([
      ["a", "c"],
      ["b", "d"],
    ]);
  });
});
