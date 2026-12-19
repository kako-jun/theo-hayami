import { describe, expect, it } from "vitest";
import { SHARE_HASHTAGS, withShareHashtags } from "./share.ts";

// withShareHashtags はページシェア文（navigator.share の text）末尾への
// ハッシュタグ付与（Issue #30）。DOM を含まない純粋関数なので node 環境でそのままテストできる。

describe("SHARE_HASHTAGS", () => {
  it("ja は指定どおりのハッシュタグ", () => {
    expect(SHARE_HASHTAGS.ja).toBe("#せおはやみ #哲学");
  });

  it("en は指定どおりのハッシュタグ", () => {
    expect(SHARE_HASHTAGS.en).toBe("#TheoHayami #philosophy");
  });
});

describe("withShareHashtags", () => {
  it("ja の説明文の末尾に ja のハッシュタグを付ける", () => {
    expect(withShareHashtags("「叡智の星海」で、哲学が人格化した住人たちに人の業を訊く。", "ja")).toBe(
      "「叡智の星海」で、哲学が人格化した住人たちに人の業を訊く。 #せおはやみ #哲学",
    );
  });

  it("en の説明文の末尾に en のハッシュタグを付ける", () => {
    expect(withShareHashtags("A philosophy anthology of short dialogues.", "en")).toBe(
      "A philosophy anthology of short dialogues. #TheoHayami #philosophy",
    );
  });

  it("元の文は変えず、末尾にだけ付く", () => {
    const text = "Short dialogues you can read between one train stop and the next.";
    const result = withShareHashtags(text, "en");
    expect(result.startsWith(text)).toBe(true);
    expect(result.endsWith(SHARE_HASHTAGS.en)).toBe(true);
  });

  it("末尾の空白は取り除いてから付ける", () => {
    expect(withShareHashtags("説明文  \n", "ja")).toBe("説明文 #せおはやみ #哲学");
  });

  it("空文ならハッシュタグだけを返す", () => {
    expect(withShareHashtags("", "ja")).toBe(SHARE_HASHTAGS.ja);
    expect(withShareHashtags("   ", "en")).toBe(SHARE_HASHTAGS.en);
  });

  it("既に同じハッシュタグで終わっていれば二重に付けない", () => {
    const text = `説明文 ${SHARE_HASHTAGS.ja}`;
    expect(withShareHashtags(text, "ja")).toBe(text);
  });
});
