import { describe, expect, it } from "vitest";
import { STORY_TITLES_EN, THEME_CATEGORIES_EN, THEME_TITLES_EN, TEA_TIME_EN, RESIDENT_NAMES_EN } from "./names";
import { RESIDENTS } from "../data/residents";
import { publishedTeaTimeQuestions, teaTimeQuestions } from "../data/teaTime";
import { THEME_CATEGORIES, loadStoryButtons, loadThemes } from "../lib/scripts";
import { UI } from "./ui";
import { localePath, localeFromPath, stripLocale, switchLocalePath } from "./index";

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

describe("パス変換", () => {
  it("ja は無変更・en は /en/ を前置する", () => {
    expect(localePath("ja", "/story")).toBe("/story");
    expect(localePath("en", "/story")).toBe("/en/story");
    expect(localePath("en", "/")).toBe("/en/");
    expect(localePath("ja", "/")).toBe("/");
  });
  it("言語判定と相互切替", () => {
    expect(localeFromPath("/en/story/")).toBe("en");
    expect(localeFromPath("/english")).toBe("ja");
    expect(stripLocale("/en/")).toBe("/");
    expect(stripLocale("/en/themes/ai/")).toBe("/themes/ai/");
    expect(switchLocalePath("/themes/ai/", "en")).toBe("/en/themes/ai/");
    expect(switchLocalePath("/en/themes/ai/", "ja")).toBe("/themes/ai/");
    expect(switchLocalePath("/", "en")).toBe("/en/");
    expect(switchLocalePath("/en/", "ja")).toBe("/");
  });
});
