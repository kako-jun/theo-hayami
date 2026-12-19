// ページシェア文のハッシュタグ（Issue #30）。
//
// LibraryLayout.astro のページシェア（navigator.share）で渡す text の末尾に、
// 表示言語に応じたハッシュタグを付ける。タイトル・URL は変えない。
// 付与の判定は純粋関数に切り出して vitest でテストする
// （dev-doctrine: 索引・判定ロジックは純粋関数に切り出し、.astro は組み立てだけにする）。
import type { Locale } from "../i18n";

/** シェア文末尾に付けるハッシュタグ（言語別）。 */
export const SHARE_HASHTAGS: Record<Locale, string> = {
  ja: "#せおはやみ #哲学",
  en: "#TheoHayami #philosophy",
};

/**
 * シェア文（text）の末尾に、その言語のハッシュタグを付けた文字列を返す純粋関数。
 *
 * - 末尾の空白は取り除いてから半角スペース区切りで付ける。
 * - text が空（または空白のみ）ならハッシュタグだけを返す。
 * - 既に同じハッシュタグで終わっている場合は二重に付けない。
 */
export function withShareHashtags(text: string, locale: Locale): string {
  const tags = SHARE_HASHTAGS[locale];
  const trimmed = text.trimEnd();
  if (!trimmed) return tags;
  if (trimmed.endsWith(tags)) return trimmed;
  return `${trimmed} ${tags}`;
}
