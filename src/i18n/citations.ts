// 読了後の出典一覧（栞）の英語表記（Issue #8）。
// 脚本本文の英訳は進行中（本編は act1-01 から順次。対応表は docs/09_production/translation_glossary.md）で、英語 UI でも読了後に栞一覧へ到達するため、
// 出典の書名・章節に英語表記を持たせる。
// - 書名は英語圏で広く通用する標準的な題だけを使う。通用する題が無いもの（著作ではない記述的な項目）は
//   推測で創作せず、日本語表記のまま「(Japanese)」を添える。
// - 章節は機械的に訳せる形（第一部・1巻2章・序文など）だけ英語にし、訳せない文字が残る章節は
//   書名ごと日本語表記にフォールバックする。
// - リンク先は日本語版 Wikipedia のままなので、英語表示ではその旨を添える。
import { pair } from "./index";
import type { Citation } from "../lib/citations";
import { formatCitation } from "../lib/citations";

export const WORKS_EN: Record<string, string> = {
  // アリスト（Aristotle）
  カテゴリー論: "Categories",
  トピカ: "Topics",
  分析論前書: "Prior Analytics",
  分析論後書: "Posterior Analytics",
  形而上学: "Metaphysics",
  自然学: "Physics",
  魂について: "On the Soul (De Anima)",
  ニコマコス倫理学: "Nicomachean Ethics",
  弁論術: "Rhetoric",
  政治学: "Politics",
  詩学: "Poetics",
  動物部分論: "Parts of Animals",
  // カンティア（Kant）
  純粋理性批判: "Critique of Pure Reason",
  プロレゴメナ: "Prolegomena to Any Future Metaphysics",
  人倫の形而上学の基礎づけ: "Groundwork of the Metaphysics of Morals",
  実践理性批判: "Critique of Practical Reason",
  人倫の形而上学: "The Metaphysics of Morals",
  判断力批判: "Critique of the Power of Judgment",
  たんなる理性の限界内の宗教: "Religion within the Bounds of Bare Reason",
  啓蒙とは何か: "An Answer to the Question: What Is Enlightenment?",
  永遠平和のために: "Toward Perpetual Peace",
  世界市民的見地における普遍史の理念: "Idea for a Universal History with a Cosmopolitan Aim",
  実用的見地における人間学: "Anthropology from a Pragmatic Point of View",
  // ヘグル（Hegel）
  精神現象学: "Phenomenology of Spirit",
  大論理学: "Science of Logic",
  法の哲学: "Elements of the Philosophy of Right",
  歴史哲学講義: "Lectures on the Philosophy of History",
  宗教哲学講義: "Lectures on the Philosophy of Religion",
  美学講義: "Lectures on Aesthetics",
  // デカリス（Descartes）
  方法序説: "Discourse on the Method",
  省察: "Meditations on First Philosophy",
  哲学原理: "Principles of Philosophy",
  情念論: "The Passions of the Soul",
  精神指導の規則: "Rules for the Direction of the Mind",
  世界論: "The World (Le Monde)",
  人間論: "Treatise on Man",
  第四反論と答弁: "Fourth Objections and Replies",
  // スピノ（Spinoza）
  エチカ: "Ethics",
  神学・政治論: "Theological-Political Treatise",
  政治論: "Political Treatise",
  // ヒュー（Hume）
  人間本性論: "A Treatise of Human Nature",
  人間知性研究: "An Enquiry concerning Human Understanding",
  道徳原理研究: "An Enquiry concerning the Principles of Morals",
  宗教の自然史: "The Natural History of Religion",
  自然宗教をめぐる対話: "Dialogues concerning Natural Religion",
  統治の原理について: "Of the First Principles of Government",
  趣味の標準について: "Of the Standard of Taste",
  悲劇について: "Of Tragedy",
  // マキヤ（Machiavelli）
  君主論: "The Prince",
  ディスコルシ: "Discourses on Livy",
  戦術論: "The Art of War",
  フィレンツェ史: "Florentine Histories",
  マンドラゴラ: "Mandragola",
  // オウ（Wang Yangming）
  伝習録: "Instructions for Practical Living",
  大学: "Great Learning",
  孟子: "Mencius",
  大学問: "Inquiry on the Great Learning",
  四句教: "Four-Sentence Teaching",
  // 上記に無いもの（晩年の門流・陽明の生涯・同名の編著 は著作名ではない記述的な項目）は日本語表記のまま。
};

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
const KANJI_NUM: Record<string, number> = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 十一: 11, 十二: 12 };

