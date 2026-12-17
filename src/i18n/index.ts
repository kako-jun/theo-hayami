// 多言語化（Issue #2・#4）の入口。UI 文字列は ./ui.ts、固有名詞・タイトルの英語表記は ./names.ts の
// 1 か所ずつに集約する。
//
// 方式（Issue #4）: 1 ページ 1 アドレス。全ページが同じ HTML に ja と en の両方を持ち、
// `<html data-lang>` に応じて CSS（global.css の .l-ja / .l-en）が片方だけを表示する。
// 言語の決定はブラウザ側の public/lang.js（保存した選択 → ブラウザの第一言語が ja なら ja、他は en）。JS なしは英語（既定は英語。idle-agent-hub と同じ）。
//
// 仕組み: t() や names.ts の関数は「日本語と英語の組」を 1 本の文字列で返す（私用領域の 3 文字で
// 区切る。`pair()`）。ページはその文字列をそのまま描画するだけで、言語を意識しない。
// LibraryLayout の <Bilingual> が仕上がった HTML の中の組を `resolve()` で
// `<span class="l-ja">…</span><span class="l-en" lang="en">…</span>` に展開し、
// タグの属性の中の組は ja の値を属性に、en の値を `data-en-<属性>` に分けて入れる。
import { UI } from "./ui";
import type { UiKey } from "./ui";

export type Locale = "ja" | "en";
export const LOCALES: readonly Locale[] = ["ja", "en"];

/** 組の区切り（私用領域。本文には現れない）。START ja SEP en END。 */
export const PAIR_START = "\uE000";
export const PAIR_SEP = "\uE001";
export const PAIR_END = "\uE002";
const PAIR_RE = /\uE000([^\uE000-\uE002]*)\uE001([^\uE000-\uE002]*)\uE002/g;

/** ja と en の組。同じ文字列（数字・記号だけ等）なら組にせずそのまま返す。 */
export function pair(ja: string, en: string): string {
  return ja === en ? ja : `${PAIR_START}${ja}${PAIR_SEP}${en}${PAIR_END}`;
}

/** 組を含む文字列から、片方の言語だけを取り出す（組を含まなければそのまま）。 */
export function part(text: string, locale: Locale): string {
  return text.replace(PAIR_RE, (_, ja: string, en: string) => (locale === "ja" ? ja : en));
}

/** 組を含むか。 */
export function hasPair(text: string): boolean {
  return text.includes(PAIR_START);
}

/**
 * 組を含む文字列を、行ごとに「各行が ja と en の組」になるよう分ける。
 * ja と en で行数が違う場合は、多い方の余りを片側だけの行として残す。
 */
export function pairLines(text: string): string[] {
  const ja = part(text, "ja").split("\n");
  const en = part(text, "en").split("\n");
  const n = Math.max(ja.length, en.length);
  return Array.from({ length: n }, (_, i) => pair(ja[i] ?? "", en[i] ?? ""));
}

type Vars = Record<string, string | number>;

/** `{name}` 形式のプレースホルダを置換する簡易補間。 */
export function interpolate(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
}

function varsFor(vars: Vars | undefined, locale: Locale): Vars | undefined {
  if (!vars) return vars;
  return Object.fromEntries(
    Object.entries(vars).map(([k, v]) => [k, typeof v === "string" ? part(v, locale) : v]),
  );
}

/** 組の文字列を返す UI 文言（ページ・コンポーネント用）。補間の値が組なら、各言語ごとにその言語側を入れる。 */
export function t(key: UiKey, vars?: Vars): string {
  return pair(tLocale("ja", key, vars), tLocale("en", key, vars));
}

/** 1 言語だけの UI 文言（クライアントスクリプト・テスト用）。 */
export function tLocale(locale: Locale, key: UiKey, vars?: Vars): string {
  return interpolate(UI[locale][key], varsFor(vars, locale));
}

/** クライアントスクリプト用: <html lang> から現在の言語を読む（public/lang.js が描画前に設定する）。 */
export function documentLocale(): Locale {
  return document.documentElement.lang === "ja" ? "ja" : "en";
}

/**
 * 仕上がった HTML の中の組を展開する。
 * - タグの属性の中: en の値（既定）を属性に残し、`data-ja-<属性>` と `data-en-<属性>` に両言語を載せ、`data-i18n` を付ける
 *   （public/lang.js が言語に合わせて属性を入れ替える）。
 * - 本文: `<span class="l-ja">ja</span><span class="l-en" lang="en">en</span>`。
 * 入力は Astro が描画した HTML（文字は既にエスケープ済み）なので、値は再エスケープしない。
 */
export function resolve(html: string): string {
  if (!html.includes(PAIR_START)) return html;
  const withAttrs = html.replace(/<[a-zA-Z][^<>]*>/g, (tag) => {
    if (!tag.includes(PAIR_START)) return tag;
    const extra: string[] = [];
    const rewritten = tag.replace(/(\s)([\w:-]+)="([^"]*)"/g, (whole, space: string, name: string, value: string) => {
      if (!value.includes(PAIR_START)) return whole;
      const ja = part(value, "ja");
      const en = part(value, "en");
      extra.push(` data-ja-${name}="${ja}" data-en-${name}="${en}"`);
      return `${space}${name}="${en}"`;
    });
    if (extra.length === 0) return tag;
    const close = rewritten.endsWith("/>") ? "/>" : ">";
    return `${rewritten.slice(0, -close.length)}${extra.join("")} data-i18n${close}`;
  });
  return withAttrs.replace(
    PAIR_RE,
    (_, ja: string, en: string) => `<span class="l-ja">${ja}</span><span class="l-en" lang="en">${en}</span>`,
  );
}

/** <title>・メタ用: 組から両言語を取り出す（静的な既定は en、ja は data 属性で切り替える）。 */
export function titleParts(text: string): { ja: string; en: string } {
  return { ja: part(text, "ja"), en: part(text, "en") };
}

/** クライアントスクリプト用: 要素の中身を ja/en 両方のスパンに差し替える（描画後に作る文言用）。 */
export function setBilingualText(el: Element, ja: string, en: string): void {
  const spanJa = document.createElement("span");
  spanJa.className = "l-ja";
  spanJa.textContent = ja;
  if (ja === en) {
    el.replaceChildren(spanJa);
    spanJa.className = "";
    return;
  }
  const spanEn = document.createElement("span");
  spanEn.className = "l-en";
  spanEn.lang = "en";
  spanEn.textContent = en;
  el.replaceChildren(spanJa, spanEn);
}

/** クライアントスクリプト用: 属性を両言語で持たせ、現在の言語の値を入れる（public/lang.js と同じ約束）。 */
export function setBilingualAttr(el: Element, name: string, ja: string, en: string): void {
  el.setAttribute(`data-ja-${name}`, ja);
  el.setAttribute(`data-en-${name}`, en);
  el.setAttribute("data-i18n", "");
  el.setAttribute(name, documentLocale() === "ja" ? ja : en);
}

export type { UiKey };
