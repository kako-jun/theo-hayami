import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { RESIDENTS } from "../data/residents.ts";
import { part } from "../i18n/index.ts";
import { publishedTeaTimeQuestions } from "../data/teaTime.ts";
import {
  findTeaTimeSpeaker,
  teaTimeSpeakerNames,
  TEA_TIME_GUESTS,
  TEA_TIME_SPEAKER_SLUGS,
} from "../data/teaTimeSpeakers.ts";

const PUBLIC_DIR = path.join(process.cwd(), "public");

describe("findTeaTimeSpeaker", () => {
  it("住人 slug は叡智ラベルと theme-residents の顔パスを返す", () => {
    const kantia = findTeaTimeSpeaker("kantia");
    expect(kantia).toBeDefined();
    expect(part(kantia?.name ?? "", "ja")).toBe("カンティア");
    expect(part(kantia?.metaLabel ?? "", "ja")).toBe("叡智：認識");
    expect(kantia?.faceSrc).toBe("/images/theme-residents/kantia.webp");
  });

  it("theo は主人公ラベルと bust パスを返す", () => {
    const theo = findTeaTimeSpeaker("theo");
    expect(theo).toBeDefined();
    expect(part(theo?.name ?? "", "ja")).toBe("セオ");
    expect(part(theo?.metaLabel ?? "", "ja")).toBe("主人公");
    expect(theo?.faceSrc).toBe("/images/theo/bust.webp");
  });

  it("vincia は司会ラベルと bust パスを返す", () => {
    const vincia = findTeaTimeSpeaker("vincia");
    expect(vincia).toBeDefined();
    expect(part(vincia?.name ?? "", "ja")).toBe("ヴィンチア");
    expect(part(vincia?.metaLabel ?? "", "ja")).toBe("司会");
    expect(vincia?.faceSrc).toBe("/images/vincia/bust.webp");
  });

  it("未知の slug は undefined を返す", () => {
    expect(findTeaTimeSpeaker("nonexistent")).toBeUndefined();
  });

  it("TEA_TIME_SPEAKER_SLUGS は住人8人とセオ・ヴィンチアを含む", () => {
    expect(TEA_TIME_SPEAKER_SLUGS.size).toBe(RESIDENTS.length + TEA_TIME_GUESTS.length);
    for (const r of RESIDENTS) expect(TEA_TIME_SPEAKER_SLUGS.has(r.slug)).toBe(true);
    expect(TEA_TIME_SPEAKER_SLUGS.has("theo")).toBe(true);
    expect(TEA_TIME_SPEAKER_SLUGS.has("vincia")).toBe(true);
  });

  it("索引の話者名解決は theo を落とさない（temperature の回帰、Issue #84）", () => {
    const names = teaTimeSpeakerNames(["hue", "kantia", "theo"]);
    expect(names.map((n) => part(n, "ja"))).toEqual(["ヒュー", "カンティア", "セオ"]);
    expect(names.map((n) => part(n, "en"))).toEqual(["Hue", "Kantia", "Theo"]);
    expect(part(names.join("・"), "ja")).toBe("ヒュー・カンティア・セオ");
  });

  it("索引の話者名解決は vincia を落とさない（Issue #84）", () => {
    const names = teaTimeSpeakerNames(["vincia", "aristo"]);
    expect(names.map((n) => part(n, "ja"))).toEqual(["ヴィンチア", "アリスト"]);
    expect(names.map((n) => part(n, "en"))).toEqual(["Vincia", "Aristo"]);
  });

  it("公開済み全話題の residents が索引の話者名として全員残る（Issue #84）", () => {
    for (const entry of publishedTeaTimeQuestions) {
      const names = teaTimeSpeakerNames(entry.residents);
      expect(names.length, entry.slug).toBe((entry.residents ?? []).length);
    }
    const temperature = publishedTeaTimeQuestions.find((e) => e.slug === "temperature");
    expect(teaTimeSpeakerNames(temperature?.residents).map((n) => part(n, "ja"))).toContain("セオ");
  });

  it("teaTimeSpeakerNames は undefined・未知 slug を除外する", () => {
    expect(teaTimeSpeakerNames(undefined)).toEqual([]);
    expect(teaTimeSpeakerNames(["nonexistent"])).toEqual([]);
  });

  it("全参加者の faceSrc が public/images に実在する", () => {
    const missing = [...RESIDENTS.map((r) => r.slug), ...TEA_TIME_GUESTS.map((g) => g.slug)]
      .map((slug) => findTeaTimeSpeaker(slug))
      .filter((s): s is NonNullable<typeof s> => s !== undefined)
      .filter((s) => !existsSync(path.join(PUBLIC_DIR, s.faceSrc)));
    expect(missing.map((s) => s.slug)).toEqual([]);
  });
});
