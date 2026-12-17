// 多言語化（Issue #2）の入口。UI 文字列は ./ui.ts、固有名詞・タイトルの英語表記は ./names.ts の
// 1 か所ずつに集約する。ja は URL にプレフィックスを付けず（既存 URL 不変）、en は /en/ 以下。
import { UI } from "./ui";
import type { UiKey } from "./ui";

export type Locale = "ja" | "en";
export const LOCALES: readonly Locale[] = ["ja", "en"];
export const DEFAULT_LOCALE: Locale = "ja";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "ja" || value === "en";
}

/** パス（先頭 `/`）から現在の言語を判定する。`/en` または `/en/...` だけが en。 */
export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ja";
}

/** 言語を問わない素のパス（`/en/story` → `/story`、`/en/` → `/`）。 */
export function stripLocale(pathname: string): string {
  if (pathname === "/en" || pathname === "/en/") return "/";
  return pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
}

/** 素のパス（`/story`・`/`）に言語プレフィックスを付ける。ja は無変更。 */
export function localePath(locale: Locale, path: string): string {
  if (locale === "ja") return path;
  return path === "/" ? "/en/" : `/en${path}`;
}

/** 同じページの別言語版のパス（言語切替リンク・hreflang 用）。 */
export function switchLocalePath(pathname: string, to: Locale): string {
  return localePath(to, stripLocale(pathname));
}

/** `{name}` 形式のプレースホルダを置換する簡易補間。 */
export function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
}

export function t(locale: Locale, key: UiKey, vars?: Record<string, string | number>): string {
  return interpolate(UI[locale][key], vars);
}

/** クライアントスクリプト用: <html lang> から現在の言語を読む。 */
export function documentLocale(): Locale {
  return document.documentElement.lang === "en" ? "en" : "ja";
}

export type { UiKey };