function kanjiToRoman(k: string): string | undefined {
  const n = KANJI_NUM[k];
  return n ? ROMAN[n] : undefined;
}

const SECTION_EXACT: Record<string, string> = {
  "（序文）": "(Preface)",
  "（序論）": "(Introduction)",
  "（有論）": "(Doctrine of Being)",
  "（本質論）": "(Doctrine of Essence)",
  "（概念論）": "(Doctrine of the Concept)",
  "（A. 意識）": "(A. Consciousness)",
  "（B. 自己意識）": "(B. Self-Consciousness)",
  "（C. 理性）": "(C. Reason)",
  "（C. 精神／良心・美しい魂）": "(C. Spirit: Conscience and the Beautiful Soul)",
  "（最終章）": "(Final Chapter)",
  "（第3部）": "(Part III)",
  "（第二版序文）": "(Preface to the Second Edition)",
  "（超越論的弁証論）": "(Transcendental Dialectic)",
  "（徳論 第一部 §7）": "(Doctrine of Virtue, Part I, §7)",
  "（目的論的判断力の批判）": "(Critique of Teleological Judgment)",
  "（歴史論文）": "(historical essay)",
  "第六／エリザベト宛書簡": "Meditation VI; Letters to Elisabeth",
  "III 感情の定義1": "Part III, Definition of the Affects 1",
  "III 感情の定義17": "Part III, Definition of the Affects 17",
  "III 感情の定義18": "Part III, Definition of the Affects 18",
  "III 感情の定義26": "Part III, Definition of the Affects 26",
  "IV 序文": "Part IV, Preface",
};

const ARISTOTLE = new Set(["分析論前書", "分析論後書", "トピカ", "形而上学", "自然学", "魂について", "ニコマコス倫理学", "弁論術", "政治学", "動物部分論"]);
/** アリストテレス: `I.7`・`II.9–11`・`VIII・IX`・`Γ` → Book I, Ch. 7 など。 */
function aristotleSection(section: string): string | undefined {
  let m: RegExpMatchArray | null;
  if ((m = section.match(/^([IVX]+|[Α-Ω])$/))) return `Book ${m[1]}`;
  if ((m = section.match(/^([IVX]+)\.(\d+(?:–\d+)?)$/))) return `Book ${m[1]}, Ch. ${m[2]}`;
  if ((m = section.match(/^([IVX]+)[・]([IVX]+)$/))) return `Books ${m[1]} and ${m[2]}`;
  return undefined;
}

/** エチカ: `I def3`・`III p13s`・`II p44c2`・`III` → Part I, Definition 3 など。 */
function spinozaSection(section: string): string | undefined {
  let m: RegExpMatchArray | null;
  if ((m = section.match(/^([IVX]+)$/))) return `Part ${m[1]}`;
  if ((m = section.match(/^([IVX]+) def(\d+)$/))) return `Part ${m[1]}, Definition ${m[2]}`;
  if ((m = section.match(/^([IVX]+) p(\d+)(?:([sc])(\d*))?$/))) {
    const extra = m[3] ? `, ${m[3] === "s" ? "Scholium" : "Corollary"}${m[4] ? ` ${m[4]}` : ""}` : "";
    return `Part ${m[1]}, Proposition ${m[2]}${extra}`;
  }
  return undefined;
}

/** ヒューム『人間本性論』: `I`・`I.i.4`・`I.iii.11–13`・`II.i.11／III` → Book I, Part i, Section 4 など。 */
function humeSection(section: string): string | undefined {
  const one = (t: string): string | undefined => {
    const m = t.match(/^([IVX]+)(?:\.([ivx]+)(?:\.(\d+(?:–\d+)?))?)?$/);
    if (!m) return undefined;
    let out = `Book ${m[1]}`;
    if (m[2]) out += `, Part ${m[2]}`;
    if (m[3]) out += `, Section${m[3].includes("–") ? "s" : ""} ${m[3]}`;
    return out;
  };
  const parts = section.split("／").map(one);
  return parts.every((x) => x !== undefined) ? (parts as string[]).join(" / ") : undefined;
}

