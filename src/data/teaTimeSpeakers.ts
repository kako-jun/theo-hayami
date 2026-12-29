// けふのティータイムの参加者メタ（住人8人 + セオ／ヴィンチア）を解決する純粋関数。
// 名前・役割の正本は docs/02_characters/character_bible.md（セオ＝主人公、ヴィンチア＝司会）。
// 脚本・サイト本文内の主人公表記は「セオ」（カタカナ）。「せお」は docs 側の説明用表記で本文に使わない。
import { RESIDENTS } from "./residents";
import { GUEST_NAMES_EN, RESIDENT_NAMES_EN } from "../i18n/names";
import { pair, t } from "../i18n";

export interface TeaTimeSpeaker {
  slug: string;
  name: string;
  metaLabel: string;
  faceSrc: string;
}

export const TEA_TIME_GUESTS: TeaTimeSpeaker[] = [
  { slug: "theo", name: "セオ", metaLabel: "主人公", faceSrc: "/images/theo/bust.webp" },
  { slug: "vincia", name: "ヴィンチア", metaLabel: "司会", faceSrc: "/images/vincia/bust.webp" },
];

/** 表示名・役割は ja と en の組（./i18n の pair）で返す。 */
export function findTeaTimeSpeaker(slug: string): TeaTimeSpeaker | undefined {
  const resident = RESIDENTS.find((r) => r.slug === slug);
  if (resident) {
    const names = RESIDENT_NAMES_EN[resident.slug];
    return {
      slug: resident.slug,
      name: pair(resident.name, names?.name ?? resident.name),
      metaLabel: t("residentAbilityShort", { ability: pair(resident.ability, names?.ability ?? resident.ability) }),
      faceSrc: `/images/theme-residents/${resident.slug}.webp`,
    };
  }
  const guest = TEA_TIME_GUESTS.find((g) => g.slug === slug);
  const en = GUEST_NAMES_EN[slug];
  if (guest && en) return { ...guest, name: pair(guest.name, en.name), metaLabel: pair(guest.metaLabel, en.metaLabel) };
  return guest;
}

/**
 * slug 列を表示名（ja/en の組）の列に解決する。索引カードの話者紹介文用。
 * 住人だけでなくセオ／ヴィンチアも含めるため、必ず findTeaTimeSpeaker を通す
 * （findResident だけだと theo / vincia が黙って落ちる。Issue #84）。
 * 未知の slug は除外する。
 */
export function teaTimeSpeakerNames(slugs: string[] | undefined): string[] {
  return (slugs ?? [])
    .map((slug) => findTeaTimeSpeaker(slug)?.name)
    .filter((name): name is string => Boolean(name));
}

export const TEA_TIME_SPEAKER_SLUGS: Set<string> = new Set([
  ...RESIDENTS.map((r) => r.slug),
  ...TEA_TIME_GUESTS.map((g) => g.slug),
]);
