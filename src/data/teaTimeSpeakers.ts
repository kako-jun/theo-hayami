// けふのティータイムの参加者メタ（住人8人 + セオ／ヴィンチア）を解決する純粋関数。
// 名前・役割の正本は docs/02_characters/character_bible.md（セオ＝主人公、ヴィンチア＝司会）。
// 脚本・サイト本文内の主人公表記は「セオ」（カタカナ）。「せお」は docs 側の説明用表記で本文に使わない。
import { RESIDENTS } from "./residents";
import type { Locale } from "../i18n";
import { GUEST_NAMES_EN, RESIDENT_NAMES_EN } from "../i18n/names";
import { t } from "../i18n";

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

export function findTeaTimeSpeaker(slug: string, locale: Locale = "ja"): TeaTimeSpeaker | undefined {
  const resident = RESIDENTS.find((r) => r.slug === slug);
  if (resident) {
    const names = locale === "en" ? RESIDENT_NAMES_EN[resident.slug] : undefined;
    return {
      slug: resident.slug,
      name: names?.name ?? resident.name,
      metaLabel: t(locale, "residentAbilityShort", { ability: names?.ability ?? resident.ability }),
      faceSrc: `/images/theme-residents/${resident.slug}.webp`,
    };
  }
  const guest = TEA_TIME_GUESTS.find((g) => g.slug === slug);
  if (guest && locale === "en") return { ...guest, ...GUEST_NAMES_EN[guest.slug] };
  return guest;
}

export const TEA_TIME_SPEAKER_SLUGS: Set<string> = new Set([
  ...RESIDENTS.map((r) => r.slug),
  ...TEA_TIME_GUESTS.map((g) => g.slug),
]);