/** 章節の英語表記。機械的に訳せない（日本語が残る）ときは undefined。 */
export function sectionEn(work: string, section: string): string | undefined {
  if (section === "") return "";
  if (SECTION_EXACT[section]) return SECTION_EXACT[section];
  let m: RegExpMatchArray | null;
  if (ARISTOTLE.has(work)) {
    const r = aristotleSection(section);
    if (r !== undefined) return r;
  }
  if (work === "エチカ") return spinozaSection(section);
  if (work === "人間本性論") return humeSection(section);
  // 省察: 第二・第六 / 第三 など（章＝省察の番号）
  if (work === "省察" && (m = section.match(/^第([一二三四五六])(?:[・](?:第)?([一二三四五六]))?$/))) {
    const a = kanjiToRoman(m[1]!);
    const b = m[2] ? kanjiToRoman(m[2]) : undefined;
    return b ? `Meditations ${a}, ${b}` : `Meditation ${a}`;
  }
  if (work === "精神指導の規則" && (m = section.match(/^第([一二三四五六七八九十]+)$/))) return `Rule ${KANJI_NUM[m[1]!] ?? "?"}`;
  if (work === "人間知性研究") {
    if ((m = section.match(/^第([一二三四五六七八九十]+)節$/))) return `Section ${kanjiToRoman(m[1]!)}`;
    if ((m = section.match(/^第([一二三四五六七八九十]+)節／第([一二三四五六七八九十]+)節$/))) return `Sections ${kanjiToRoman(m[1]!)} and ${kanjiToRoman(m[2]!)}`;
  }
  if ((m = section.match(/^第([一二三四五六七八九十]+)部$/))) return `Part ${kanjiToRoman(m[1]!)}`;
  if ((m = section.match(/^第(\d+)章$/))) return `Ch. ${m[1]}`;
  if ((m = section.match(/^第([一二三四五六七八九十]+)章$/))) return `Ch. ${KANJI_NUM[m[1]!] ?? "?"}`;
  if ((m = section.match(/^(\d+(?:–\d+)?)章$/))) return `Ch. ${m[1]}`;
  if ((m = section.match(/^(\d)巻(\d+(?:–\d+)?)章$/))) return `Book ${ROMAN[Number(m[1])]}, Ch. ${m[2]}`;
  // 記号・ローマ数字・節番号だけの章節（Γ・II.19・III p13s など）はそのまま。「／」「・」だけ読みやすくする。
  if (/^[\x20-\x7E\u0370-\u03FF–／・]+$/.test(section)) return section.replace(/／/g, " / ").replace(/・/g, ", ");
  return undefined;
}

export interface CitationEn {
  text: string;
  /** 英語表記にできず日本語表記のままのとき true。 */
  japaneseOnly: boolean;
}

/** 栞1件の英語表示。書名・章節のどちらかが英語にできなければ日本語表記（読み仮名つき）に言語明示を添える。 */
export function citationEn(citation: Citation): CitationEn {
  const title = WORKS_EN[citation.work];
  const section = sectionEn(citation.work, citation.display_section ?? "");
  if (title === undefined || section === undefined) {
    return { text: `${formatCitation(citation)} (Japanese)`, japaneseOnly: true };
  }
  const sep = section.startsWith("(") ? " " : ", ";
  return { text: section ? `${title}${sep}${section}` : title, japaneseOnly: false };
}

/** 栞1件の表示文言（ja と en の組）。 */
export function citationLabel(citation: Citation): string {
  return pair(formatCitation(citation), citationEn(citation).text);
}

/** リンク先が日本語版 Wikipedia であることを英語表示でだけ添える文言（呼び出し側が `.only-en` で包む）。 */
export function citationLinkNote(citation: Citation): string {
  // 書名が日本語表記のままのときは `(Japanese)` が付くので、リンクの付記は重ねない。
  return citationEn(citation).japaneseOnly ? "" : " (Japanese Wikipedia)";
}
