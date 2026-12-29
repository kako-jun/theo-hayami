# theo-hayami 英訳 対応表（translation glossary）

> 本編・自由行動・ティータイムの脚本英訳のための**生きた対応表**。翻訳バッチの PR は、本表の更新を同じ PR に含めなければマージしない。
> 新出の用語は訳出と同時に `暫定` で追加し、レビューで `確定` に上げる。`要判断` の行に触れるバッチは、着手前に kako-jun の判断を仰ぐ。
> 変更時は行を書き換え、旧訳は「旧訳・備考」欄に `旧: 〜（PR #N で置換）` として残す。
>
> 列の約束: 状態 = `確定`（kako-jun 確定 or サイト正本で確定）/ `暫定`（翻訳者判断・レビュー待ち）/ `要判断`（kako-jun 判断待ち）。
> サイト文字列の正本は `src/i18n/ui.ts`・`names.ts`・`citations.ts`。本表と値が重なる行は正本への参照を根拠欄に明記し、脚本側で別判断をした場合のみ差分と理由を本表に書く（二重管理を避ける）。
> 方針の文章記録は `site_structure.md` の「多言語化」節が持つ。本表は訳語と運用ルールの対応表に徹する。

## 1. 固有名・世界用語

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| せおはやみ（作品名） | Theo Hayami | 確定 | manifest / ui.ts siteName。題字ロゴ theo-logo-en | 意味「セオリーの早見表」は英題に移さない（notes dev/theo-hayami.md） |
| セオ | Theo | 確定 | nameplates/en 題字 / names.ts GUEST_NAMES_EN | protagonist。Theory / Theoria に接続する名 |
| ヴィンチア | Vincia | 確定 | nameplates/en 題字 / names.ts | metaLabel = Host |
| 叡智の星海 | Starsea of Wisdom | 確定 | names.ts TERMS_EN.starsea | |
| 影の図書館 | Shadow Library | 確定 | names.ts TERMS_EN.shadowLibrary | |
| 住人 | residents | 確定 | Issue #8 / PR #9 | 説明文では `residents who embody different philosophies`。旧: personified philosophies（不採用） |
| ○○の灯 | The Light of ○○ | 確定 | names.ts sourceLight（全員分確定） | 作中の地の言葉。一般名詞としての「灯」の運用は §7 参照 |
| イデア／イデア界 | （台詞に出さない） | 確定 | world_design.md 公開語彙ルール | docs 内部語。脚本・UI では『灯』に寄せる。英語でも "idea" を素朴に出さない運用は要判断（§7） |
| 自由行動 | Free Time | 確定 | session1374（kako-jun 決定。ペルソナ／ダンガンロンパ公式英訳） | |
| 業 | （一律の訳なし） | 確定 | Issue #8 用語方針 | 旧: karma / burden（不採用）。作品全体の説明では human condition、導線では question（次行） |
| 業（作品全体の説明） | the human condition | 確定 | Issue #8 / PR #9 / site_structure.md | タグライン: `Ask timeless minds about the human condition` |
| 業（導線・索引） | question | 確定 | Issue #8 / PR #9 | `By question` / `Choose by question` / `Ask {name} another question`。旧: By human condition（導線では不採用） |
| 悩み（導線） | what's on your mind | 確定 | Issue #8 | 旧: Choose by worry |
| 完全なる答えの本 | the Book of Answers | 確定 | kako-jun 確定（2026-12-19）/ final_truth.md（万物の理論） | 『答えの本』と同じ本の正式名として同一の確定訳を使う。本文で「完全な」が描写として使われる箇所（act4-01 の 92・102 行目等）は名指しではなく "a complete answer" 等の描写処理とする |
| 答えの本 | the Book of Answers | 確定 | kako-jun 確定（2026-12-19）/ four_act_structure.md 第四幕「答えの本と卒業」 | act4 見出し `Act Four: The Book of Answers`（names.ts ACT_HEADINGS_EN で確定）と一致。派生形: 選択肢「答えの本を開く」= "Open the Book of Answers"、act4-02 題は "The Book of Answers: A Complete Explanation" 形式 |
| 消失 | disappearing / vanish | 暫定 | Issue #8「物語の消失と響き合う disappearing は維持候補」/ STORY_TITLES_EN（The Rule of Vanishing 等） | 文脈で使い分け。確定化は本編レビュー時 |
| 想起 | （未定） | 要判断 | world_design.md（アナムネーシス） | recollection / anamnesis の採否は act1 翻訳時 |
| けふのティータイム（コーナー名） | Today's Tea Time | 確定 | Issue #8（コーナー名は維持） | 案内文は `Topical questions … at the residents' tea table` 側を参照 |
| 情報の層 | A layer of information | 暫定 | act1-01 訳出（Issue #10） | 飾らない標準訳。資本化やシステム用語化をしない |
| 本体 | the original | 暫定 | act1-01 訳出（Issue #10） | 写し身と対で使う中立な対語。"real body" 等の技術語にしない |
| 写し身 | a copy | 暫定 | act1-01 訳出（Issue #10） | 「本体か写し身か」の対で "the original, or a copy?"。どちらが原か曖昧な原文の含みを保つ |
| 崩れた（現実の崩壊） | collapsed / fell | 暫定 | act1-01 訳出（Issue #10） | 淡々とした事実として平易な動詞で。絶望の誇張をしない |

## 2. 住人（名前・能力・思想）— 正本: `src/i18n/names.ts` RESIDENT_NAMES_EN

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| アリスト | Aristo | 確定 | nameplates/en 題字 | origin = Aristotle |
| カンティア | Kantia | 確定 | 同上 | origin = Kant |
| ヘグル | Hegru | 確定 | 同上 | origin = Hegel |
| デカリス | Dekaris | 確定 | 同上 | origin = Descartes |
| スピノ | Spino | 確定 | 同上 | origin = Spinoza |
| ヒュー | Hue | 確定 | 同上 | origin = Hume |
| マキヤ | Makiya | 確定 | 同上 | origin = Machiavelli |
| オウ | Ou | 確定 | 同上 | origin = Wang Yangming |
| 観察（アリスト能力） | Observation | 確定 | names.ts | |
| 認識（カンティア能力） | Cognition | 確定 | names.ts | thought 側は Epistemology |
| 弁証（ヘグル能力） | Dialectic | 確定 | names.ts | thought は Dialectics |
| 懐疑（デカリス能力） | Doubt | 確定 | names.ts | thought は Methodological Doubt |
| 汎神（スピノ能力） | God or Nature | 確定 | PR #9（Issue #8 の案から入替） | thought 側が Pantheism。ability と thought を同一語にしない |
| 経験（ヒュー能力） | Experience | 確定 | names.ts | thought は Empiricism |
| 現実（マキヤ能力） | Reality | 確定 | names.ts | thought は Realism |
| 知行（オウ能力） | Knowledge and Action | 確定 | PR #9 | thought は `Unity of Knowledge and Action, zhixing heyi`（二重括弧回避形） |

## 3. キャラ別 代名詞・呼称・声 — 正本: character_bible.md 口調表＋PR #9 代名詞確定

| キャラ | 代名詞 | 一人称(JP) の英語での扱い | せおへの呼称 | 声のルール（英語） | 状態 |
|---|---|---|---|---|---|
| セオ Theo | **he/she を使わない**（避ける／they） | ボク → `I`（表記アノマリは再現不能・記録のみ） | — | 中性・素直。ためらいと素直な腑に落ち（"すっきりした" の定型は §4）。女性的終止に寄せない。視覚語彙を避け触覚・温度で受ける場面を保つ | 確定（代名詞）/ 暫定（声の運用） |
| ヴィンチア Vincia | he / his | 僕 → `I` | Theo（名前） | 飄々・挑発と軽口。問いを開き、最後に揺り戻す。結論を与えない | 確定（代名詞） |
| アリスト Aristo | he / his | 私 → `I` | you（穏やか） | 穏やかな博物学者。まず分けて並べる言い方 | 確定 |
| カンティア Kantia | he / his | 私 → `I` | you（端正） | 硬め・精密。用語を定義してから進む。説教臭くしない | 確定 |
| ヘグル Hegru | he / his | 僕 → `I` | you | 熱く高揚・長めの文。登る比喩 | 確定 |
| デカリス Dekaris | he / his | 俺 → `I` | **お前 → 直接的で荒い you の用法**（命令形・短い詰問。他キャラはこの荒さを使わない） | 短く鋭く畳みかける。「本当か？」型の詰問。刺すが冷たくしない | 確定（専有ルール）/ 暫定（英語での再現法） |
| スピノ Spino | he / his | 私 → `I` | you | 大らか・詩的。海と波の比喩。ゆったりした文長 | 確定 |
| ヒュー Hue | he / his | 僕 → `I` | you | 砕けた口語・皮肉。「で、実際どうだった？」= "So, what actually happened?"（blurb で使用例あり） | 確定 |
| マキヤ Makiya | he / his | 俺 → `I` | you | 辛口・ドライ。効用で測る短い文 | 確定 |
| オウ Ou | he / his | 私 → `I` | you | 沈着。短い断定。「知って動かねば知らぬのと同じだ」= "To know and not act is not to know"（blurb 形） | 確定 |

- 全員**方言（地域訛り）で声を分けない**（non_negotiable_rules）。弁別は語尾・温度・比喩・文長。
- `she` / `her` は repo 内のどこにも残さない（PR #9 で grep 確認済みの検査観点）。

## 4. 定型句・題

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| この物語で語られたことを、まず疑え | Question everything this story has told you, first of all. | 確定 | non_negotiable_rules（エンディング文言・固定） | 2026-12-19 kako-jun 確定。act4-08 の英訳ではこの文言を使う |
| すっきりした（せおの定型） | Somehow, I feel clear now. | 確定 | character_bible 感情アーク / act1-01 訳出（Issue #10） | 決め台詞級の定型。2026-12-19 kako-jun 確定（暫定訳をそのまま格上げ）。変形は主語（セオ自身）と体の感覚を保つ: 感嘆形は "I feel clear!"、否定形は "I don't feel clear."。不採用: "Somehow, it all feels clearer now."（clearer が視覚比喩寄り）/ "That clears things up."（体の軽さが消える） |
| 題の副題区切り `〜副題〜` | `Title: Subtitle`（コロン） | 確定 | PR #9 / STORY_TITLES_EN | 本編28題は names.ts に確定訳あり（脚本 frontmatter の title もこれに一致させる） |
| 業の題 | `I …` の一人称文 | 確定 | Issue #8 / THEME_TITLES_EN（38題確定） | ハブの選択肢テキストもこれを使う |
| ティータイムの題・相談文 | TEA_TIME_EN の各行 | 確定 | names.ts（公開済み・待機中の正本） | 新規公開時はここへ先に訳を足す運用 |
| 栞テロップ『書名』章節 | 標準英題＋ `Part I` / `Book I, Ch. 7` 式 | 確定 | citations.ts（302件）＋ PR #9 | 創作しない。訳せない章節は日本語表記＋ `(Japanese)` |

## 5. 記法・形式（脚本フォーマット）

| 項目 | ルール | 状態 | 根拠 |
|---|---|---|---|
| 置き場所 | `content/scripts/en/` に ja/ と同相対パス。同名ファイルが選択言語として優先、無ければ ja fallback | 確定 | name-name #1247/#1248 |
| エントリ frontmatter | `fullscreen_toggle: false` を en/script.md にも入れる | 確定 | theo-hayami PR #7 / name-name #1246 |
| セル frontmatter | `engine: name-name` と `title` の2行のみ | 確定 | content/scripts/README.md |
| 訳さないもの | シーンID、ジャンプ先、ディレクティブのキー・資産 slug・表情キー、`[待機: 表示完了]` 等の構文、frontmatter キー | 確定 | 同上 |
| 訳すもの | セリフ本文、場面見出しの表示部、title、選択肢テキスト、テロップ表示文（話者行の太字名は下のキャラ名の専用行が例外で、訳さない） | 確定 | 同上 |
| 冒頭演出ブロック | `[背景:]`→`[待機: 表示完了]`→`[登場: セオ]`→`[待機: 表示完了]` の順を変えない | 確定 | scripts.seo-wait.test.ts（不変条件） |
| 脚本内のキャラ名（`[登場:]` の表示名・話者行の太字名） | **en 脚本では表示名・話者名も訳名に揃える**（セオ→Theo、ヴィンチア→Vincia 等、names.ts / nameplates の正本どおり）。`[退場:]` の表示名と、おはこ見出しの住人名も同じ扱い。台詞本文の中で名前で呼びかける箇所（例: ヴィンチアの "Theo, this place has guides…"）は通常の本文として訳す | 確定 | 当初は Issue #10 の実測に基づき「言語間で同一キーに据え置く」運用だった（根拠: (1) script-parity が Enter の `character` を構造比較するため訳すと parity が落ちる、(2) ランタイムは名前文字列でキー管理し、エントリの `protagonist` と食い違うと役割配置が壊れる）。name-name #1254（PR #1257）がマージされ parity が表示名を比較しなくなったため、Issue #28 で全 en 脚本（本編20章＋おはこ8話＋hub）の表示名・話者名・退場名・見出し住人名と hub の `protagonist` を同じバッチで一斉に切り替えた。混在は不可（名前キー管理が壊れるため、言語ごとに全脚本で揃える） |
| `[登場:]`・話者行の位置語 `左`/`右` | 日本語のまま据え置く（act1-01 で採用。エンジン構文の一部として無訳。parity の skeleton でも position として比較される） | 暫定 | Issue #10（act1-01） |
| hub の `protagonist` 値 | en hub は `"Theo"`（キャラ名の英訳と同時に揃える。上行参照） | 確定 | en hub は Issue #24 で作成。name-name #1254（PR #1257）のマージ後、Issue #28 でキャラ名の一斉切替と同時に `"Theo"` へ変更した |
| parity | en/ は ja/ と構成一致（ファイル単位）。en に無いファイルは ja fallback で可、en だけの孤立ファイルは不可 | 確定 | name-name #1249 script-parity |
| 読むページの言語受け渡し | ReaderFrame が iframe 生成時に現在の表示言語（`documentLocale()`）を `?lang=` で name-name に渡す。公開しているページの脚本（main・free・公開済みティータイム）はすべて `content/scripts/en/` に同相対パスの英訳を置く（テストが検査。未公開の下書きは対象外） | 確定 | Issue #10 |
| しおりテロップ（`[テロップ: 『著作名（よみがな）』章節, 種別=しおり]`） | 英語脚本では著作名を**サイト既存の標準英語題名**（`src/i18n/citations.ts` の対応）で書き、よみがなは付けない。章節表記は §4 の英語標準形（`Part I` / `Book I, Ch. 7` 式）に合わせる。テロップ行は `scripts/apply-citations.mjs` が日本語脚本（`content/scripts/ja`）にだけ自動挿入する仕組みで英語脚本は対象外のため、英訳バッチでは対応する日本語脚本のテロップの位置と内容を確認し、英語脚本側へ手で反映する（act1-01 にはテロップ無し。本編では act3 から出現）。今後の全バッチ、特に act3 以降に適用する | 確定 | kako-jun 判断 2026-12-19 / apply-citations.mjs（ja のみ対象） |

## 6. 訳し方の一般則（Issue #8 レビューから）

| # | ルール | 出典 |
|---|---|---|
| 1 | 直訳の含意ずれを疑う（会計用語・物理的誤読など、別の意味に寄る訳を差し戻す） | Issue #8（moke / wakattete） |
| 2 | 断定を強めない（不在・失敗などを事実化しない） | Issue #8（cosmic-loneliness / parenting / war） |
| 3 | 駄洒落は無理に再現しない。意味を明示し、言葉遊びは可能な場所にだけ残す | Issue #8 / PR #9（sage-time） |
| 4 | 対象を勝手に限定しない（人だけ／物だけにしない） | Issue #8 / PR #9（oshi-katsu） |
| 5 | 原文の曖昧さは誤訳と断定せず、文脈で確定する | Issue #8 4周目（mujun） |
| 6 | 哲学用語は標準訳に寄せ、解釈の断定（〜論者と決めつける等）を避ける | Issue #8（スピノ汎神論） |
| 7 | 推測で直さない。作中の実体を確認してから訳す | Issue #8 3周目（act4-01）／代名詞の3回の誤り |
| 8 | 繰り返しの定型は文脈ごとに訳し分ける | Issue #8（How should I face it の分散） |
| 9 | 人物の性別は確定事項に従う。資料からの推測で決めない | PR #9（kako-jun 確定） |
| 10 | 他リポの方式に合わせるときは実物を読んで同じにする（言い換えて足し引きしない） | session1374 の学び |

## 7. 語彙（脚本バッチで追加）

### act1-01（Issue #10）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| なんだか、すっきりした | Somehow, I feel clear now. | 確定 | §4 の定型行と同一項目 | 2026-12-19 kako-jun 確定（§4 の定型と同時）。本話の訳出は確定文言と一致（無変更） |
| 先達 | guides | 暫定 | act1-01 訳出 | 大げさな "masters" / "sages" を避け、ヴィンチアの軽さを保つ |
| 連中 | A crowd | 暫定 | act1-01 訳出 | ヴィンチアの砕けた集合名詞。蔑称に寄せない |
| いい飲み込みだ | You take things in well. | 暫定 | act1-01 訳出 | 素早い理解への褒め。従順さや頭の良さ一般の褒めに広げない |
| 図書館を歩く（選択肢） | Walk through the library | 暫定 | act1-01 訳出 | ジャンプ先 `hub` は不変。図書館は単独表記なので小文字の library |
| 洗った布の匂い | the scent of clean cloth | 暫定 | act1-01 訳出 | 知覚語彙。洗濯の主体や場面を足さない |
| 指先で、足の裏で、空気の温度で | With your fingertips, the soles of your feet, the temperature of the air | 暫定 | act1-01 訳出 | セオの非視覚の3経路を原文の順でそのまま。視覚動詞を入れない |
| 形が、光が、ぜんぶ、目のほうに来る | forms, and light, all of it comes toward my eyes | 暫定 | act1-01 訳出 | 運動の向きはセオへ向かうまま。能動的な「見る」に変えない |
| 見失った | lost sight of | 暫定 | act1-01 訳出 | 一時的な見失いのみ。視力の恒常的変化とは言わない |
| その見えるようになった目で | with those eyes of yours, eyes that have come to see | 暫定 | act1-01 訳出 | 見るようになった変化だけを言い、原因や以前の状態を名指ししない |
| 灯（一般名詞としての台詞内使用） | the light | 確定 | PREP §6-2／gouman__ou 訳出（Issue #38）。kako 判断 2026-12-20 | 固有名 `The Light of ○○` は §1 で確定。一般名詞形は **kako 判断（2026-12-20）により小文字 `the light` で確定**。初出は gouman__ou（オウの明徳の比喩、「相手の胸の灯」を含む5つの台詞に計7箇所）。採用理由: 物理的な灯り = light の運用と同形で、原文自身の「明かり」への言い換えに沿う。(b) the lamp（器物に寄る）、(c) 明徳側の語で受ける（核比喩「覆いの奥で灯が点っている」が消える）は不採用。物理的な「灯り／明かり」も light（暫定、本表 act1-02〜04 節）で同形 |
| イデア（英語での台詞内運用） | （act1-01 に出現せず・未使用） | 要判断 | §1 イデア行 / PREP §6-2 | 日本語では台詞に出さない（確定）。英語でも "idea" を素朴に出さないか、別の運用にするかは未判断。初出バッチで決める |
| どうしても、思い出せない | try as I might, I can't recall | 暫定 | act1-01 訳出 | 旧: "no matter what"（PR #11 レビューで置換。譲歩に寄るため不採用）。「どう試しても」の含み |
| ボクは、まだ、ここにいる | I am still…… here. | 暫定 | act1-01 訳出 | 旧: "present"（PR #11 レビューで置換）。「ここに」の位置の含みを残す |

### act1-02〜act1-04（Issue #15）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 思い出す（アナムネーシスの主題） | remembering / remember | 暫定 | act1-02 訳出（Issue #15） | 語としての「想起」は原文に無く、用語判断を伴わない平易な動詞で。§1 の「想起」行（要判断）には触れていない |
| 札（名前の比喩） | a label | 暫定 | act1-02 訳出（Issue #15） | 「札がずれている」は "the label sits crooked"。中身の真贋と切り分ける比喩として保つ |
| 棚の札 | shelf tags | 暫定 | act1-03 訳出（Issue #15） | 物理的な棚札は tags、比喩の札は label と文脈で分ける |
| 名簿 | the roster | 暫定 | act1-03 訳出（Issue #15） | act2-04 でも同語で統一 |
| 空席 | an empty seat | 暫定 | act1-03 訳出（Issue #15） | act2-02 の題は names.ts で "The Empty Seat" 確定 |
| 幻の十一人目 | a phantom eleventh person | 暫定 | act1-03 訳出（Issue #15） | 性別・実在が不明の存在のため、代名詞は they で受けて性別を決めない |
| 返却口 | the return desk | 暫定 | act1-04 訳出（Issue #15） | 題は names.ts で "The Light at the Return Desk" 確定。本文も同語で統一 |
| 名札 | a nameplate | 暫定 | act1-04 訳出（Issue #15） | act2-02 でも同語で統一 |
| しおり（本に挟まった物理的な栞） | a bookmark | 暫定 | act1-04 訳出（Issue #15） | しおりテロップ（出典表示の仕組み）とは別に、作中の物理的な栞として |
| 灯り／明かり（物理的な光） | light | 暫定 | act1-04 訳出（Issue #15） | 返却口の表示灯（「灯りがついてる」）や席に残る明かり等の物理的な光は小文字 light とし、固有名 The Light of ○○ と書き分ける。作中概念としての『灯』の一般名詞使用も、kako 判断（2026-12-20）により the light で確定（上の act1-01 節の行参照） |
| 次元 | dimension | 暫定 | act1-02 訳出（Issue #15） | 「層」= layer（§1）とは原文の語の使い分けを保つ |

### act2-01〜act2-04（Issue #15）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| すべてに答えてくれる本 | a book that answers everything | 暫定 | act2-01 訳出（Issue #15） | 原文どおり名指しではなく描写のまま訳す。『答えの本／完全なる答えの本』の呼称判断（§1・要判断）には触れていない |
| 岸 | the shore | 暫定 | act2-02 訳出（Issue #15） | スピノの残像の台詞「岸へ来る」。スピノの海の比喩の核として統一 |
| 名札（比喩用法） | labels | 暫定 | act2-02 訳出（Issue #15） | 「どの名札も、今のきみには強すぎる」は言葉のレッテルとしての比喩用法。物理的な名札は nameplate（act1 節）で使い分ける |

### act3-01（Issue #15）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 標本箱 | a specimen box | 暫定 | act3-01 訳出（Issue #15） | アリストの標本箱 |
| 測量線 | measuring lines | 暫定 | act3-01 訳出（Issue #15） | カンティアの線。act2-03 の「細い線」= a thin line とは原文の語で使い分ける |
| 対立 | opposition | 暫定 | act3-01 訳出（Issue #15） | ヘグルの残像の台詞。弁証の標準語として |
| 境界 | a boundary | 暫定 | act3-01 訳出（Issue #15） | カンティアの境界。「壁じゃなく縁」の縁は the rim |
| 規則 | a rule | 暫定 | act3-01 訳出（Issue #15） | 題 "The Rule of Vanishing"（names.ts）と一致させる |
| 有論（『大論理学』の部表記） | Doctrine of Being | 暫定 | act3-01 しおりテロップ訳出（Issue #15） | `src/i18n/citations.ts` の SECTION_EXACT「（有論）→ (Doctrine of Being)」に一致させる（学術訳の "The Doctrine of Being" ではなくサイト正本に従う）。テロップは §5 の確定ルールどおり標準英題＋部表記で手で反映した（『純粋理性批判』= "Critique of Pure Reason" も同様） |

### act3-02〜act3-03（Issue #19）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 古い名簿 | the old roster | 暫定 | act3-02 訳出（Issue #19） | 題 "The Old Roster"（names.ts STORY_TITLES_EN）と一致。名簿 = the roster（act1-02〜04 節） |
| 欄（名簿の） | a row | 暫定 | act3-02〜03 訳出（Issue #19） | act2-04 の「いちばん下の欄」= "the bottom row" と一致させる。「十一人目の欄」は "the row for the eleventh person" |
| 札（標本箱の） | tags | 暫定 | act3-02 訳出（Issue #19） | 標本箱に残る物理的な札。棚の札 = shelf tags（act1-02〜04 節）と同系で、比喩の札 = a label とは分ける |
| 鏡の間 | the Hall of Mirrors | 暫定 | act3-02〜03 訳出（Issue #19） | 選択肢も同語 "Go to the Hall of Mirrors"。act2-03 では固有名として出ず未使用 |
| 犯人 | the culprit | 暫定 | act3-03 訳出（Issue #19） | act3-01 の「犯人探し」= "looking for a culprit" と同語で統一 |
| 証拠 | evidence | 暫定 | act3-02〜03 訳出（Issue #19） | act3-03 の台詞 "I've brought evidence, all properly gathered." で使用。act3-02 の題 "Evidence" とも一致 |
| 真相 | the truth | 暫定 | act3-03 訳出（Issue #19） | act3-03 の台詞 "it's time to hear the truth" と選択肢 "Hear the truth" で使用 |

### act4-04〜act4-05（Issue #19 PR-2）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 枕元の扉 | the door by my pillow | 暫定 | act4-04 訳出（Issue #19） | 題 "The Door by the Pillow"（names.ts STORY_TITLES_EN）の the に対し、本文ではセオ自身の枕元として my で対応 |
| 思考の遺跡 | the ruins of thought | 暫定 | act4-05 訳出（Issue #19） | 題 "The Ruins of Thought"（names.ts）と一致。本文の「遺跡みたいに」も ruins で統一 |
| 次の頁へ（選択肢） | To the next page | 暫定 | act4-04／act4-05 訳出（Issue #19） | ジャンプ先 slug は不変。本文中の「次の頁をめくる」も turn to the next page で対応 |
| 世界の切れ目 | the seams of the world | 暫定 | act4-05 訳出（Issue #19） | 「前なら見えなかった線が見える」の線の在り処として。代替案 "the breaks in the world"／"the cracks of the world" は検討のうえ見送った |
| 使い方 | how to use what they left | 暫定 | act4-05 訳出（Issue #19） | 本章の主題語（「みんなが残したのは、答えじゃなかった。使い方だったんだ。」）。act4-08 の「言葉の使い方」にも同じ形で統一する |

### act3-04（Issue #19 PR-3）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 梯子（住人の比喩） | a ladder | 暫定 | act3-04 訳出（Issue #19） | ヴィンチアの比喩（「それは、梯子ではない」）。『答えの本』の対概念として |
| 黒幕 | the mastermind | 暫定 | act3-04／act4-02 訳出（Issue #19） | 作中で疑いとして持ち出される語。黒幕が実在すると断定する訳にはしない |
| 管理者 | an administrator | 暫定 | act3-04 訳出（Issue #19） | 「管理者じゃない」の否定文脈で使用 |
| いちばん古い問い | the oldest question | 暫定 | act3-04 訳出（Issue #19） | |
| 好奇心 | curiosity | 暫定 | act3-04 訳出（Issue #19） | |
| 汲み尽くされた（消失の描写） | drawn dry | 暫定 | act3-04 訳出（Issue #19） | 水を汲み尽くす比喩として |
| 宇宙の設計図 | a blueprint of the universe | 暫定 | act3-04 訳出（Issue #19） | 『答えの本』の説明（「すべての梯子を、一枚の図に畳もうとするもの」） |
| 一枚の図 | a single diagram | 暫定 | act3-04／act4-01／act4-02 訳出（Issue #19） | 図 = diagram で統一（act4-03 の「図の一部」・act4-06 題 "A Single Diagram" とも一致） |
| 完全な説明 | a complete explanation | 暫定 | act3-04／act4-02 訳出（Issue #19） | act4-02 題の副題側（names.ts 正本は "The Complete Explanation"、kako 確定形式 "A Complete Explanation" との冠詞の差異は判断待ちとして別途報告） |
| 欠けを埋める | to fill in what's missing | 暫定 | act3-04 訳出（Issue #19） | |
| 最後の誘惑 | the final temptation | 暫定 | act3-04 訳出（Issue #19） | 『答えの本』の位置づけ |
| 残った声（選択肢） | the remaining voices | 暫定 | act3-04 訳出（Issue #19） | 選択肢文 |

### act4-01〜act4-03（Issue #19 PR-3）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 禁じられた書庫 | the forbidden archive | 暫定 | act4-01 訳出（Issue #19） | |
| 具体物 | concrete things | 暫定 | act4-01／act4-03 訳出（Issue #19） | act4-01 の「しつこい具体物」= "stubborn, concrete things" |
| 背表紙（題のない背表紙） | spines (with no titles) | 暫定 | act4-01 訳出（Issue #19） | |
| 万物の理論 | a theory of everything | 暫定 | act4-02 訳出（Issue #19） | 『完全なる答えの本』の根拠 final_truth.md の語。本文では不定冠詞の描写形 |
| 数式／式 | formula | 暫定 | act4-02 訳出（Issue #19） | 「ひとつの式で説明する」= "a single formula" |
| 答えの甘さ | the sweetness of an answer | 暫定 | act4-02 訳出（Issue #19） | |
| 現実の崩壊 | the collapse of reality | 暫定 | act4-02 訳出（Issue #19） | 「崩れた = collapsed / fell」（§1・暫定）の名詞形 |
| 最初の頁を見る（選択肢） | Look at the first page | 暫定 | act4-02 訳出（Issue #19） | 選択肢文 |
| 帰り道 | my way home | 暫定 | act4-03 訳出（Issue #19） | 本章の核語（「ボクの、帰り道になってる」） |

### act4-06〜act4-08（Issue #19 PR-4）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 芯 | the core | 暫定 | act4-06 訳出（Issue #19） | 「全部が、芯に集まってる」 |
| 宇宙の芯 | the core of the cosmos | 暫定 | act4-07 訳出（Issue #19） | |
| 現実の街 | the town in reality | 暫定 | act4-06／act4-07 訳出（Issue #19） | act4-03 の街への言及。"the real town" とせず現実側の含みを保つ |
| 一本の光 | a single line of light | 暫定 | act4-06 訳出（Issue #19） | 物理的な光として小文字 light |
| 持ち帰る | taking it home | 暫定 | act4-06 訳出（Issue #19） | act4-08 題 "Taking the Question Home"（names.ts）と同系 |
| 次に残る問い | the next question that remains | 暫定 | act4-06 訳出（Issue #19） | ヴィンチアの台詞。旧: the question that remains next（PR-4 レビューで語順を修正） |
| 答えの外へ（選択肢） | Beyond the answer | 暫定 | act4-06 訳出（Issue #19） | act4-07 題 "How Will You Live? Beyond the Answer"（names.ts）の "Beyond the Answer" に寄せた |
| この甘さ | this sweetness | 暫定 | act4-06 訳出（Issue #19） | 『答えの本』の甘さ。act4-01〜03 節「答えの甘さ = the sweetness of an answer」の変形 |
| 満ちた？／満ちない | did it fill you? / it didn't fill me | 暫定 | act4-07 訳出（Issue #19） | 主語・対象が省略された原文を "it" で受ける。初出形は "……It didn't."（同行の後半節で "it didn't fill me" と受ける） |
| 欠けている椅子 | a missing chair | 暫定 | act4-07 訳出（Issue #19） | |
| 奥から三番目の椅子 | the third chair from the far end | 暫定 | act4-07 訳出（Issue #19） | 先行章の確立訳（act1-04／act2-04）に一致させる。旧: the third chair from the back（PR-4 レビューで差し戻し） |
| 答えの頁 | a page of answers | 暫定 | act4-07 訳出（Issue #19） | |
| 寂しさの形 | the shape of the loneliness | 暫定 | act4-07 訳出（Issue #19） | |
| 本を閉じる（選択肢） | Close the book | 暫定 | act4-07 訳出（Issue #19） | 選択肢文。単に「本」であり『答えの本』の名指しではない |
| 最古の頁 | the oldest page | 暫定 | act4-08 訳出（Issue #19） | |
| 問い方 | the way of asking | 暫定 | act4-08 訳出（Issue #19） | |
| どう生きるの（引用句） | How will you live? | 暫定 | act4-08 訳出（Issue #19） | act4-07 題 "How Will You Live?"（names.ts）と一致させた引用句 |
| どう生きるの（セオ自身の問い） | How will I live? | 暫定 | act4-07 訳出（Issue #19） | 自分に向けた問いとして一人称化しつつ、題・act4-08 の引用句と will 形で揃える。旧: How should I live?（PR-4 レビューで不採用。should の規範含意が原文にない） |
| 問いを持って進む（選択肢） | Move forward, carrying the question | 暫定 | act4-08 訳出（Issue #19） | 最終選択肢。ジャンプ先 hub は不変 |
| 長い机 | the long table | 暫定 | act4-08 訳出（Issue #19） | |
| 影の図書館からの卒業 | a graduation from the Shadow Library | 暫定 | act4-08 訳出（Issue #19） | |
| 言い方 | the way you put things | 暫定 | act4-08 訳出（Issue #19） | 「〜に似てきた」の文脈 |
| 言葉の使い方 | how to use words | 暫定 | act4-08 訳出（Issue #19） | act4-04〜05 節「使い方 = how to use what they left」と同じ "how to use …" の形で統一（本章は目的語が「言葉」） |

### hub（Issue #24）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| お題を選ぶ（hub 場面見出し） | Choose a question | 暫定 | hub 訳出（Issue #24） | 業（導線）= question（§1・確定）に寄せた見出し形 |
| 各 *-menu 場面見出し | `{THEME_TITLES_EN の文面}: Who will you ask?` | 暫定 | hub 訳出（Issue #24） | 題部は names.ts THEME_TITLES_EN の文面をそのまま使う |
| 業の選択肢（38件） | THEME_TITLES_EN の文面を一字一句そのまま | 確定 | `src/i18n/names.ts` THEME_TITLES_EN（サイト正本） | ja の選択順どおりに並べる。脚本側で別訳を作らない |
| ○○に訊く（選択肢） | Ask {name}（例: Ask Aristo） | 確定 | `src/i18n/ui.ts` themeAskResident の en 正本 `"Ask {name}"`。住人名は names.ts RESIDENT_NAMES_EN | |
| hub 冒頭独白の3業名 | I'm afraid of disappearing / I envy other people / I keep acting based on what I stand to gain or lose | 確定 | names.ts THEME_TITLES_EN（shi / netami / moke）の文面に寄せた | 独白の文中では文の流れに合わせて並べるが、文面自体は正本どおり |
| *-menu 独白の定型 | `"{title}" -- this …, who should I ask about it? Depending on the resident, … is/are entirely different.` | 暫定 | hub 訳出（Issue #24） | 38件すべてで構文を揃え、感情・状態と主題の名詞句だけを原文どおりに訳し分ける。原文に無い情報を足さない。be 動詞は主語に合わせる（単数主語は is、複合主語の ikari-menu は are） |
| 胸のちりちり（netami） | the prickling in my chest | 暫定 | hub 訳出（Issue #24） | 触覚の語彙で受ける。視覚比喩に寄せない |
| 勘定ぐせ（moke） | the habit of keeping accounts | 暫定 | hub 訳出（Issue #24） | 損得の計算癖。会計用語として断定しない |
| 板挟み（mujun） | being caught between two sides | 暫定 | hub 訳出（Issue #24） | |
| 掴めなさ（uso） | the feeling of not being able to get hold of it | 暫定 | hub 訳出（Issue #24） | 本物／偽りの対象を限定しない |
| 足元のおぼつかなさ（shi） | the unsteadiness under my feet | 暫定 | hub 訳出（Issue #24） | jiyuu の「足元がふわふわする感じ」も the unsteady feeling under my feet で同系に揃えた |
| 見立て（izon／namake／mie） | how they see … | 暫定 | hub 訳出（Issue #24） | 「捉え方」と同系の "how they see …" で定型内に統一 |
| 正体（mie／wakeru） | what they take its true nature to be / the true nature of … | 暫定 | hub 訳出（Issue #24） | 断定を強めず、住人ごとの見立ての差として置く |
| ほどき方（mujun／mayoi） | how they untie … | 暫定 | hub 訳出（Issue #24） | yurushi の「ほどけない恨み」も impossible to untie で同系 |
| 足踏み（henka／mayoi） | standing in place | 暫定 | hub 訳出（Issue #24） | 両メニューで同語に揃えた |
| 崩し方（atarimae） | how they break down the obvious | 暫定 | hub 訳出（Issue #24） | 当たり前 = the obvious（THEME_TITLES_EN atarimae と一致） |

### おはこ（Issue #26）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 別の問いを訊く（選択肢） | Ask another question | 暫定 | おはこ訳出（Issue #26） | §1 導線形 `Ask {name} another question` の名前なし形。おはこ全話共通の定型（`→ hub`）。ui.ts に同文の正本はなく、最も近い正本は freeAfterOtherTheme / freeAfterOtherThemes（レビュー確認済み・Issue #26） |
| 一つの塊 | one lump | 暫定 | ohako-aristo 訳出 | 話の核比喩。「塊じゃなくなった」と対で統一 |
| 悔しい（自分への） | frustration (with yourself) | 暫定 | ohako-aristo 訳出 | envy に寄せると対象が友へ移るため避けた |
| 現象 | phenomenon | 暫定 | ohako-kantia 訳出 | カント哲学の標準訳 |
| 物自体 | thing in itself | 暫定 | ohako-kantia 訳出 | 同上 |
| 現れ | appearance | 暫定 | ohako-kantia 訳出 | 現象 = phenomenon と原文の語で書き分け |
| 素顔 | bare face | 暫定 | ohako-kantia 訳出 | "real face" は本物／嘘の裁定と混線するため避けた |
| 絵の自分 | a pictured version of yourself | 暫定 | ohako-kantia 訳出 | avatar と即座に同一視せず「絵」の含みを残す |
| 地面（比喩） | "ground"（引用符付き） | 暫定 | ohako-dekaris 訳出 | 床 = floor と原文の語で書き分け、比喩であることを引用符で示す |
| 義足の者 | someone with a prosthetic leg | 暫定 | ohako-dekaris 訳出 | 特定個人・性別を足さない中立な一般形 |
| 汎神を扱う者 | one who deals in God or Nature | 暫定 | ohako-spino 訳出 | 「懐疑を扱う」= I deal in doubt と対の形。能力名は §2 確定訳を使い、thought 側の Pantheism と混同しない |
| 全体の現れ | appearances of the same whole | 暫定 | ohako-spino 訳出 | 哲学用語化（mode 等）で解釈を断定しない |
| 地続き | continuous (with) | 暫定 | ohako-spino 訳出 | 「境目が引けない」という話の核（連続性）を運ぶ形。地面の含みは落とす（レビューで採用可と判定・Issue #26） |
| 考え直せる | you can think of … anew（能動形） | 暫定 | ohako-spino 訳出 | 受動態 `can be thought of anew` では主体（考えるセオ）が落ち一般論に広がるため、主体をセオに戻した能動形が最終形（レビュー指摘で修正・Issue #26） |
| 矛盾（台詞内） | contradiction | 暫定 | ohako-hegru 訳出 | 見出しの話題語（names.ts）と一致。act3-01 の「対立 = opposition」と原文の語で使い分け |
| 否定 | negation | 暫定 | ohako-hegru 訳出 | 弁証の標準語 |
| 知行合一（台詞内） | the Unity of Knowledge and Action | 暫定 | ohako-ou 訳出 | §2 thought 正本 `Unity of Knowledge and Action, zhixing heyi` に寄せ、台詞内では zhixing heyi の併記を落とした |
| 知識（「きみの知」との対比） | information | 暫定 | ohako-ou 訳出 | 知 = knowledge との対比を保つための格下げ |
| 骨に入る | enter your bones | 暫定 | ohako-ou 訳出 | 身体感覚の比喩を原文のまま保持 |
| 慣れ | habit | 暫定 | ohako-hue 訳出 | ヒューの結論語。「習慣の癖」も habit で統一 |
| 因果 | cause and effect | 暫定 | ohako-hue 訳出 | 哲学用語化して解釈を固定しない |
| きれいごと | fine-sounding words | 暫定 | ohako-makiya 訳出 | frontmatter title の確定値に合わせて話内用語も統一。act4-01 の "pretty words" は別語「きれいな言葉」の訳であり、本語とは併存（置換ではない。レビューで原文確認済み・Issue #26） |
| 正しさ | rightness | 暫定 | ohako-makiya 訳出 | righteousness の道徳的断定を回避 |
| お守り（比喩） | a lucky charm | 暫定 | ohako-makiya 訳出 | 「効き目から切り離して握っている」比喩として |
| 財産（比喩） | an asset | 暫定 | ohako-makiya 訳出 | 「使って事が良くなる正しさ」の効用評価として |
| 実利 | practical benefit | 暫定 | ohako-makiya 訳出 | 当初 practical results との使い分けだったが、レビューで対句内の統一を優先し practical benefit に統一（Issue #26） |
| 明日の分 | tomorrow's share | 暫定 | ohako-hue 訳出 | 「まだ起きてない」未発生分を保つ |

### ティータイム PR-1（Issue #31）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 別の話題を聞く（選択肢） | Hear another topic | 暫定 | ティータイム訳出（Issue #31） | ティータイム全話共通の終端選択肢（`→ hub`）。おはこの「別の問いを訊く」= "Ask another question"（本表おはこ節）に対し、話題は「訊く」でなく「聞く」ため Hear。ui.ts に正本なし |
| 有限さ／有限であること | finitude / being finite | 暫定 | finite-life 訳出（Issue #31） | テーマ語。TEA_TIME_EN の question 自体が "finitude" を使用しており正本に一致 |
| 判断力 | judgment | 暫定 | finite-life 訳出（Issue #31） | カントの文脈の能力名として。『判断力批判』の題は citations.ts 正本 "Critique of the Power of Judgment"（長い形）で、本文の能力名とは使い分ける |
| 経験家（ヒュー自称） | empiricist | 暫定 | finite-life 訳出（Issue #31） | ヒューの thought = Empiricism（§2）と対応する標準語 |
| 借金帳 | a ledger of debts | 暫定 | finite-life 訳出（Issue #31） | 未読リストの比喩。会計用語として断定しすぎない範囲で帳簿イメージを保持 |
| 後から効く（経験） | takes effect later | 暫定 | finite-life 訳出（Issue #31） | 経験論の核表現 |
| 炎上 | firestorm | 暫定 | scandal 訳出（Issue #31） | ネットスラングの比喩を英語の同系比喩で保持し、話全体の火の比喩と連動させる |
| 私刑 | private punishment | 暫定 | scandal 訳出（Issue #31） | "lynching" は物理的含意が強すぎるため中立形 |
| 人を手段として扱う | treat (a person) as a means | 暫定 | scandal 訳出（Issue #31） | カント定式の標準英訳 |
| 浄化儀式 | purification ritual | 暫定 | scandal 訳出（Issue #31） | デカリスの断罪批判の比喩 |
| 天才（カント定義） | the natural talent that gives the rule to art | 暫定 | genius 訳出（Issue #31） | 『判断力批判』の genius 定義の標準英訳。一般名詞の天才への言及は性別を決めず they/them で受ける（act1-02〜04 節「幻の十一人目」と同型） |
| 趣味の繊細さ | delicacy of taste | 暫定 | genius 訳出（Issue #31） | ヒューム『趣味の標準について』の中心概念の原語 |
| 見守る | watching over | 暫定 | aging-parents-remote 訳出（Issue #31） | 本話の核語。監視含意の monitoring を避ける |
| 徳の義務 | duties of virtue | 暫定 | aging-parents-remote 訳出（Issue #31） | カント標準訳。法の義務 = duties of right と対 |
| 行（知行の行） | action | 暫定 | aging-parents-remote 訳出（Issue #31） | オウの短い断定「それが、行だ」の名詞形 |
| 信用（rich） | trust | 暫定 | rich 訳出（Issue #31） | 金融含意の credit でなく「返す者だと見られること」の実利語として |
| 帳面 | ledger | 暫定 | rich 訳出（Issue #31） | マキヤの実利の声。「夢を見るなら帳面を開け」= "open your ledger" |
| 十分（の形） | "enough"（the shape of "enough"） | 暫定 | rich 訳出（Issue #31） | スピノの結論語。sufficiency の哲学用語化を避ける |
| 友愛 | friendship | 暫定 | farewell 訳出（Issue #31） | 『ニコマコス倫理学』VIII・IX の philia の標準訳 |
| 性向 | disposition | 暫定 | farewell 訳出（Issue #31） | 友愛・恐れの育ち方を指すアリストテレス用語の標準訳 |
| 承認（ヘグル） | recognition | 暫定 | farewell 訳出（Issue #31） | 『精神現象学』の Anerkennung の標準訳 |

### ティータイム PR-2（Issue #31）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 良知 | innate knowledge | 暫定 | ai-job／confession 訳出（Issue #31） | 陽明学の標準英訳 liangzhi の一般形。オウの核語 |
| 事上磨錬 | polishing yourself on actual affairs | 暫定 | ai-job 訳出（Issue #31） | 『伝習録』の実践語。直訳寄りに保持 |
| 自前の武器／借り物の武器 | your own arms / borrowed arms | 暫定 | ai-job 訳出（Issue #31） | 『君主論』の自軍／傭兵・援軍の arms の語彙に寄せた |
| 人格は価格を持たない | A person has no price | 暫定 | ai-job 訳出（Issue #31） | カントの尊厳／価格の対比の標準形 |
| 十分に知る | to know adequately | 暫定 | media-agitation 訳出（Issue #31） | スピノザの adequate な認識の標準語 |
| あおり（本文中の名詞） | agitation | 暫定 | media-agitation 訳出（Issue #31） | 題・見出しは TEA_TIME_EN 正本（stirring people up）に従い、本文の名詞は agitation で統一 |
| 一次情報／伝聞 | firsthand information / hearsay | 暫定 | media-agitation 訳出（Issue #31） | デカリスの手順の対語 |
| 床（温度の下限の比喩） | the floor | 暫定 | temperature 訳出（Issue #31） | 本話の核比喩。壁 = wall と原文どおり使い分け。ohako-dekaris の比喩の「地面」= "ground"（引用符付き）とは原文の語が異なる |
| 思慮 | practical wisdom | 暫定 | confession 訳出（Issue #31） | 『ニコマコス倫理学』VI の phronesis の標準訳 |
| 徳の友愛 | friendship of virtue | 暫定 | confession 訳出（Issue #31） | philia の標準的区分名。友愛 = friendship（PR-1 節）の複合形 |
| 精神（ヘグルの用語） | spirit | 暫定 | ai-extinction 訳出（Issue #31） | 『精神現象学』の Geist の標準訳 |
| 他律 | heteronomy | 暫定 | ai-extinction 訳出（Issue #31） | カントの標準用語。autonomy の対語 |
| 人格 | personhood | 暫定 | ai-extinction 訳出（Issue #31） | カント文脈の標準語 |
| 場の違い | a difference of setting | 暫定 | unpersuadable 訳出（Issue #31） | 三分類の第三項。場所でなく会話の枠組みの違いとして |
| 受動／能動（スピノ） | passive / active | 暫定 | unpersuadable 訳出（Issue #31） | 『エチカ』の感情論の標準対語 |
| 契機 | occasion | 暫定 | ai-extinction／unpersuadable 訳出（Issue #31） | 弁証法用語の "moment"（Moment）に寄せると術語としての解釈を断定するため、日常語として中立な occasion で統一（PR #34 レビューで採用確定） |
| 世界線 | world line | 暫定 | temperature 訳出（Issue #31） | 確立した訳語。"another timeline" は時間分岐の含意を足すため不採用。セオの用語をカンティアがそのまま受ける反復構造を保つ（PR #34 レビューで採用確定） |
| 主人／奴隷 | master / slave | 暫定 | confession 訳出（Issue #31） | 学術形 "lord / bondsman" は『精神現象学』自己意識章の術語引用の場合。本話は「相手の顔色の奴隷」という日常比喩への転用のため plain な形（PR #34 レビューで採用確定） |

### ティータイム PR-3（Issue #31）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| フォルトゥナ／ヴィルトゥ／プルデンツァ／オッカジオーネ | fortuna / virtù / prudenza / occasione | 暫定 | wc-luck／youtube-monetization 訳出（Issue #31） | マキアヴェッリ研究の標準イタリア語術語を原語形で保持 |
| 動物精気 | animal spirits | 暫定 | sage-time 訳出（Issue #31） | デカルト生理学（esprits animaux）の標準訳語 |
| 原初の情念 | primitive passions | 暫定 | sage-time 訳出（Issue #31） | 『情念論』の passions primitives の標準訳 |
| 悪無限 | the bad infinity | 暫定 | sage-time 訳出（Issue #31） | ヘーゲル schlechte Unendlichkeit の標準訳 |
| 高邁（デカリス） | generosity | 暫定 | sage-time 訳出（Issue #31） | 『情念論』の générosité の標準訳。現代英語の「気前の良さ」の含意とずれるが術語として採用 |
| 観想 | contemplation | 暫定 | sage-time／comiket-desire 訳出（Issue #31） | アリストテレス theoria の標準訳 |
| 競争心（感情模倣の文脈） | emulation | 暫定 | comiket-desire 訳出（Issue #31） | 『エチカ』III の aemulatio の標準訳。imitatio affectuum まで術語化せず原文の比喩的言い回しに留める |
| 二次創作 | derivative works | 暫定 | comiket-desire 訳出（Issue #31） | 法・慣行の文脈の中立な一般語として |
| 欲望（クピディタス） | desire (cupiditas) | 暫定 | puberty-desire 訳出（Issue #31） | スピノザの標準ラテン語術語を保持。悲しみ（トリスティティア）= sadness (tristitia) も同形 |
| 尊厳（ヴュルデ） | dignity (Würde) | 暫定 | puberty-desire 訳出（Issue #31） | カント術語の原語併記を保持 |
| 自然の目的（生殖） | nature's end (procreation) | 暫定 | puberty-desire 訳出（Issue #31） | 『人倫の形而上学』徳論の文脈の標準的な言い方 |
| 心術 | the disposition of the heart | 暫定 | puberty-desire 訳出（Issue #31） | 『宗教』の Gesinnung の含みを断定しすぎない一般形 |
| 性向（自由の） | a propensity of freedom | 暫定 | puberty-desire 訳出（Issue #31） | カント『宗教』の Hang の標準訳 |
| 可能態／現実態 | potentiality / actuality | 暫定 | youtube-monetization 訳出（Issue #31） | アリストテレスの標準対語 |
| 目的因 | final cause | 暫定 | youtube-monetization 訳出（Issue #31） | 『自然学』II の四原因の標準訳 |
| 帰納 | induction | 暫定 | youtube-monetization 訳出（Issue #31） | ヒュームの文脈の標準語 |
| 登録者／公開再生時間／ショート | subscribers / public watch time / Shorts | 暫定 | youtube-monetization 訳出（Issue #31） | プラットフォーム公式の英語表記。YouTubeパートナープログラム = the YouTube Partner Program（略称 YPP は原文の用法どおり） |

### free/ 第1バッチ・愛（Issue #38）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| free 脚本の title | THEME_TITLES_EN の文面をそのまま（愛 = "It hurts to love"） | 確定 | `src/i18n/names.ts` THEME_TITLES_EN（サイト正本）/ en hub の選択肢・ai-menu 見出しと一致 | ja の title が業タイトルそのもの（好きで苦しい）なので、脚本側で別訳を作らない。ティータイムの title = TEA_TIME_EN question と同型 |
| free 脚本の場面見出し | `{テーマ語の英訳} / Resident: {name} (Ability: {ability})`（例: `Love / Resident: Aristo (Ability: Observation)`） | 暫定 | おはこ見出しの先例（`Classification / Resident: Aristo (Ability: Observation)`）＋ names.ts RESIDENT_NAMES_EN の name/ability 正本。愛 = Love は en hub ai-menu 独白 "how they see love" と一致 | テーマ語は業タイトル文ではなく ja 見出しの短いテーマ名（愛）の訳。住人名・能力名は正本どおり |
| 同じ問いを、別の住人に訊く（選択肢） | Ask another resident the same question | 暫定 | free 訳出（Issue #38） | free 全話共通の終端選択肢（`→ {theme}-menu`）。ui.ts freeAfterOtherResidentForTheme = `Ask another resident about "{title}"` に寄せつつ、脚本側はテーマ名を含まない ja 原文どおりの汎用形。もう一方の「別の問いを訊く」= "Ask another question" はおはこ節で既出 |
| 糸（人と人を結ぶ） | thread | 暫定 | ai__aristo／ai__makiya 訳出 | 両話の核比喩。アリストは結ぶ糸、マキヤは端が相手側にある糸。string/cord と分ける（デカリスの足首の紐は cord） |
| 役に立つから／心地よいから／その人だから（愛の三分類） | usefulness / pleasure / who that person is | 暫定 | ai__aristo 訳出 | 『ニコマコス倫理学』VIII・IX の友愛三分類（有用・快・善/人柄）を、術語化して解釈を断定せず原文の言い回しのまま |
| 人柄 | character | 暫定 | ai__aristo 訳出 | 「人柄でつながった糸」= the thread tied by character |
| もう一人の自分 | another self | 暫定 | ai__aristo 訳出 | 友はもう一人の自分、の含み |
| 数え上げの誤り | the error of counting up | 暫定 | ai__kantia 訳出 | カンティアの命名。引用符付きで保持 |
| 在る（性質と対比される存在） | "is" | 暫定 | ai__kantia 訳出 | 「存在は性質（実在的述語）ではない」の文脈。being there は場所・現前への狭窄と Dasein の英訳 being-there の想起を避けるため不採用（レビュー指摘）。動詞形 "is" を軸にし、術語として単独提示する場合は "is"、文中埋め込みの「（その人が）在る」は is there で受ける |
| 設計図／図面 | a blueprint / a drawing | 暫定 | ai__kantia 訳出 | 初出の設計図は blueprint、以降の図面は drawing と原文の語で書き分け |
| 美点 | good points | 暫定 | ai__kantia 訳出 | |
| 明け渡す（自分を相手に） | hand oneself over (to the other person) | 暫定 | ai__hegru 訳出 | 本話の核語。「渡す」も hand over で統一し、surrender の敗北含意を避ける |
| 人倫 | ethical life | 暫定 | ai__hegru 訳出 | 『法の哲学』Sittlichkeit の標準訳 |
| 家族における直接的な統一の契機 | the moment of immediate unity in the family | 暫定 | ai__hegru 訳出 | ここは『法の哲学』の人倫論におけるヘーゲル的 Moment そのもののため標準訳 moment。一般語の契機 = occasion（ティータイム PR-2 節）と文脈で分ける（レビュー指摘） |
| 灯（ろうそくの物理的な灯） | a flame | 暫定 | ai__hegru 訳出 | 直後にろうそく二本と明示される物理的な炎であり、概念としての『灯』の一般名詞使用ではない。a light はランプ・照明にも読めるため a flame とし、物理性を明確にして概念『灯』から遠ざける（レビュー判定: 要判断には当たらない）。概念『灯』は依然未出現で要判断のまま |
| 一つの全体 | one whole | 暫定 | ai__dekaris 訳出 | 『情念論』の愛の定義の核語。引用符付き |
| 情念 | passion | 暫定 | ai__dekaris／ai__hue 訳出 | デカルト・ヒューム双方の標準訳。『情念論』= "The Passions of the Soul"（citations.ts）と一致 |
| 二人三脚 | a three-legged race | 暫定 | ai__dekaris 訳出 | 足首を紐で結ぶ比喩の英語の定型名 |
| 紐（足首を結ぶ） | a cord | 暫定 | ai__dekaris 訳出 | 糸 = thread と原文の語で書き分け |
| 火元（喜びの） | the source (of joy) | 暫定 | ai__spino 訳出 | 「火元を外に置く」= place the source outside。『エチカ』III p13s の愛の定義（外部原因の観念を伴う喜び）を術語化せず原文の比喩のまま |
| 旗竿 | a flagpole | 暫定 | ai__spino 訳出 | 本話の核比喩。旗 = a flag と対 |
| 悲劇 | tragedy | 暫定 | ai__hue 訳出 | 『悲劇について』= "Of Tragedy"（citations.ts）と一致 |
| 味わう（苦しさを） | savor (the pain) | 暫定 | ai__hue 訳出 | 本話の結論語 |
| 席を立つ | leave one's seat | 暫定 | ai__hue 訳出 | 観客の比喩の核。「席は立たなくていい」= you don't have to leave your seat |
| 義務の絆 | a bond of obligation | 暫定 | ai__makiya 訳出 | 『君主論』17章の愛の絆。絆 = bond とし、糸 = thread と原文の語で書き分け |
| 束縛 | tying them down | 暫定 | ai__makiya 訳出 | 恐れで縛ることへの名指し。restraint は自制・拘束の両義で弱いため動詞形（レビュー指摘） |
| 損得勘定 | a reckoning of gain and loss | 暫定 | ai__makiya 訳出 | 会計用語（profit and loss）に寄せない。勘定ぐせ = the habit of keeping accounts（hub 節）と同系 |
| 手のひらを開く | keep one's palm open | 暫定 | ai__makiya 訳出 | 本話の結論の動作。「掌を開いたまま見送る」も palm で統一 |
| 情（人の情） | feelings | 暫定 | ai__ou 訳出 | 雲の比喩の対象。情念 = passion と原文の語で書き分け |
| 著（つ）ける | fix on | 暫定 | ai__ou 訳出 | 情を一つに著けて止める、の含み |
| 私欲 | selfish desire | 暫定 | ai__ou 訳出 | 良知 = innate knowledge（ティータイム PR-2 節で既出）と対で使う |
| 一番小さく動け | Move in the smallest way | 暫定 | ai__ou 訳出 | オウの定型。blurb の smallest action と同系 |
| 観念 | a mere notion | 暫定 | ai__ou 訳出 | 「観念で終わらせるな」。idea は台詞にイデアを出さない運用と紛らわしいため避ける（レビュー指摘）。ただし don't get the wrong idea のような日常慣用句は対象外で、イデア概念の判断ではない（PR #39 レビューで記録） |

### free/ 第2バッチ・焦り（Issue #38）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 焦り（主題語） | impatience | 暫定 | free 訳出（Issue #38） | 見出し Impatience（en hub aseri-menu 独白 "how they see impatience" と一致）に寄せ名詞は全話 impatience で統一。形容詞 impatient も主題語として使うが、セオの感覚描写では hurry / be hurried along 系に寄せて「置いていかれる不安」の含意を補う（PR #40 レビュー） |
| 自然な場所 | "natural place" | 暫定 | aseri__aristo 訳出 | アリストテレス自然学の標準語。引用符付きで術語提示 |
| 本性 | nature | 暫定 | aseri__aristo／aseri__spino 訳出 | 「本性に従って」「違う本性からは、違う歩幅が生まれる」。能力名 God or Nature とは別用法 |
| 行き先 | destination | 暫定 | aseri__aristo 訳出 | 火／石・セオ／後輩で統一 |
| 定規（アリスト） | measuring stick | 暫定 | aseri__aristo 訳出 | デカリスの物差し = ruler と原文の語で書き分け |
| 最高善 | the highest good | 暫定 | aseri__kantia 訳出 | カント標準訳。徳 = virtue、幸福 = happiness、実践理性 = practical reason も標準訳 |
| 理念 | an idea | 暫定 | aseri__kantia 訳出 | カント術語（Idee）の標準訳。イデア／観念とは別語であり、概念『灯』・イデアの要判断には当たらないと判断（一般使用の前例にしない。PR #40 レビュー）。代替の an ideal は直後の理想状態 = an ideal state と混線するため不採用 |
| 無限に続く前進 | an endless progress | 暫定 | aseri__kantia 訳出 | カントの endless progress |
| 着くべき地点 | a "point that must be reached" | 暫定 | aseri__kantia 訳出 | カンティアの命名として引用符付き |
| ひと目盛り | a single tick mark | 暫定 | aseri__kantia 訳出 | 坂の比喩内の目盛り。デカリスの目盛り = marks、ヒューの目盛り = a mark と文脈で分ける |
| ちゃんとした大人 | proper adults | 暫定 | aseri__kantia 訳出 | セオの言い方 |
| 幕／出番／袖 | act / one's turn / the wings | 暫定 | aseri__hegru 訳出 | 舞台の比喩一式。第一幕 = the first act、終幕 = the final act。出番は cue（出の合図）でなく「出番の来る幕」「一回ぽっきり」まで通る turn |
| 英雄 | heroes | 暫定 | aseri__hegru 訳出 | world-historical individuals と術語化して解釈を断定しない |
| 私的な情熱 | private passion | 暫定 | aseri__hegru 訳出 | 情念 = passion（第1バッチ節）と同系 |
| 客観的な条件／状況 | objective conditions | 暫定 | aseri__hegru 訳出 | 状況・条件とも conditions で統一 |
| 媒介される | be mediated (with) | 暫定 | aseri__hegru 訳出 | ヘーゲル標準語 |
| 噛み合う | mesh (together) | 暫定 | aseri__hegru 訳出 | 情熱と条件が噛み合う、の核表現 |
| 弁証家 | dialectician | 暫定 | aseri__hegru 訳出 | ヴィンチアの呼び方 |
| 物差し | ruler | 暫定 | aseri__dekaris 訳出 | 本話の核比喩。尺度 = scale、目盛り = marks（a row of marks）と原文の語で書き分け |
| 崩す（物差しを） | break down | 暫定 | aseri__dekaris 訳出 | 「そこを崩すぞ」も同形で統一 |
| 歩幅 | stride | 暫定 | aseri__spino 訳出 | 本話の核比喩。「きみ本来の歩幅」= a stride that is properly your own |
| 写し取る／なぞる | copy / trace | 暫定 | aseri__spino 訳出 | 競争心の定義部。競争心自体は既出の emulation（ティータイム PR-3 節）を適用 |
| 遅れ／追い越し | being behind / overtaking | 暫定 | aseri__spino 訳出 | 「遅れも、追い越しも、消える」 |
| 影（速い・遅いの比喩） | shadow(s) | 暫定 | aseri__spino 訳出 | 本話の結論比喩 |
| 目盛り（ヒュー） | a mark (on a scale) | 暫定 | aseri__hue 訳出 | 本話の核。線 = a line と書き分け、「遅れてるっていう目盛り」も that mark で統一 |
| 貼る（感じを景色に）／映す | stick (onto) / project (onto) | 暫定 | aseri__hue 訳出 | ヒューの「貼ってる」とセオの「映してた」を原文の語で書き分け |
| 錯覚する | get the illusion (that …) | 暫定 | aseri__hue 訳出 | 術語化しない一般形 |
| 貧乏ゆすり | (one's) leg jiggling | 暫定 | aseri__hue 訳出 | poverty の含意を出さない動作描写 |
| 馬車／景色 | carriage / scenery | 暫定 | aseri__hue 訳出 | ヒュームの馬車の比喩。電車 = train と対 |
| 独裁官 | dictator | 暫定 | aseri__makiya 訳出 | ローマ史の標準訳。任期 = term、任期切れ = the term expires |
| 畳む（焦り・権力を）／立てる | fold away / raise up | 暫定 | aseri__makiya 訳出 | 本話の核の対。「畳む期日」= the date to fold it away |
| 砂時計 | hourglass | 暫定 | aseri__makiya 訳出 | 「砂が落ちきるまで」= until the sand has run out |
| 手綱 | reins | 暫定 | aseri__makiya 訳出 | 「立てることと畳むことを両方できる手綱」 |
| こじ開ける（局面を） | force open / force one's way through | 暫定 | aseri__makiya 訳出 | 局面 = the situation |
| 味方（焦りが味方になる） | ally | 暫定 | aseri__makiya 訳出 | 本話の結論語 |
| 念（小さな念） | small thoughts | 暫定 | aseri__ou 訳出 | 本話の核。観念（a mere notion・第1バッチ節）とは別語として thoughts に寄せた |
| 省察克治 | self-examination and self-overcoming | 暫定 | aseri__ou 訳出 | 陽明学の術語。原語併記はせず、直後の説明文と併置して解釈の断定を避けた |
| 漫然と（見る／眺める） | without focus / absently | 暫定 | aseri__ou 訳出 | 「漫然と見ている」= looking without focus、「漫然と眺めるな」= Do not gaze absently。vaguely は「曖昧に」に寄るため不採用（PR #40 レビュー） |
| 鼠穴／鼠／猫／前足 | mouse hole / mouse / cat / forepaw | 暫定 | aseri__ou 訳出 | 本話の核比喩一式 |
| 取り押さえる／鎮める | pin down / settle | 暫定 | aseri__ou 訳出 | 押さえる動作と鎮める結果を原文どおり書き分け |
| 名指す／名を呼ばれる | name / be called by name | 暫定 | aseri__ou 訳出 | 本話の結論の動作。「名前で呼んで」も call by name で統一 |
| 渦／群れ | whirlpool / swarm | 暫定 | aseri__ou 訳出 | 「群れになれば、あの渦だ」。塊は既出 one lump を応用（one great lump） |
| SNS／近況 | social media / updates | 暫定 | aseri__hue／aseri__ou 訳出 | 両話で統一 |
| 汎神家 | the man of God or Nature | 暫定 | aseri__spino 訳出 | ヴィンチアの紹介。能力名の確定訳を使い thought 側 Pantheism と混同しない（第1バッチ判断メモの「能力名を地として置く」と同系） |
| 心の仕組み | the workings of the mind | 暫定 | aseri__hue 訳出 | ヴィンチアの紹介 |
| 力の使い方 | how to use power | 暫定 | aseri__makiya 訳出 | ヴィンチアの紹介。「一番冷たく勘定する」= reckons it most coldly |

### free/ 第3バッチ・当たり前（Issue #38）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 当たり前（主題語） | the obvious | 暫定 | free 訳出（Issue #38） | 見出し The Obvious。hub 節「崩し方 = how they break down the obvious」・THEME_TITLES_EN "I can't question the obvious" と一致。可算の個別は a piece of the obvious、述語形は obvious、普通は normal で分ける |
| 論証 | demonstration | 暫定 | atarimae__aristo 訳出 | アリストテレス標準訳。証す = prove、鎖 = chain of demonstration |
| 第一原理 | a first principle（複数形 first principles） | 暫定 | atarimae__aristo 訳出 | 本文は単数提示のため a first principle |
| 知性 | intellect | 暫定 | atarimae__aristo 訳出 | 標準訳 |
| 見て取る | see and grasp／直に見て取る = grasp directly, at sight | 暫定 | atarimae__aristo 訳出 | apprehend の術語化を避け、セオの反復（"See and grasp…"）まで通る形 |
| 杭 | stake | 暫定 | atarimae__aristo 訳出 | 本話の核比喩。本物の杭 = a genuine stake、踏み慣れた地面 = ground you have grown used to treading、踏み跡 = footprint と一式 |
| 整理好き（ヴィンチアの紹介） | the one who loves to sort things out | 暫定 | atarimae__aristo 訳出 | アリストの「分けて並べる」声に寄せた |
| 対象／前提／土台 | object／premise／foundation | 暫定 | atarimae__kantia 訳出 | 「認識が対象に従う」= cognition follows the object と対で固定。床 = floor は原文の語で書き分け |
| 受け皿 | a receptacle | 暫定 | atarimae__kantia 訳出 | 心の比喩。像 = image、なぞる = trace |
| 辻褄が合う | fit together | 暫定 | atarimae__kantia 訳出 | 本話の反復核語を全て fit 系で統一 |
| コペルニクス的転回 | the Copernican turn | 暫定 | atarimae__kantia 訳出 | 標準訳。観測者 = observer、回す = set … revolving |
| 心の枠 | the frame of the mind | 暫定 | atarimae__kantia 訳出 | frame of mind（気分）の慣用句と紛らわしいため of the mind と開いた |
| 几帳面な男（ヴィンチアの紹介） | the meticulous man | 暫定 | atarimae__kantia 訳出 | |
| いま・ここ・これ | "now, here, this" | 暫定 | atarimae__hegru 訳出 | 語順は原文どおり。器の列挙「これ」「いま」「ここ」も原文順のまま "this," "now," "here" |
| 意識 | consciousness | 暫定 | atarimae__hegru 訳出 | 標準訳。素朴な確信 = plain certainty、具体的 = concrete |
| 器 | a vessel | 暫定 | atarimae__hegru 訳出 | 「ただの器だけになる」の核比喩 |
| 補助線 | an auxiliary line | 暫定 | atarimae__hegru 訳出 | ヴィンチアの幾何比喩をそのまま保持 |
| 熱い男／熱いほう（ヴィンチアの紹介） | the hot-blooded man／the hot-blooded one | 暫定 | atarimae__hegru 訳出 | 三度の飯より好き = loves … more than his three meals a day と直訳保持 |
| 枚挙 | enumeration | 暫定 | atarimae__dekaris 訳出 | 標準訳 |
| 推論／筋道 | inference／reasoning（steps of that reasoning） | 暫定 | atarimae__dekaris 訳出 | 輪 = link、鎖 = chain、段 = step、項目 = item と一式 |
| 数えるまでもない | not worth counting | 暫定 | atarimae__dekaris 訳出 | 本話の反復核語を同一形で統一。変形「こんなの数えるまでもない」は原文の変形どおり "this doesn't need counting" |
| 当然のもの／当然なところ | something to be taken for granted／the taken-for-granted places | 暫定 | atarimae__dekaris 訳出 | 当たり前 = the obvious と原文の語で書き分け |
| 懐疑家（ヴィンチアの紹介） | the doubter | 暫定 | atarimae__dekaris 訳出 | 能力名 Doubt と同系 |
| 漏れはないか | Is nothing missing? | 暫定 | atarimae__dekaris 訳出 | デカリスの定型詰問として2回とも同形 |
| 居心地の悪さ | unease | 暫定 | atarimae__spino 訳出 | |
| 認識（伝え聞いただけの） | knowledge that is only heard from others | 暫定 | atarimae__spino 訳出 | カンティア能力 Cognition と分け、スピノザ第一種認識寄りに knowledge。術語化はしない |
| 思い違い | error | 暫定 | atarimae__spino 訳出 | makiya「とんだ思い違いをしている」は動詞形 has corruption all wrong |
| 又聞き | secondhand | 暫定 | atarimae__spino 訳出 | distorted secondhand talk／it will not be secondhand の両形 |
| 伝聞 | hearsay | 暫定 | atarimae__spino 訳出 | 「検証を忘れた伝聞」= hearsay left unchecked |
| 物そのものに当たり直す | face the thing itself again, straight on | 暫定 | atarimae__spino 訳出 | 当たり前／当たる の語呂は英語で再現できず意味のみ保持（セオの反復は face it again myself と短縮形） |
| 最後に一つ、きみに預けておこう | lastly, let me leave one thing with you | 暫定 | atarimae__aristo／atarimae__spino／atarimae__ou 訳出 | 3話共通の定型として統一 |
| 引っかかり | a snag / something snagging at you | 暫定 | atarimae__makiya 訳出 | 本話の核。ヴィンチアとマキヤで統一 |
| 現実家（ヴィンチアの紹介） | realist | 暫定 | atarimae__makiya 訳出 | 能力名 Reality と同系 |
| 腐敗／私益 | corruption / private interest | 暫定 | atarimae__makiya 訳出 | 本話の核語。汚職 = graft、裏金 = slush money と重複を避けて分ける |
| 御題目 | fine-sounding maxims | 暫定 | atarimae__makiya 訳出 | きれいごと = fine-sounding words（おはこ節）と同系で語を分けた |
| 点検して効く／点検する | pays to inspect / inspect | 暫定 | atarimae__makiya 訳出 | マキヤの効用で測る声。「いちばん先に点検すべきところ」も inspect で統一 |
| 気概（自由を使う） | the spirit to use it | 暫定 | atarimae__makiya 訳出 | 「それを使う気概が抜けた者」= those who have lost the spirit to use it |
| 回っている（仕組みが） | working | 暫定 | atarimae__makiya 訳出 | 「ちゃんと回ってる」= it is working as it should、「回っている、ように見えるだけ」= It only looks as if it is working |
| 理／窮める | principle / fathom … to the end | 暫定 | atarimae__ou 訳出 | 陽明学 li の含みは断定しない。「理は、外の事物に宿る」= Principle dwells in things outside us |
| 身をもって試す／身ひとつで | test in your own person / with nothing but his own body | 暫定 | atarimae__ou 訳出 | 本話の核。後者はヴィンチアの紹介 |
| いちばん小さく試す | test it in the smallest way | 暫定 | atarimae__ou 訳出 | 既出「一番小さく動け = Move in the smallest way」（第1バッチ節）と同系。「動けば、わかる」は ai__ou 既出形 Act, and you will understand に一致 |
| きみの竹 | your bamboo | 暫定 | atarimae__ou 訳出 | 本話の結論句 |

### free/ 第4バッチ・同調（Issue #38）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 同調（主題語） | Conformity（見出し）／going along with others（台詞内） | 暫定 | free 訳出（Issue #38） | 見出し Conformity。hub douchou-menu 独白 "how they see going along with others"・THEME_TITLES_EN "I keep going along with others" と役割分担。aristo ヴィンチア結びの「同調じゃない」も conformity |
| （周りに）合わせる | go along with others／match | 暫定 | douchou 全話訳出 | 人には go along、音叉・声には match（kantia）と文脈で分ける。「周りに合わせる」= go along with everyone around one |
| 通念 | an "accepted opinion" | 暫定 | douchou__aristo 訳出 | 『トピカ』の endoxa を術語化せず、原文の定義（広く受け入れられた見解）のまま平易に |
| 勝ち名乗り | the winner's announcement | 暫定 | douchou__aristo 訳出 | 比喩を直訳保持。セオの「結論ってこと？」が受け皿 |
| 借り着 | borrowed clothes | 暫定 | douchou__aristo 訳出 | 「一着ずつ」は one garment at a time |
| 寸法 | measurements | 暫定 | douchou__aristo 訳出 | サイズ = size と原文の語で書き分け |
| 吟味 | examine（what it means to examine） | 暫定 | douchou__aristo 訳出 | |
| 観察家（ヴィンチアの紹介） | the observer | 暫定 | douchou__aristo 訳出 | 能力 Observation と同系 |
| 理屈屋（ヴィンチアの紹介） | the man of logic | 暫定 | douchou__kantia 訳出 | |
| 共通感覚 | "common sense" | 暫定 | douchou__kantia 訳出 | カント sensus communis の標準訳。多数決との対比が話の核 |
| 多数派／多数決／頭を数える／頭数 | majority／majority vote／count heads／a head count | 暫定 | douchou__kantia 訳出 | |
| 共有可能 | can be shared | 暫定 | douchou__kantia 訳出 | 共有可能性も動詞句で受け、shareability と名詞術語化しない |
| 合唱／音叉／和音 | choir／tuning fork／harmony | 暫定 | douchou__kantia 訳出 | kantia の核比喩一式 |
| 基準 | the standard | 暫定 | douchou__kantia 訳出 | |
| 揃う／合っている | align／be in tune | 暫定 | douchou__kantia 訳出 | 「揃っていることは、合っていることの証明にはならない」は音楽側の in tune（正しい = right とは別に立て済み）。変形として「揃う」= falling into line も使用 |
| すうすう寒い（胸） | cold, as if a draft were passing through／drafty | 暫定 | douchou__kantia 訳出 | セオの触覚・温度語彙として保持 |
| 流木 | driftwood | 暫定 | douchou__hegru 訳出 | hegru の核比喩 |
| 流れ（川・人の） | current | 暫定 | douchou__hegru 訳出 | |
| 習わし／（自由の）中身 | customs／substance | 暫定 | douchou__hegru 訳出 | 「自由は中身をもつ」も have substance で統一 |
| 預ける／引き受ける | hand oneself over／take the swimming upon oneself | 暫定 | douchou__hegru 訳出 | 流木と泳ぐ人の対。引き受ける対象（泳ぐこと）を明示し、セオの反復も同形 |
| 悪者にする | make … into the villain | 暫定 | douchou__hegru 訳出 | |
| 粒／段／層／仕分け | grain／level／layer／sorting | 暫定 | douchou__dekaris 訳出 | 砂粒 = grains of sand。particle / corpuscle と術語化しない。段と層を原文どおり分ける |
| 機械の仕業／機械的に | the work of a machine／mechanically | 暫定 | douchou__dekaris 訳出 | |
| 居場所 | where I belong | 暫定 | douchou__dekaris 訳出 | 「ここが自分の居場所だ」の引用内 |
| 薄ら寒くなる | grow chilly inside | 暫定 | douchou__dekaris 訳出 | |
| 違う色のこと | something of a different color | 暫定 | douchou__dekaris 訳出 | 比喩を保持 |
| 足の裏がふわふわする | the soles of my feet feel floaty | 暫定 | douchou__dekaris 訳出 | |
| 肩の力が抜ける | the tightness in my shoulders slips away | 暫定 | douchou__dekaris 訳出 | |
| 流される（spino／hue） | be swept along | 暫定 | douchou__spino／douchou__hue 訳出 | 水の比喩（押される pushed との対）を保つため going along と書き分け。aristo／hegru／dekaris の流れ・棚の比喩側は being carried along と使い分ける |
| 自分の色／同じ色になる | one's own color／become the same color | 暫定 | douchou__spino／douchou__hue 訳出 | 両話共通の核比喩 |
| うつる（あくび・感情） | catch | 暫定 | douchou__spino 訳出 | 写す = copy と書き分け。うつる／写る の語呂は英語で再現できず意味のみ保持 |
| 写されている | it is being copied in you | 暫定 | douchou__spino 訳出 | 写し取る = copy は既出（aseri__spino 節）。セオの反復は "having it copied in me" |
| 立ち上がる（感情が） | rise up (inside you) | 暫定 | douchou__spino 訳出 | spino の核表現、反復も同形 |
| 一拍おく | pause for one beat | 暫定 | douchou__spino 訳出 | spino 結論の動作、2回同形 |
| つられる | be drawn in | 暫定 | douchou__spino 訳出 | あくびの catch とは文脈で分けた |
| 黙約 | convention | 暫定 | douchou__hue 訳出 | ヒューム標準訳。「約束じゃない、黙ってる約束」= "It's not a promise; it's a promise in silence" |
| 踏んだ跡／跡を踏む／道を固める | footprints／step in the footprints／firm up the road | 暫定 | douchou__hue 訳出 | hue の核比喩一式 |
| 孤独の反対側 | the opposite side of loneliness | 暫定 | douchou__hue 訳出 | hue 結論句 |
| 日和見 | waiting to see which way the wind blows | 暫定 | douchou__makiya 訳出 | 後段の風向きの比喩と連動。名詞・動詞句とも同句で統一（過去の文脈では which way the wind blew と時制変形） |
| 旗を立てる／伏せる | raise a flag／lay a flag flat | 暫定 | douchou__makiya 訳出 | 立てた旗 = a raised flag、伏せた旗 = a flag laid flat。旗 = a flag は既出 |
| どっちつかず | on neither side／take neither side | 暫定 | douchou__makiya 訳出 | |
| 腰を据える | plant oneself | 暫定 | douchou__makiya 訳出 | 「賭けろ」= place your bet と対 |
| 中立の旗／陣営／踏む足 | a neutral flag／camps／trampling feet | 暫定 | douchou__makiya 訳出 | |
| 一番損な賭け | the most losing bet | 暫定 | douchou__makiya 訳出 | 損得 = gain and loss（既出）と同系 |
| 立場を持つ | having a position | 暫定 | douchou__makiya 訳出 | 目方 = weight と対 |
| 値踏みする | weigh (the place) up | 暫定 | douchou__makiya 訳出 | |
| 見限られる | be written off | 暫定 | douchou__makiya 訳出 | |
| 知行家（ヴィンチアの紹介） | the man of Knowledge and Action | 暫定 | douchou__ou 訳出 | 汎神家 = the man of God or Nature 型。能力名の確定訳を使用 |
| 門／庭／入り口／列 | gate／garden／entrance／line | 暫定 | douchou__ou 訳出 | ou の核比喩一式。列に並ぶ = line up、列が縮む = the line shortens |
| 性質（生まれ持った） | a disposition one was born with（複数 dispositions） | 暫定 | douchou__ou 訳出 | 本性 = nature（既出）・性向 = disposition（既出）と原文語の違いを保つため disposition に寄せた |
| 根機 | innate capacity | 暫定 | douchou__ou 訳出 | 原語併記はせず説明文と併置 |
| 心の本体 | the very substance of the mind | 暫定 | douchou__ou 訳出 | 本体 = the original（写し身との対、既出）とは別用法として分けた |
| 師／弟子 | teacher／disciples | 暫定 | douchou__ou 訳出 | 性別不明の第三者のため they／名詞反復で受ける |
| 半歩 | half a step | 暫定 | douchou__ou 訳出 | 一番小さく動け（既出）と連動 |
| 窮屈（心の） | cramped | 暫定 | douchou__ou 訳出 | |

### free/ 第5バッチ・不安（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 不安（主題語） | Anxiety（見出し）／anxiety・anxious（台詞内） | 暫定 | free 訳出（Issue #38）。見出し Anxiety。en hub fuan-menu 独白 "how they see anxiety"・THEME_TITLES_EN "I'm anxious about what's ahead" と役割分担 |
| この先 | what's ahead／what lies ahead | 暫定 | fuan 全話訳出。title の文面に寄せ、文中は構文で使い分け。見えない先 = the unseen ahead、未来 = the future と原文の語で書き分け |
| 当たり前（述語・自然なこと） | only natural／of course | 暫定 | fuan 各話の述語用法。第3バッチの名詞形 the obvious とは文法役割で分ける |
| 進級 | moving up to the next grade | 暫定 | fuan__aristo 訳出 |
| 暗がり／真っ暗 | darkness／pitch-dark | 暫定 | fuan__aristo／fuan__hue 訳出。真っ暗な廊下 = a pitch-dark corridor |
| 解きほぐす | unravel one piece at a time | 暫定 | fuan__aristo 訳出。「分けて並べる」声に寄せた |
| 出来上がった無限／完成した無限／終わった無限 | a completed infinity／a finished infinity | 暫定 | fuan__aristo 訳出。本話の核。actual infinity と術語化して解釈を断定せず、原文の言い換えのまま |
| いつでもまだ先を取れる無限 | an infinity where you can always take still more | 暫定 | fuan__aristo 訳出。potential infinity と術語化しない。セオの反復も同形 |
| 割り尽くす／底 | divide all the way to the end／a bottom | 暫定 | fuan__aristo 訳出。「底に届かない」= never reaches the bottom |
| まるごとの塊 | one whole lump | 暫定 | fuan__aristo 訳出。塊 = lump（既出）の複合形 |
| 背負う／下ろす（無いものを） | shoulder／set down | 暫定 | fuan__aristo 訳出。「無いものは下ろせる」も set down で統一 |
| 次の一歩ぶんの軽さ | the lightness of just the next step | 暫定 | fuan__aristo 訳出。結論句（ヴィンチアの反復は原文どおり one step と短縮形） |
| 語を定める | fix our terms | 暫定 | fuan__kantia 訳出。「混同が、誤りの母」= Confusion is the mother of error |
| 最悪の絵 | the worst picture | 暫定 | fuan__kantia 訳出。本話の核。絵 = picture（像 = image と原文の語で書き分け） |
| 理性／予想の像／根拠の薄い | reason／an anticipatory image／on thin grounds | 暫定 | fuan__kantia 訳出。カント文脈の標準語 |
| 蜃気楼／水たまり／地平／日盛り | mirage／puddle／horizon／the full heat of the day | 暫定 | fuan__kantia 訳出。核比喩一式 |
| 未確定／確定した形 | not yet settled／a settled form | 暫定 | fuan__kantia 訳出 |
| 空白を像で埋める | fill that blank with an image | 暫定 | fuan__kantia 訳出。欠けを埋める = fill in what's missing（既出）とは対象が異なる |
| 錯覚／見抜く | illusion／see through | 暫定 | fuan__kantia 訳出。錯覚する = get the illusion（既出）と同系 |
| 足を取られる／足元 | be tripped up／underfoot | 暫定 | fuan__kantia 訳出。旅人は性別を決めず名詞反復で受ける |
| 本番 | the real thing | 暫定 | fuan__hegru 訳出。演目を限定しない |
| 本物 | the real thing | 暫定 | fuan__spino 訳出。本番（同上）と同形になるが原文の語が異なる |
| 渦中 | in the thick of it | 暫定 | fuan__hegru 訳出。「事のいちばん濃いところ」= the thickest part of the thing。dekaris の渦 = vortex と原文の語で書き分け |
| 知恵の梟／黄昏 | the owl of wisdom／dusk | 暫定 | fuan__hegru 訳出。原文にミネルヴァの名はないため owl of Minerva と補わない。「梟は、黄昏に飛ぶ」= The owl flies at dusk で反復統一 |
| まっ昼間／昼の真ん中 | broad daylight／the middle of the day | 暫定 | fuan__hegru 訳出 |
| 欠陥 | a defect | 暫定 | fuan__hegru／fuan__hue 訳出。両話とも「欠陥じゃない」の反復核語として統一 |
| 知（働き方） | knowledge | 暫定 | fuan__hegru 訳出。「知とは、そういうものなんだ」= That is what knowledge is。賢者 = sage（代名詞なし） |
| 怠け／遅れ／形になる | laziness／delay／take shape | 暫定 | fuan__hegru 訳出。遅れは aseri__spino の being behind（競争の遅れ）と文脈で分ける |
| 飲み込む（そこを） | swallow that down | 暫定 | fuan__hegru 訳出 |
| 青ざめる／日暮れ | pale（were pale）／sunset | 暫定 | fuan__hegru 訳出 |
| 裏を取る／疑り深い／取り柄 | verify／suspicious／redeeming quality | 暫定 | fuan__dekaris 訳出。ヴィンチアの紹介 |
| 当番（任された） | the duty one has been entrusted with | 暫定 | fuan__dekaris 訳出 |
| ひとつなぎに信じる／別 | believe as one connected piece／separate things | 暫定 | fuan__dekaris 訳出。本話の核の切り分け |
| 見取り図 | a sketch (of the world) | 暫定 | fuan__dekaris 訳出 |
| 隙間／みっちり満ちている／物 | gaps／packed full／matter | 暫定 | fuan__dekaris 訳出。物はデカルトの充満の文脈で matter |
| 渦／一粒の塵／塵 | vortex／one grain of dust／dust | 暫定 | fuan__dekaris 訳出。宇宙の渦のため vortex（aseri__ou の念の渦 = whirlpool と文脈で分ける）。粒 = grain（既出）と同系 |
| 鈍い | dull | 暫定 | fuan__dekaris 訳出 |
| 待ち構える／待ち伏せる／狙う | lie in wait／lie in ambush／target | 暫定 | fuan__dekaris 訳出 |
| 悪意／法則／敵意／読み違える | malice／laws／hostility／misread | 暫定 | fuan__dekaris 訳出。偽 = false、一点 = one point |
| 刃／霧 | a blade／the fog | 暫定 | fuan__dekaris 訳出。「刃を握った誰か」は someone とし代名詞を付けない |
| 獣（待ち伏せる）／罪 | a beast lying in ambush／a crime | 暫定 | fuan__dekaris 訳出 |
| 想像／思い描く・描く | imagination／picture | 暫定 | fuan__spino 訳出。動詞は picture で統一し、絵 = a single picture（hue「一枚の絵」も同形） |
| 大映しにする／倍率 | project … large／magnification | 暫定 | fuan__spino 訳出。核比喩 |
| 本体（影を落とす物） | the thing itself | 暫定 | fuan__spino 訳出。本体 = the original（写し身との対、既出）とは別用法として分けた。影 = shadow は第2バッチ節の既出を応用 |
| 活動力 | power to act | 暫定 | fuan__spino 訳出。術語として断定しない一般形 |
| 惜しい | a waste（find … a waste） | 暫定 | fuan__spino 訳出。結論語 |
| 輪郭 | outline | 暫定 | fuan__spino 訳出 |
| すくむ | freeze up | 暫定 | fuan__spino／fuan__hue／fuan__makiya 訳出。身体反応で統一 |
| 心配性 | a worrier／being a worrier | 暫定 | fuan__hue 訳出 |
| 顔（暗がりに描く） | a face（draw a face in the darkness） | 暫定 | fuan__hue 訳出。神 = a god（小文字の一般形とし、God と断定しない） |
| 正体がない | cannot tell what it is／nothing to identify | 暫定 | fuan__hue 訳出。正体 = true nature（hub 節既出）とは文脈で分ける |
| 無知／理屈 | ignorance／reasoning | 暫定 | fuan__hue 訳出 |
| 漠とした | vague | 暫定 | fuan__hue 訳出 |
| 心の癖 | habit of mind | 暫定 | fuan__hue 訳出。慣れ = habit（おはこ節既出）と同系 |
| 後ろめたさ／人を食った手つき | guilt／brazen sleight of hand | 暫定 | fuan__hue 訳出。ヴィンチアの hue 評 |
| 飼われた暮らし／飼われる | a life of being kept by someone／be kept | 暫定 | fuan__makiya 訳出。結論句。pet 等に対象を限定しない |
| 醒めた（目） | clear-eyed | 暫定 | fuan__makiya 訳出。現実家 = realist は既出 |
| 代金／取り立てる | the price／collect | 暫定 | fuan__makiya 訳出 |
| 屋根／軒先／雨宿り | roof／under the eaves／taking shelter from the rain | 暫定 | fuan__makiya 訳出。核比喩一式 |
| 檻／檻の温もり | cage／the warmth of a cage | 暫定 | fuan__makiya 訳出 |
| 雨漏りする／放り出される | leak／be thrown out | 暫定 | fuan__makiya 訳出。守る者は性別不明のため they で受ける |
| いちばん損な取引 | the worst bargain | 暫定 | fuan__makiya 訳出。一番損な賭け = the most losing bet（第4バッチ既出）と原文の語で書き分け |
| いくらかマシ／痛みの軽い方／害の少ない方 | somewhat better／the side where the pain is lighter／the less harmful side | 暫定 | fuan__makiya 訳出。結論の選択肢一式 |
| 濡れる覚悟で | prepared to get wet | 暫定 | fuan__makiya 訳出。セオの反復も同形 |
| 発表会 | the presentation coming up | 暫定 | fuan__ou 訳出。recital 等に限定せず中立形 |
| 道場 | dojo | 暫定 | fuan__ou 訳出。原語のまま |
| 手元／手元の一事 | at hand／the one thing at hand | 暫定 | fuan__ou 訳出。核表現、反復も同形 |
| 引き伸ばされた心地 | stretched-out feeling | 暫定 | fuan__ou 訳出。定義部 |
| 苗／引き抜く／枯れる | seedlings／pull up／wither | 暫定 | fuan__ou 訳出。核比喩一式 |
| 実る | ripen | 暫定 | fuan__ou 訳出 |
| 先取りする | take ahead of time | 暫定 | fuan__ou 訳出。ヴィンチア結びと同形 |
| 心がやせる／地面が薄くなる | heart grows thin／ground grows thin | 暫定 | fuan__ou 訳出。対で統一 |
| 今日の一本 | today's one seedling | 暫定 | fuan__ou 訳出。結論句、3回同形 |
| 世話（今日できる） | care (that can be done today) | 暫定 | fuan__ou 訳出 |
| 一番小さく、それを一度やる | Do that once, in the smallest way | 暫定 | fuan__ou 訳出。既出「一番小さく動け = Move in the smallest way」の変形 |

### free/ 第6バッチ・復讐（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 復讐（主題語） | Revenge（見出し）／revenge（台詞内） | 暫定 | free 訳出（Issue #38）。見出し Revenge。en hub fukushuu-menu 独白 "how they see revenge"・title "I want revenge"（THEME_TITLES_EN）と役割分担 |
| 仕返し／やり返す | paying back／pay back・do back（動詞）／revenge（主題名詞として提示する箇所） | 暫定 | fukushuu 全話訳出。行為としての反復核語は paying back（dekaris・hegru の結論部・kantia の「自分の仕返しだけ」等）、「やられたら、やり返す」= "If done to, do back" は kantia の定型（hue は Done to, you pay it back）。主題名詞として提示する箇所（spino・hue・makiya、および hegru の引用・結論部・「きみのための仕返し」と dekaris 冒頭）は revenge（ja title「仕返ししたい」= "I want revenge" のサイト正本とも一致）。復讐心 = the desire for revenge（spino・ou。術語化せず原文の定義のまま） |
| 報復 | retaliation | 暫定 | fukushuu__kantia／fukushuu__hegru／fukushuu__makiya 訳出。復讐・仕返しと原文の語で書き分け。「報復は連鎖する」= Retaliation chains on |
| 恨み | resentment | 暫定 | fukushuu__hegru／fukushuu__makiya 訳出。両話で統一。「ボクの恨み」= "my resentment"、「恨みを新しく焚きつける」= kindle the resentment anew |
| 奥歯を噛む／奥歯の力 | biting down on one's back teeth／the strength in my back teeth | 暫定 | fukushuu__aristo 訳出。冒頭と結びの身体感覚を対で統一。makiya の「奥歯を噛みしめる」= grind one's back teeth |
| 係の仕事／手柄 | the job I was in charge of／achievement | 暫定 | fukushuu__aristo 訳出。係の種類を限定しない |
| 正義（配る／戻す） | justice that distributes…／justice that returns… | 暫定 | fukushuu__aristo 訳出。配分的／矯正的と術語化して解釈を断定せず原文の言い換えのまま。hue の正義単独は justice（「正義ってやつ」も this thing called justice） |
| 傾く／傾き | tilt | 暫定 | fukushuu__aristo 訳出。本話の核 |
| 帳尻／釣り合い | balance | 暫定 | fukushuu__aristo／fukushuu__spino／fukushuu__makiya 訳出。帳簿 = ledger（既出）・皿 = pan と一式。「帳尻を合わせる」= settling the accounts、「釣り合わせたい」= make it balance |
| 均衡 | equilibrium | 暫定 | fukushuu__aristo 訳出。釣り合い = balance と原文の語で書き分け |
| 削る（相手の側を） | cut (the other side) down | 暫定 | fukushuu__aristo 訳出。反復核語は cut down（皿を削る1箇所のみ shave the lower pan）。spino の力・静けさを削るは whittle down と対象で分ける |
| 骨が折れる | takes far more effort | 暫定 | fukushuu__aristo 訳出 |
| 格率 | maxim | 暫定 | fukushuu__kantia 訳出。カント標準訳 |
| 万人の従う法／万人の法 | a law everyone follows／a law for everyone | 暫定 | fukushuu__kantia 訳出。universal law と術語化せず原文の言い換えのまま |
| 合わせ鏡 | facing mirrors | 暫定 | fukushuu__kantia 訳出。本話の核比喩。「一方に灯をともす」は物理的な炎として Light a flame before one of them（概念『灯』には当たらない） |
| 不正には、正しく報いる | Answer injustice with what is right | 暫定 | fukushuu__kantia 訳出。格率の例として引用符付き |
| 目には目を | an eye for an eye | 暫定 | fukushuu__hegru 訳出。反復3回とも同形 |
| 鎖／輪 | chain／link | 暫定 | fukushuu__hegru 訳出。輪 = link は atarimae__dekaris 既出と同系 |
| 私的な仕返し／私的な報復／私的な殴り返し | private revenge／private retaliation／private striking back | 暫定 | fukushuu__hegru 訳出。引用部は private revenge、結論部は原文どおり private retaliation、「私的な殴り返し」は private striking back |
| 侵害 | violation | 暫定 | fukushuu__hegru 訳出。「新しい侵害」= a new violation |
| 載せ替える | transfer over | 暫定 | fukushuu__hegru 訳出。本話の結論動作（transfer it over／transferred onto 等、構文で変形） |
| 秤／裁き | scale／judgment | 暫定 | fukushuu__hegru 訳出。「皆の秤」= everyone's scale、「皆のための裁き」= judgment for everyone |
| 尺度（皆の） | everyone's measure | 暫定 | fukushuu__hegru 訳出。秤 = scale と原文の語で書き分けるため measure（aseri__dekaris の尺度 = scale とは文脈で分ける） |
| 六つの大本の情念 | the six root passions | 暫定 | fukushuu__dekaris 訳出。原初の情念 = primitive passions（ティータイム PR-3 既出）と原文の語で書き分け |
| 引き剥がす | tear away | 暫定 | fukushuu__dekaris 訳出。本話の核動作、反復も同形 |
| 合図（離れろの） | signal ("get away") | 暫定 | fukushuu__dekaris 訳出。結論語 |
| 秘密をばらされる | they exposed my secret | 暫定 | fukushuu__dekaris 訳出。行為者は友達を指す they で受け性別を決めない |
| 削る／削られる（力・静けさ） | whittle down／be whittled down | 暫定 | fukushuu__spino 訳出。本話の核動詞。引き算は足し算にならない = Subtraction does not become addition |
| 静けさ | quiet | 暫定 | fukushuu__spino 訳出。結論語「きみの静けさ」= your quiet |
| 弓／弦／引き絞る／反動 | bow／string／draw tight／recoil | 暫定 | fukushuu__spino 訳出。核比喩一式。ひと張りずつ = one notch of tension at a time |
| 取り立て役 | an enforcer | 暫定 | fukushuu__hue 訳出。取り立てる = collect は既出（fuan__makiya）。「取り立て役に預ける」= leave the collecting to the enforcer |
| 人為的な徳 | an artificial virtue | 暫定 | fukushuu__hue 訳出。ヒューム『人間本性論』III.ii の標準訳 |
| 生の熱／生のままの自分 | raw heat／one's raw self | 暫定 | fukushuu__hue 訳出。結論部で対にして統一 |
| 一度で終えろ | end it in one stroke | 暫定 | fukushuu__makiya 訳出。本話の核の命令形（初出は do it once and be done、反復は end it in one stroke / End it, once と変形） |
| 薪をくべる | throw on wood／feed with wood | 暫定 | fukushuu__makiya 訳出。火の核比喩。「薪はもうくべるな」= throw on no more wood |
| 山の賊／心の賊 | bandits in the mountains／the bandit in the heart | 暫定 | fukushuu__ou 訳出。本話の核の対。『伝習録』の「山中の賊」「心中の賊」を術語化せず原文のまま |
| 切先を向け直す | turn the tip of the sword back | 暫定 | fukushuu__ou 訳出。結論の動作、反復も同形 |
| 固まり（胸の） | a lump（cold lump） | 暫定 | fukushuu__ou 訳出。塊 = lump（既出）の応用。「固まりを溶かす」= melt the lump |

### free/ 第7バッチ・不信（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 不信（主題語） | Distrust（見出し）／can't trust・cannot trust people（台詞内） | 暫定 | free 訳出（Issue #38）。見出し Distrust。en hub fushin-menu 独白 "how they see trust"・title "I can't trust people"（THEME_TITLES_EN）と役割分担 |
| 裏切る／裏切り／裏切られる | betray／betrayal／be betrayed | 暫定 | fushin 全話訳出 |
| 信頼／信じる | trust／trusting・trust | 暫定 | 信用 = trust（rich・既出）と同語に統一。こちらは対人信頼の核語で、返す者と見られること（信用）とは文脈で区別する |
| 図鑑／標本 | a field guide／specimen(s) | 暫定 | fushin__aristo 訳出。本話の核比喩。一匹（人・手への転用）も specimen で受け、Vincia 結びの「一匹ずつ」は one at a time |
| 形（共通する／皆に通じる） | the form common to them／the form that runs through them all | 暫定 | fushin__aristo 訳出。帰納の語は原文に無いため induction と術語化せず原文の言い回しのまま |
| 思い込み | an assumption | 暫定 | fushin__aristo 訳出。思い違い = error（既出）と原文の語で書き分け |
| 刺さる／刺さらない | pierce／not pierce | 暫定 | fushin__aristo 訳出。反復核語 |
| 白紙の信頼 | blank-page trust | 暫定 | fushin__aristo 訳出。unconditional は原文に無い含意を足すため不採用 |
| 観つづける根気 | the patience to keep observing | 暫定 | fushin__aristo 訳出。結論句、Theo 反復も同形 |
| 腑分けする | take apart | 暫定 | fushin__aristo／fushin__kantia 訳出。kantia 紹介の「冷たく腑分け」も同形 |
| 自然状態 | the state of nature | 暫定 | fushin__kantia 訳出。カント標準訳 |
| 設立する／設立すべき課題 | establish／a task that people must establish | 暫定 | fushin__kantia 訳出。『永遠平和のために』の「平和は設立されねばならない」に対応。Theo の反復も establish |
| 身構える／警戒し合う | brace against each other・brace oneself／keep watch on each other | 暫定 | fushin__kantia／fushin__spino／fushin__hue 訳出。身体反応として。hue の身構えた顔は guarded |
| 岸／両岸／向こう岸 | bank／the two banks／the far bank | 暫定 | fushin__kantia 訳出。spino の岸 = shore（既出）とは川の文脈で書き分け |
| 板 | plank | 暫定 | fushin__kantia 訳出。一枚／一本の数え方の揺れは one plank at a time に統一 |
| 架かる／架ける | span／build across | 暫定 | fushin__kantia 訳出。橋の核動詞。築く = build と併用 |
| 欠けている | lacking | 暫定 | fushin__kantia 訳出。欠陥 = a defect（既出）と原文の語で書き分け |
| 主語／述語／判断 | subject／predicate／judgment | 暫定 | fushin__hegru 訳出。判断力 = judgment（既出）と同語 |
| 札を貼る／剥がす／貼り直す | paste on a label／peel off／paste on again | 暫定 | fushin__hegru 訳出。札 = a label（既出）。原文のラベルも label に統一。糊 = glue |
| 流れ返る／流し返す | flow back／let … flow back | 暫定 | fushin__hegru 訳出。核表現、引用部と結論部で同形 |
| 当人 | the person themselves／the person under the label | 暫定 | fushin__hegru 訳出。性別不明のため they で受ける |
| 裏切り者 | traitor | 暫定 | fushin__hegru 訳出 |
| 固い（札） | hard（"What is hard is the label"） | 暫定 | fushin__hegru 訳出。反復3回同形。dekaris の固いもの = something solid と文脈で書き分け |
| 問い直す | ask again | 暫定 | fushin__hegru 訳出。反復核語 |
| 戸／戸口 | door／doorway | 暫定 | fushin__hegru 訳出。心の戸 = the door of my heart |
| 鵜呑みにする | swallow things whole | 暫定 | fushin__dekaris 訳出 |
| 真理 | truth | 暫定 | fushin__dekaris 訳出。真相 = the truth（既出）と原文の語で書き分け |
| 性質の悪い奴 | some ill-natured one | 暫定 | fushin__dekaris 訳出。悪霊（evil demon）と術語化して解釈を断定しない |
| 疑いの海／漂う | a sea of doubt／drift | 暫定 | fushin__dekaris 訳出。核比喩。結び「漂うのをやめろ」= stop drifting |
| 錨を下ろす | drop anchor | 暫定 | fushin__dekaris 訳出。Theo・Vincia でも同形 |
| 不動の一点／動かぬ一点 | an immovable point／one unmoving point | 暫定 | fushin__dekaris 訳出。原文の言い換えどおり2形 |
| 欺く／欺かない | deceive／does not deceive | 暫定 | fushin__dekaris 訳出。反復核語 |
| 据える | set in place | 暫定 | fushin__dekaris 訳出 |
| 満ち足りた、欠けの無いもの | something truly fulfilled, with nothing lacking | 暫定 | fushin__dekaris 訳出。神と名指しせず原文の描写のまま |
| 支点／手繰り戻す | fulcrum／haul back | 暫定 | fushin__dekaris 訳出。昔の男はアルキメデスと名指ししない |
| 組み直す | rebuild | 暫定 | fushin__dekaris 訳出。結論句 |
| 信じ込む | trust everything whole | 暫定 | fushin__dekaris 訳出（Vincia 結び）。「丸ごと委ねる」= entrusting yourself to it whole と響きを揃えた |
| 善意 | goodwill | 暫定 | fushin__spino 訳出。ティータイム sage-time の mutual goodwill と同系。結論語（信頼は善意ではない） |
| 賭ける／賭け | bet／a bet | 暫定 | fushin__spino／fushin__hue／fushin__ou 訳出。既出「賭けろ = place your bet」「一番損な賭け」と同系 |
| 占い | fortune-telling | 暫定 | fushin__spino 訳出。divination と術語化しない |
| 背中合わせ／背を預け合う | back to back／leave one's backs with each other | 暫定 | fushin__spino 訳出。核比喩一式 |
| 体重を預ける | leave one's weight with (someone) | 暫定 | fushin__spino 訳出。entrust より身体感覚を保持 |
| 形（支え合える形） | shape | 暫定 | fushin__spino 訳出。結論語。form は哲学的含意が強いため shape。寂しさの形 = shape（既出）と同系 |
| 利が噛み合う／仕組み | interests mesh／an arrangement | 暫定 | fushin__spino 訳出。噛み合う = mesh は既出（aseri__hegru）を応用。mechanism は機械的、system は大げさなため arrangement |
| 共通の地面 | common ground | 暫定 | fushin__spino 訳出。地面 = ground（既出）と同系 |
| 聖人 | a saint | 暫定 | fushin__spino 訳出。結び |
| 天秤／皿 | a balance／a pan | 暫定 | fushin__hue 訳出。核比喩。秤 = scale（既出 hegru）と原文の語で書き分け。皿 = pan は既出。例外: gouman__aristo の秤は皿・錘・目盛りを伴う器具の実態により a balance（第9バッチ節の目方行参照） |
| 経験の山 | the pile of experience | 暫定 | fushin__hue 訳出。山の比喩を pile で保持 |
| 針／目盛り（細かい） | the needle／finer marks | 暫定 | fushin__hue 訳出。目盛り = a mark は既出（aseri__hue）を応用 |
| 証言 | testimony | 暫定 | fushin__hue 訳出。『人間知性研究』第十節の標準語 |
| 理にかなう | makes sense | 暫定 | fushin__hue 訳出。「どっちに賭けるのが理にかなうか」 |
| 量る | weigh | 暫定 | fushin__hue 訳出。ヴィンチアの紹介「量り方」も how to weigh |
| 信義 | good faith | 暫定 | fushin__makiya 訳出。ヴィンチア紹介。信頼 = trust と原文の語で書き分け |
| 雇い兵／傭兵 | hired soldiers／mercenaries | 暫定 | fushin__makiya 訳出。原文の語の違いを保持 |
| 援軍 | auxiliaries | 暫定 | fushin__makiya 訳出。『君主論』の標準訳語。既出「借り物の武器 = borrowed arms」と同系 |
| 足場 | footing | 暫定 | fushin__makiya 訳出。土台 = foundation は既出（atarimae__kantia）を応用 |
| 借り物の力 | borrowed strength | 暫定 | fushin__makiya 訳出 |
| 選び抜く | pick out | 暫定 | fushin__makiya 訳出。結論動作、反復も同形 |
| 丸投げする | hand everything over (to someone) | 暫定 | fushin__makiya 訳出。明け渡す = hand over（既出）と同系 |
| 従属する／並んで立つ | be subordinate to／stand alongside | 暫定 | fushin__makiya 訳出。結び |
| 朱子／大儒 | Zhu Xi／a great Confucian scholar | 暫定 | fushin__ou 訳出。標準表記。説 = teaching とし doctrine と断定しない |
| 本意 | true intent | 暫定 | fushin__ou 訳出。「相手の本意は、きみと一つだ」 |
| 和す／和す道 | make peace／the way to make peace | 暫定 | fushin__ou 訳出。核語。reconcile は和解の成立含意が強いため make peace |
| 根（一つに帰る） | the root (had returned to one) | 暫定 | fushin__ou 訳出 |
| 一念 | a single thought | 暫定 | fushin__ou 訳出。「敵だ、という一念」。念 = thoughts（既出 aseri__ou）と同系 |
| 芽のうちに止める | stop it while it is still a bud | 暫定 | fushin__ou 訳出 |
| 歩み寄る／挨拶を返す | take a step toward／return the greeting | 暫定 | fushin__ou 訳出。結論動作。挨拶を返すはヴィンチア結びでも同形 |
| 先輩 | a senior colleague | 暫定 | fushin__kantia 訳出。ai__dekaris 既出形 "a senior colleague at work" に一致させる。裸の a senior は高齢者・上級生に寄るため不採用 |
| 同名の編著（テロップの記述的項目） | 『同名の編著（どうめいのへんちょ）』（中巻に関連書簡） (Japanese) | 暫定 | fushin__ou 訳出。著作名でない記述的項目で citations.ts WORKS_EN に無く、citationEn のフォールバック（日本語表記＋ `(Japanese)`）と §4「訳せない章節は日本語表記＋ `(Japanese)`」に従った |

### free/ 第8バッチ・幻想（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 幻想（主題語） | Illusion（見出し） | 暫定 | free 訳出（Issue #38）。見出し Illusion。en hub gensou-menu 独白 "reality from illusion" と一致。title は "I can't tell what's real"（THEME_TITLES_EN） |
| 想像（ファンタシア） | imagination (phantasia)（初出のみ術語併記、以降は imagination） | 暫定 | gensou__aristo 訳出。想像 = imagination（fuan__spino 既出）に、原文が術語ファンタシアを明示するため初出のみ併記 |
| 像 | image | 暫定 | gensou__aristo 訳出。本話の核語。現れ = appearance（既出）と原文の語で書き分け |
| 感覚 | sensation | 暫定 | gensou__aristo 訳出。アリストテレス文脈の標準語 |
| 判断（アリスト） | judgment | 暫定 | gensou__aristo 訳出。像と対置される働き。判断力 = judgment（既出）と同語 |
| 棚を分け直す | sort (them) back onto separate shelves | 暫定 | gensou__aristo 訳出。アリストの棚の比喩を保持（douchou__aristo／fushin__aristo の先例と一貫。第8バッチ PR レビューで一般動詞化を差し戻し） |
| 幻と現 | illusion and reality | 暫定 | gensou__aristo 訳出。「現」は現実の略として reality で受ける（gensou__ou の「何が現で、何が幻か」も同形） |
| 枠（カンティア） | frame | 暫定 | gensou__kantia 訳出。本話の核比喩。形式 = form と書き分け |
| 認識の共通の形式 | a common form of cognition | 暫定 | gensou__kantia 訳出。認識 = cognition（能力名の確定訳と同系）。recognition（承認のヘーゲル訳）と混線させない |
| 経験的実在論 | empirical realism | 暫定 | gensou__kantia 訳出。カント標準訳 |
| 観念論 | idealism | 暫定 | gensou__kantia 訳出。同上 |
| 妄想 | delusion | 暫定 | gensou__kantia 訳出。現象ではないものとして否定される文脈。illusion（幻）と書き分け |
| 公共の現実 | a public reality | 暫定 | gensou__kantia 訳出。「君一人の夢」との対置を保つため public を明示 |
| 共通の広場 | a common square | 暫定 | gensou__kantia 訳出。結びの比喩。plaza より素朴な語感で、末尾「足元が硬くなった」の地面の語感と響き合わせた |
| 裂け目／亀裂 | rift | 暫定 | gensou__hegru 訳出。原文が両語を同一対象に使うため統一 |
| 媒介される | are mediated | 暫定 | gensou__hegru 訳出。ヘーゲル文脈の標準語 |
| 契機（ヘグルの Moment） | moments | 暫定 | gensou__hegru 訳出。「知る働きと対象が同じ運動の契機」は技術的 Moment のため moment（ai__hegru 先例）。一般語の契機 = occasion（ティータイム PR-2 節）と文脈で分ける |
| 灯り（spino の光の比喩） | light | 暫定 | gensou__spino 訳出。光が自身と闇を照らす比喩の物理的用法で、概念としての『灯』の一般名詞使用ではない（要判断には当たらない。第1バッチ ai__hegru の炎の先例と同型） |
| うつつ | waking life | 暫定 | gensou__spino 訳出。夢との対語 |
| 太鼓判を押す | give it their seal of approval | 暫定 | gensou__spino 訳出。証明者の連鎖の文脈。不特定の第三者は their で受ける |
| 切れ切れの寄せ集め（の思い） | (a thought) pieced together in fragments | 暫定 | gensou__spino 訳出。第一種の認識の描写を術語化して解釈を固定しない |
| 明るく見通す／見通された思い | see through brightly／a thought seen through brightly | 暫定 | gensou__spino 訳出。直後の光の比喩と bright の語鎖を保つため |
| 全体は、その一部分より大きい | "The whole is greater than its part." | 暫定 | gensou__spino 訳出。『エチカ』の共通概念の標準的な英訳形 |
| 靄（もや） | haze | 暫定 | gensou__hue 訳出。一塊 = one big lump と対にした |
| 一塊 | one big lump | 暫定 | gensou__hue 訳出。一つの塊 = one lump（おはこ既出）と同系 |
| 二股のフォーク／また | two-pronged fork／prong | 暫定 | gensou__hue 訳出。Hume's fork の標準形。「刺す」も stick で統一 |
| 炎にくべろ | throw into the flames | 暫定 | gensou__hue 訳出。Hume の名文句の直引用にせず、ヒュー自身の砕けた言い換えとして |
| 歯切れの悪い（声） | (a voice that) lacks crispness | 暫定 | gensou__makiya 訳出。ヴィンチアの評 |
| 建前 | facade | 暫定 | gensou__makiya 訳出。きれいごと = fine-sounding words（既出）とは原文の語が違うため分けた |
| 財布のひも／懐の勘定 | the strings of a purse／the reckoning in that person's purse | 暫定 | gensou__makiya 訳出。実利の声。勘定を会計用語として断定しない |
| （道徳が）寝返る | change sides | 暫定 | gensou__makiya 訳出。Mandragola の話の核 |
| 推して知るべし | you can guess the rest | 暫定 | gensou__makiya 訳出。断定を強めず含みを残す形 |
| 玉（オウの比喩） | jewel | 暫定 | gensou__ou 訳出。ball／jade は材質や形状を足すため避け、艶・映す性質だけを運ぶ中立な語 |
| 艶 | luster | 暫定 | gensou__ou 訳出。玉の比喩の核語 |
| 曇り | clouding | 暫定 | gensou__ou 訳出。名詞形で統一 |
| 覆いを取る | take away the covering | 暫定 | gensou__ou 訳出。「作るのではなく取るだけ」の対句を保つ |
| 私欲の塵 | the dust of selfish desire | 暫定 | gensou__ou 訳出。塵 = dust（既出）と同系 |

### free/ 第9バッチ・傲慢（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 傲慢（主題語） | Arrogance（見出し） | 暫定 | free 訳出（Issue #38）。見出し Arrogance。title は "I keep looking down on people"（THEME_TITLES_EN）。台詞内の術語としての高慢・誇りは pride（下記）で分け、見下す行為そのものは looking down on で受ける |
| 高慢（スピノの術語） | pride | 暫定 | gouman__spino 訳出。『エチカ』III 感情の定義26 の superbia の標準訳。自分を実物より大きく描く心の癖として定義される |
| 誇り／卑下（ヒューの対） | pride／humility | 暫定 | gouman__hue 訳出。『人間本性論』II.i の対の標準訳。卑下は「自分を対象にした苦」として説明される術語用法で、現代語の謙虚さの含意とはずれる点は原文の術語性として保持 |
| 自画像 | a self-portrait | 暫定 | gouman__spino 訳出。本話の核比喩。寸法 = measurements、寸法どおりに = true to its measurements、等身大 = life-size／one's true size、盛る = pad out、膨らんだ（絵） = swollen、虚像 = an image (one's eyes drew on their own)、背丈 = stature と一式 |
| 完全な一本の糸 | a single complete thread | 暫定 | gouman__spino 訳出。糸 = thread（第1バッチ既出）の応用 |
| 物差し（スピノ） | a ruler | 暫定 | gouman__spino 訳出。高さを測ったかと問う文脈。目盛り系の語とは文脈で分ける |
| 情念 | passion | 暫定 | gouman__hue 訳出。既出（第1バッチ）と同語 |
| 観念（ヒューの術語） | ideas | 暫定 | gouman__hue 訳出。観念がつながる = ideas connect、二段の連合 = a twofold association（実文は連合を分解して表現し、"association of ideas" の語句自体は使っていない）。ヒューム経験論の術語であり、プラトン的イデア（§1 の要判断）ではない。小文字 ideas で統一し大文字化しない |
| 照り返し | reflection | 暫定 | gouman__hue 訳出。本話の核比喩（光の照り返し）。取り分 = one's share、鏡 = mirror、一人芝居 = a one-person show、生の絵の具 = raw pigments と一式 |
| 目方 | weight | 暫定 | gouman__aristo 訳出。本話の核。秤 = a balance（fushin__hue の天秤 = a balance と同系。本話は目盛り・錘の文脈のため scale とせず balance）、目盛り・刻み = marks／graduations、錘 = weights、台（秤の） = the pan（皿 = pan 既出と同系） |
| 配分的正義 | distributive justice | 暫定 | gouman__aristo 訳出。原文が術語として名指すため『ニコマコス倫理学』V の標準訳を使う。分け前 = a share、正しい分け前 = a right share。「等しい者には等しく、等しくない者には等しくなく」= To equals equally, to unequals unequally |
| 値踏み（の対象） | appraise／an object to be appraised | 暫定 | gouman__kantia 訳出。makiya の値踏みする = price (someone) in one's head と話で書き分け |
| 手段として扱う／目的それ自体 | treat as a means／an end in itself | 暫定 | gouman__kantia 訳出。カント標準訳。原文が定式として名指す |
| 礎石／荷重を負う | foundation stones／bear the load | 暫定 | gouman__kantia 訳出。本話の核比喩（橋のアーチ） |
| 目的の王国 | the kingdom of ends | 暫定 | gouman__kantia 訳出。カント標準訳 |
| 万人の従う法則 | a law everyone follows | 暫定 | gouman__kantia 訳出。第6バッチ既出形と一致 |
| 卑屈になる | turn servile | 暫定 | gouman__kantia 訳出。段差を恐れて卑屈になる文脈 |
| 盤／対局者／踏み台 | the board／players across the board／a stepping stone | 暫定 | gouman__kantia 訳出。競うことの比喩一式 |
| 石くれ | a lump of stone | 暫定 | gouman__kantia 訳出。「人は石くれになる」 |
| 空っぽの普遍 | the empty universal | 暫定 | gouman__hegru 訳出。本話の核語 |
| 幹／枝 | trunk／branches | 暫定 | gouman__hegru 訳出。枝を払った棒 = a stick with all its branches lopped off、貫く = run through、具体的な高さ = concrete height と一式 |
| 良識 | good sense | 暫定 | gouman__dekaris 訳出。『方法序説』冒頭の標準訳（bon sens）。持ち分 = a share、方法 = method と一式 |
| 段取りが悪い／先を読む | bad at planning ahead／read further ahead | 暫定 | gouman__dekaris 訳出。曲がった道／真っ直ぐな道 = a crooked road／a straight road と対 |
| 群衆 | the multitude | 暫定 | gouman__makiya 訳出。『ディスコルシ』I.58 の論旨。広場 = the square、合議 = deliberation、烏合の衆 = a disordered mob、君主 = a prince、民 = the people と一式 |
| 勘定に入れる | count them in | 暫定 | gouman__makiya 訳出。「見下さず、まず勘定に入れろ」。対象は見下しかけた相手（人）。判断材料 = material for judgment、削り合う = shave down each other's (mistakes) |
| 一段下に置く | place／set one rung below | 暫定 | gouman__makiya 訳出。spino の見下しの言い回し（line people up below）とも同系 |
| 灯（概念としての一般名詞形） | the light | 確定 | gouman__ou 訳出。kako 判断 2026-12-20（§1 act1-01 節の行と対応）。「相手の胸の灯」「その奥の灯」「灯が点っている」等、本話の核比喩 |
| 明徳 | bright virtue | 暫定 | gouman__ou 訳出。『大学』『大学問』の核語。オウ自身の定義（生まれつき胸に点る、善悪を判ずる明かり）により the light と接続される。「明徳を明らかにし、民に親しむ」= make bright virtue shine clear, and draw close to the people |
| 火種 | spark | 暫定 | gouman__ou 訳出。「きみの胸のものと同じ火種」。灯が点っている = the light is burning、同じ火 = the same fire、同じ根 = the same root と一式（火の比喩チェーン） |
| 覆い | the covering | 暫定 | gouman__ou 訳出。「覆いを取る」は gensou__ou 既出。本話では「覆いの厚さ」「覆いの奥の灯」の核比喩として展開 |
| 枝葉 | branches and leaves | 暫定 | gouman__ou 訳出。「できることの差は枝葉だ」 |
| 足場（見下す） | the foothold (for looking down) | 暫定 | gouman__ou 訳出。「見下す足場が消える」「足場が一段、低くなる」。冒頭の「ひとつ高い場所」= one step higher up と段の比喩で一貫 |
| 低く見積もる | measure (it) as lower | 暫定 | gouman__ou 訳出。「同じ高さにある灯を、低く見積もっただけだ」 |
| 知って動かねば、知らぬのと同じ | To know and not act is the same as not knowing. | 暫定 | gouman__ou 訳出。知行（能力名 Knowledge and Action）の核。「観念で終わらせるな」は既出 a mere notion（第1バッチ節）で処理 |
| 頭を下げる | bow your head | 暫定 | gouman__ou 訳出。本話の反復モチーフ（相手に教わる・足場が一段低くなる、と対になる） |

### free/ 第10バッチ・変化（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 変化（主題語） | Change（見出し） | 暫定 | free 訳出（Issue #38）。見出し Change。title は "I want to change but can't"（THEME_TITLES_EN）。全話共通の核は「外から押し込む」対「内から／仕組み／一手」の対立 |
| 外から押し込む | push in from outside | 暫定 | henka__aristo 訳出。全話に通じる対立軸の片側。歯を食いしばる = gritting your teeth と一式 |
| 自然（内なる原理） | nature | 暫定 | henka__aristo 訳出。「変化と静止の、内側の原理」= the inner principle of change and of rest。桶の水 = water in a bucket（押されて動く）、川 = a river that flows on its own と一式 |
| 心術 | the disposition of the heart | 暫定 | henka__kantia 訳出。原文は「心の根の向きを心術と呼ぶ」。実文は the direction of that root of the heart と置いてから the disposition of the heart で受ける |
| 道徳的回心 | a moral conversion | 暫定 | henka__kantia 訳出。『たんなる理性の限界内の宗教』の標準的扱い。心の根本の向きを入れ替える = replace the very direction of the root of the heart itself |
| 根／枝（カンティア） | the root／branches | 暫定 | henka__kantia 訳出。行い = branches、心術 = the root の比喩一式。枝を整える = tidy (up) the branches |
| ズレ | a mismatch | 暫定 | henka__hegru 訳出。食い違い = a discrepancy と文脈で分け、経験しきる = experience (it) through to the end |
| 見立て | a take (on things) | 暫定 | henka__hegru 訳出。「こうだという見立て」。組み変わる = is remade (from inside) |
| 脱皮／殻 | shedding／a shell | 暫定 | henka__hegru 訳出。内側が先 = what is inside comes first、殻が内側から割れる = the shell cracks from within |
| 実体 | substance | 暫定 | henka__dekaris 訳出。デカルト標準訳。「他の何ものも要らずに存在できる核」として導入 |
| 考えるもの | a thinking thing | 暫定 | henka__dekaris 訳出。res cogitans の標準訳 |
| 様態 | modes | 暫定 | henka__dekaris 訳出。導入時は appearances（見え方）と併記し modes で受ける。粘土と壺・皿 = clay, a pot, a plate と一式 |
| 重ね書き | overwriting | 暫定 | henka__spino 訳出。消す = erase、覆う = cover over と三項で分ける。消しゴム = an eraser |
| うすい鉛筆の文字／濃い墨 | faint letters (written in faint pencil)／thick ink | 暫定 | henka__spino 訳出。本話の核比喩。紙の表 = the surface of the page |
| 徳（スピノ） | virtue | 暫定 | henka__spino 訳出。「立派さや我慢ではなく、生き生きと動ける力そのもの」= the very power by which you can move, vividly alive。喜び・理解もその力の増大として受ける |
| 約束（ヒュー） | a promise | 暫定 | henka__hue 訳出。人が発明した道具 = a tool people invented、後から作られた仕組み = an arrangement made afterward。守らせるものは相手と得勘定 = the other person, and each other's reckoning of gain |
| 誓い（自分への） | a vow (to yourself) | 暫定 | henka__hue 訳出。「片側にしか署名欄のない契約」= a contract with a signature line on only one side。仕組みを足す = add an arrangement |
| オルディーニ | ordini | 暫定 | henka__makiya 訳出。「制度、法、慣わし」= institutions, laws, customs と原文の言い換えを併記。骨組み = the framework、仕組み = an arrangement（ヒューの arrangement と同語で受ける） |
| 為善去悪 | doing good and removing evil | 暫定 | henka__ou 訳出。原文の読み「いぜんきょあく」を (izen kyoaku) と括弧併記 |
| 一手 | a single move | 暫定 | henka__ou 訳出。本話の核語。目の前の一事 = the one thing before your eyes |
| 心の向きを正す | set the direction of your heart right | 暫定 | henka__ou 訳出。向きが違う = facing the wrong way、元の向き = the old direction と一式 |

### free/ 第11バッチ・怒り（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 怒り（主題語） | Anger（見出し） | 暫定 | free 訳出（Issue #38）。見出し Anger。title は "I'm at the mercy of my emotions"（THEME_TITLES_EN） |
| 激情 | excessive passion | 暫定 | ikari__aristo 訳出。長く激しく煮え立つ「怒りすぎ」の側。情念 = passion と同系で excess を明示。対の腑抜け側と並ぶ構造を保持 |
| 腑抜け | spiritless | 暫定 | ikari__aristo 訳出。何をされても怒れない側（湯がぬるすぎる側） |
| ちょうど（湯加減の） | just right | 暫定 | ikari__aristo 訳出。本話の核語。"just the right degree / temperature" で反復統一 |
| 鈍さ | dullness | 暫定 | ikari__aristo 訳出。穏やかさと取り違えるものとして |
| 早見表 | a single quick-reference chart | 暫定 | ikari__aristo 訳出。「一枚の早見表に書いて済むなら」の一般名詞として（作品名の含意は足さない） |
| 情動 | affect | 暫定 | ikari__kantia 訳出。長く居座る情念 = passion と区別するカント標準語。突風の比喩とセット |
| 裁定者 | adjudicator | 暫定 | ikari__kantia 訳出。本話の核比喩（胸の内の裁定者）。性別不定の比喩的存在のため代名詞は回避し "take up the pen and write the verdict" とした |
| 実践理性 | practical reason | 暫定 | ikari__kantia 訳出。裁定者の名として。カント標準訳 |
| 休廷 | adjourned（keep … adjourned） | 暫定 | ikari__kantia 訳出。「裁定を休廷にする」の核動作。判決 = verdict、傍聴席 = the gallery、怒号 = heckling と法廷比喩一式 |
| 自律 | autonomy | 暫定 | ikari__kantia 訳出。自分の立てた法で裁くことの名として。カント標準訳 |
| 誤審 | a miscarriage of judgment | 暫定 | ikari__kantia 訳出。怒りに任せた判決の結末 |
| 目印（待つ目印） | a marker | 暫定 | ikari__kantia 訳出。「一度眠る／歩く／湯を浴びる」を挟む目印 |
| 外化／疎外 | externalization / alienation | 暫定 | ikari__hegru 訳出。ヘーゲル標準訳の対で提示 |
| 我を忘れる | losing yourself / lose yourself | 暫定 | ikari__hegru 訳出。本話の核表現、反復統一 |
| （自分を）投げ出す | throw (oneself) out / be thrown out of yourself | 暫定 | ikari__hegru 訳出。核動作。「拾い上げて昇る」= pick up … and climb と対 |
| 段差（怒りの） | a step for climbing | 暫定 | ikari__hegru 訳出。結論語。「一段上の自分」= a self one step higher と一式 |
| 精気（動物精気） | animal spirits | 暫定 | ikari__dekaris 訳出。ティータイム既出の確定形を適用。「細かい流れ」= a fine stream |
| 精神（身体の動きを受け取る側） | the mind | 暫定 | ikari__dekaris 訳出。精気 = animal spirits との混線を避け mind で受ける |
| 機械（身体） | a machine | 暫定 | ikari__dekaris 訳出。「身体は一個の機械」= the body is a single machine。歯車 = gears、管 = tubes と一式 |
| 受動で被る | undergo, passively | 暫定 | ikari__dekaris 訳出。能動で起こすものではない、の対。受動/能動 = passive/active（既出）と同系 |
| 同意する | consent | 暫定 | ikari__dekaris 訳出。怒りの発生と同意・行動を分ける核語。意志 = the will と一式 |
| 隙間＝距離 | a gap / distance | 暫定 | ikari__dekaris 訳出。結論比喩。「隙間が距離だ」= That gap is distance |
| 手綱を取られない | not let the reins be taken | 暫定 | ikari__dekaris 訳出。手綱 = reins（第2バッチ既出）を応用 |
| 受け身の感情 | a passive emotion | 暫定 | ikari__spino 訳出。スピノの受動感情を術語化しすぎず原文の言い換えのまま |
| 受け身／能動 | passivity／activity | 暫定 | ikari__spino 訳出。結論部の対 |
| 妥当な理解 | adequate understanding | 暫定 | ikari__spino 訳出。『エチカ』の妥当な観念に対応する一般形 |
| 像／絵 | image／picture | 暫定 | ikari__spino 訳出。像 = image（第8バッチ節既出）、絵 = picture（fuan__spino 既出）と原文の語で書き分け。まっ黒な姿 = a pitch-black figure、白いところ = the white parts、筆を進める = paint on |
| 激しい情念／穏やかな情念 | violent passion／calm passion | 暫定 | ikari__hue 訳出。『人間本性論』II.iii.3 の標準対。情念 = passion は既出 |
| 理性は情念の召使い | Reason is their servant | 暫定 | ikari__hue 訳出。原文の言い換えのまま（slave と強めない） |
| 共感（ヒュー） | sympathy | 暫定 | ikari__hue 訳出。『人間本性論』の術語。伝染の仕掛け = a mechanism by which feelings infect us、事情が移る = circumstances seep over |
| 敵の塊 | a lump of enemy | 暫定 | ikari__hue 訳出。塊 = lump の既出と同系 |
| 燭台の小さな灯り／火種（ヒュー） | the small light on a candlestand／spark | 暫定 | ikari__hue 訳出。物理的な炎の比喩の流れであり、概念『灯』の要判断には当たらない。火種は gouman__ou の spark（確定チェーン）と同語で統一し "feed a spark to that quiet fire" とした |
| 決めつけ／頭ごなし | flatly …／flat judgment | 暫定 | ikari__makiya 訳出（"passed flat judgment on me"）。頭ごなしの断定は flatly 系でバッチ内統一: kantia "flatly doubted me"、spino「頭ごなしに責められた」"blamed me flatly, without hearing a word I said"、dekaris「決めつけられて」"Flatly judged without my say"。レビュー指摘で "talking down at me"（非標準な前置詞＋見下しへの置換）を全廃 |
| 竈（怒りの比喩） | a stove | 暫定 | ikari__makiya 訳出。「飯は一粒も炊けない」= cannot cook a single grain of rice |
| 運命（マキヤ） | Fortune | 暫定 | ikari__makiya 訳出。『君主論』25章の fortuna は川の比喩で擬人化された能動者のため標準訳どおり大文字。川の比喩一式: 増水 = swelling、堤 = embankment、濡れ鼠 = a drowned rat |
| カッと血がのぼる | the blood rushed to my head with a flash | 暫定 | ikari__ou 訳出。冒頭の身体感覚 |
| 踏みにじられた | trampled on | 暫定 | ikari__ou 訳出。「何が本当に踏みにじられたのか」が本話の核 |
| 逆境の底／怒りの底 | the bottom of adversity／the bottom of anger | 暫定 | ikari__ou 訳出。底へ降りる = descend to the bottom を反復核動詞に統一 |
| 瘴気 | miasma | 暫定 | ikari__ou 訳出。龍場流放の描写。地の果て = the ends of the earth、都を追われ = driven out of the capital |
| 砥石／刃を研ぐ | a whetstone／a blade is honed by being set against things | 暫定 | ikari__ou 訳出。「事に当てて研ぐ」の陽明の磨きの意を保持 |
| 心が開く | the heart opens | 暫定 | ikari__ou 訳出。結論句、Theo の反復も同形 |

### free/ 第12バッチ・意味（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 意味（主題語） | Meaning（見出し） | 暫定 | free 訳出（Issue #38）。見出し Meaning。title は "What am I living for?"（THEME_TITLES_EN）。en hub imi-menu 独白 "how they see meaning" と一致 |
| 働き（アリスト） | function | 暫定 | imi__aristo 訳出。エルゴンの標準訳。本話の核語として全箇所統一 |
| 理性に従う活動 | activity in accordance with reason | 暫定 | imi__aristo 訳出。『ニコマコス倫理学』I.7 の標準句 |
| よく果たすべき働き／よく果たす | a function to fulfill well / fulfill well | 暫定 | imi__aristo 訳出。核語 function の反復形として統一 |
| 本性（アリスト文脈） | nature | 暫定 | imi__aristo 訳出。「きみの本性の『何のために』」= "the 'what for' of your own nature"。固有名化しない。既出「本性 | nature」（aseri 節）と同一訳の再出記録 |
| 自然目的 | a natural purpose | 暫定 | imi__kantia 訳出。カント Naturzweck の標準訳。木の自己産出の説明語 |
| 見なす（目的を） | regard (as if it had a purpose) | 暫定 | imi__kantia 訳出。「見つけたのではなく、見なした」の対比が核。find と対で統一 |
| 目的を立てる | set up a purpose | 暫定 | imi__kantia 訳出。既訳 ikari__kantia の "a law you set up yourself" と同じ set up で統一 |
| 行為の原理 | a principle of your action | 暫定 | imi__kantia 訳出。「目的は行為の原理として引き受けるもの」の受け皿。解釈を強めない標準形 |
| 一音／「ぽん」 | a single note / "pon" | 暫定 | imi__hegru 訳出。オーケストラ比喩の核。音そのものは訳さず "pon" で保持し反復統一 |
| かけがえのない一音 | an irreplaceable single note | 暫定 | imi__hegru 訳出。「抜いたら曲がへこむ」一音の位置づけ |
| 刻印／証印 | a seal | 暫定 | imi__dekaris 訳出。器の比喩。原文の刻印・証印の両語を seal 1語に統一（stamp は使わず） |
| 観念（自分を超えた意味の） | the idea (of a meaning beyond yourself) | 暫定 | imi__dekaris 訳出。デカルト的「観念」の一般語であり、プラトン的イデアの要判断とは別物（第2バッチ kantia「理念」・第9バッチ hue「観念 = ideas」の判定と同型） |
| 源 | the source / a larger source | 暫定 | imi__dekaris 訳出。刻印の出どころ。神等への名指しに寄せず原文どおり source で保持 |
| 有限な（お前） | finite (you) | 暫定 | imi__dekaris 訳出。「有限なお前にそれは作れん」の対比語として標準形 |
| 灯る（動詞、小さな刻印が） | glow（"a small seal had been glowing"） | 暫定 | imi__dekaris 訳出。概念『灯』ではなく刻印が光る物理的描写のため "the light" は使わない |
| すうすうと風通しがよい（胸の描写） | drafty | 暫定 | imi__hegru／imi__dekaris 訳出。セオの胸の空洞描写を両話で同語に統一。擬音の直写は避けた。既出「すうすう寒い（胸）| drafty」（douchou__kantia）の拡張統一 |
| 何のために（台詞内の引用形） | "what for" | 暫定 | imi__spino 訳出。title "What am I living for?" の名詞化引用として本話の核語に統一 |
| 必然で（在る） | by necessity | 暫定 | imi__spino 訳出。スピノの必然性の標準表現。本性 = nature（既出）に接続 |
| 職人（時計の） | craftsman | 暫定 | imi__hue 訳出。時計論証で「作る者」を一貫。設計者 = designer と書き分け |
| 世界の設計図 | the world's blueprint | 暫定 | imi__hue 訳出。「設計図の側／こっち側」の対比を保つ核比喩 |
| 綱（推論の比喩） | rope | 暫定 | imi__hue 訳出。時計→職人の推論を宇宙へ伸ばすと切れる、という比喩チェーンを保持 |
| 意味を外注する | outsource (meaning) to somewhere in the universe | 暫定 | imi__hue 訳出。原文の現代的な言い回しを強めずそのまま |
| 接着剤／糊 | glue | 暫定 | imi__makiya 訳出。本話の核比喩。効く = works / is working（既訳マキヤの "whether it works" 系に統一） |
| 腐った糊 | rotten glue | 暫定 | imi__makiya 訳出。「くっついて見えて内側から侵す」悪い意味の比喩として直訳保持 |
| 束ねる／一枚に束ねる | bind / binds … into a single sheet | 暫定 | imi__makiya 訳出。板＝日々を束ねる接着剤の比喩一式 |
| 静かな楽 | a quiet joy | 暫定 | imi__ou 訳出。本話の核語 |
| 足元の一事 | one thing at your feet | 暫定 | imi__ou 訳出。知行の最小実践を「足元の地面」の比喩と同軸に置く |
| 地平 | horizon | 暫定 | imi__ou 訳出。意味を探す遠方の比喩。地面 = the ground under your feet と対で統一。既出（fuan 節の複合行「蜃気楼／水たまり／地平／日盛り」）と同一訳の単独再出記録 |
| 本質 | essence | 暫定 | imi__spino 訳出。「在ること、それ自体が、もうきみの本質」= "is already your essence」。スピノザ文脈の術語寄りの語として記録 |
| 啓示 | revelation | 暫定 | imi__aristo 訳出。「外から降る啓示ではない」= "not a revelation that falls from outside" |

### free/ 第13バッチ・依存（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 依存（主題語） | Dependence（見出し） | 暫定 | free 訳出（Issue #38）。title は "I want to quit but can't"（THEME_TITLES_EN） |
| 性向 | disposition | 暫定 | izon__aristo 訳出。既出「性向 \| disposition」と同一訳の再出記録。轍の比喩と対をなす核語（ヘクシスの標準訳） |
| 轍 | rut | 暫定 | izon__aristo 訳出。新しい轍 = a new rut |
| （薄い）筋 | a thin groove | 暫定 | izon__aristo 訳出。轍と書き分け groove で統一 |
| 正しい行為を重ねて正しい人になる | We become just by doing just acts | 暫定 | izon__aristo 訳出。『ニコマコス倫理学』II.1 の標準英訳として引用 |
| 意志の弱さ | weakness of will | 暫定 | izon__aristo 訳出。本バッチ全話に通じる対比語 |
| 型／鋳型 | mold | 暫定 | izon__kantia 訳出。流し込む比喩一式の核 |
| 法則 | law | 暫定 | izon__kantia 訳出。習慣との対比軸 |
| 習慣は必然を装う | Habit masquerades as necessity | 暫定 | izon__kantia 訳出。本話の核句 |
| 罅 | a crack | 暫定 | izon__kantia 訳出。型に罅を入れる = put a crack in the mold |
| 繰り返し／必然 | repetition / necessity | 暫定 | izon__kantia 訳出。切り分けの対 |
| 偽物の無限 | spurious infinity | 暫定 | izon__hegru 訳出。ヘーゲル標準訳 |
| 本物の無限 | true infinity | 暫定 | izon__hegru 訳出。偽物の無限との対 |
| 還る | return | 暫定 | izon__hegru 訳出。線がぐるりと向きを変えて還ってくる |
| 松果腺 | the pineal gland | 暫定 | izon__dekaris 訳出。デカルト標準訳 |
| 精気 | animal spirits | 暫定 | izon__dekaris 訳出。既出「精気 \| animal spirits」と同一訳の再出記録。デカルト標準訳 |
| 傾ける（一点を） | tilt | 暫定 | izon__dekaris 訳出。一点を傾ける = tilt the single point |
| 堰き止める | dam up | 暫定 | izon__dekaris 訳出。流れを堰き止める側の語 |
| 本性（スピノ） | nature | 暫定 | izon__spino 訳出。既出「本性 | nature」と同一訳の再出記録 |
| 石（近い感情）／山（遠くの理解） | the stone (a feeling close at hand) / the mountain (distant understanding) | 暫定 | izon__spino 訳出。本話の核比喩。遠近のしくみ = how nearness and distance work |
| 直接情念 | direct passion | 暫定 | izon__hue 訳出。『人間本性論』第2巻の標準術語 |
| フライング | a false start / false-starter | 暫定 | izon__hue 訳出。競走比喩で統一（実文 "a habitual false-starter" / "it false-started again"） |
| 走路／コース | course | 暫定 | izon__hue 訳出。「速さじゃなくてコース」の結論語 |
| 凪 | a calm | 暫定 | izon__makiya 訳出。本話の核比喩 |
| 鞭（痛みの） | a whip | 暫定 | izon__makiya 訳出。「痛みは人を動かし続ける鞭」 |
| 楽になった国ほど腐る | The easier a country has it, the more it rots | 暫定 | izon__makiya 訳出。本話の結論の核句 |
| 火種 | spark | 暫定 | izon__ou 訳出。gouman__ou の確定チェーンと同語の再出記録 |
| 一念発動する処、便ち是れ行なり | The moment a single thought stirs into motion, that is already action | 暫定 | izon__ou 訳出。『伝習録』の引用句として型を保持 |
| 観念（オウ） | a mere notion | 暫定 | izon__ou 訳出。ai__ou の既出 a mere notion（同句「観念で終わらせるな」）の再出記録。一般語であり、プラトン的イデアの要判断とは別物 |
| 灯る（火種が） | light / catch | 暫定 | izon__ou 訳出。マッチの火の物理的用法であり、概念『灯』の "the light" は使わない |

### free/ 第14バッチ・時間（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 時間（主題語） | Time（見出し） | 暫定 | free 訳出（Issue #38）。title は "I'm trapped in time gone by"（THEME_TITLES_EN） |
| 過ぎた時間 | time gone by | 暫定 | jikan 全話で統一。title と同形 |
| 時間とは、運動を、前と後ろに分けて数えた数 | Time is the number of that motion, counted by dividing it into before and after | 暫定 | jikan__aristo 訳出。『自然学』IV の定義に寄せた核句 |
| 数え手 | the counter | 暫定 | jikan__aristo 訳出。「数える心」と対 |
| 数える心 | a mind that counts | 暫定 | jikan__aristo 訳出。数え手と対をなす核語 |
| 直観の形式 | form of intuition | 暫定 | jikan__kantia 訳出。カント標準訳語 |
| 感性の枠 | a frame of (one's) sensibility | 暫定 | jikan__kantia 訳出 |
| 座標軸 | coordinate axis | 暫定 | jikan__kantia 訳出。時間の比喩の中核 |
| 止揚 | sublation | 暫定 | jikan__hegru 訳出。ヘーゲル標準訳語（Aufhebung）の再出記録 |
| 畳み込む／巻き込む | to fold up / to be taken up into | 暫定 | jikan__hegru 訳出。止揚の平易な言い換え側 |
| 厚み（本の） | thickness | 暫定 | jikan__hegru 訳出。読み終えたページが積もる本の比喩の中核。止揚と対 |
| 持続 | duration | 暫定 | jikan__dekaris / jikan__spino 訳出。デカルト・スピノザ双方で標準訳 duration（spino では永遠と対置） |
| 単純な本性 | a simple nature | 暫定 | jikan__dekaris 訳出 |
| 永遠の相のもとに（考える） | under the aspect of eternity | 暫定 | jikan__spino 訳出。sub specie aeternitatis の英語定形 |
| 永遠 | eternity | 暫定 | jikan__spino 訳出。「長い時間／終わらずに続くことではない」と対置される概念 |
| 理（ことわり） | reason | 暫定 | jikan__spino 訳出 |
| （本質を）原因の必然の中で妥当に理解する | understand (one's essence) adequately within the necessity of causes | 暫定 | jikan__spino 訳出 |
| 知覚（別々の瞬間の） | perceptions | 暫定 | jikan__hue 訳出。『人間本性論』の標準語 |
| 綴じる／結合の原理 | binding / a firm principle of binding | 暫定 | jikan__hue 訳出。糊 = glue、綴じ目 = seam と文脈で書き分け |
| 政体 | polity | 暫定 | jikan__makiya 訳出。マキヤヴェリ標準訳 |
| （政体の）循環 | a cycle | 暫定 | jikan__makiya 訳出。興・栄・腐・刷新の輪 |
| 栄・腐・刷新 | prosperity, rot, renewal | 暫定 | jikan__makiya 訳出。車輪の比喩の構成要素として原文の順で |
| 輻 | a spoke | 暫定 | jikan__makiya 訳出。車輪の比喩 |
| 中（未発の） | equilibrium | 暫定 | jikan__ou 訳出。未発之中の標準訳。原文は書名（中庸）への直接言及ではないため書名化しない |
| 心の本体 | the original substance of the heart | 暫定 | jikan__ou 訳出 |
| 響き（鐘の比喩） | ringing | 暫定 | jikan__ou 訳出。鐘 = bell、撞く = strike とセット |

### free/ 第15バッチ・自由（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 自由（主題語） | Freedom（見出し） | 暫定 | free 訳出（Issue #38）。title は "I can't tell if I'm choosing freely"（THEME_TITLES_EN）。hub jiyuu-menu 独白 "how they see freedom" と一致 |
| 起点（行いの） | origin | 暫定 | jiyuu__aristo 訳出。行いの始まりの核語 |
| 自発的／非自発的 | voluntary / involuntary | 暫定 | jiyuu__aristo 訳出。ヘクーシオン／アクーシオンは (hekousion) / (akousion) で原語併記 |
| 強制 | compulsion | 暫定 | jiyuu__aristo / dekaris / hue 訳出。必然（necessity）と対置される側 |
| 必然 | necessity | 暫定 | jiyuu__hue 訳出。自由の反対は必然でなく強制、という核句の対 |
| 無知ゆえの行い | an act due to ignorance | 暫定 | jiyuu__aristo 訳出 |
| 混じったもの（行い） | "something mixed" | 暫定 | jiyuu__aristo 訳出。嵐に荷を捨てる船乗りの行い |
| 打つ鎚／打たれる釘 | the hammer that strikes / the nail that is struck | 暫定 | jiyuu__aristo 訳出。起点の内外を問う比喩の核 |
| 叡知的に見る | seen intelligibly | 暫定 | jiyuu__kantia 訳出 |
| 因果の側／自由の側 | the side of causality / the side of freedom | 暫定 | jiyuu__kantia 訳出。一枚の絵を二度見る比喩の対 |
| 獲得物（自由） | something acquired | 暫定 | jiyuu__hegru 訳出。自由は天から降ってこない、の核語 |
| 広間（歴史の比喩） | a great hall | 暫定 | jiyuu__hegru 訳出。ひとり→幾人か→みんな、と広がる比喩 |
| 明晰に、判明に | clearly, distinctly | 暫定 | jiyuu__dekaris 訳出。デカルト標準訳語 |
| 釣り合った天秤 | a balance, evenly poised | 暫定 | jiyuu__dekaris 訳出。最も低い自由の比喩 |
| 判断を止める | stop your judgment | 暫定 | jiyuu__dekaris 訳出 |
| 汎神論者 | a man of God or Nature | 暫定 | jiyuu__spino 訳出。「〜論者」と決めつけない（§6 ルール6）。aseri の汎神家（the man of God or Nature）と同系で、本話では存在文のため a |
| 鎖 | chains | 暫定 | jiyuu__hue 訳出。自由 = 原因が無いことではなく鎖が無いこと、の核語 |
| 非支配 | non-domination | 暫定 | jiyuu__makiya 訳出。自由を測る一点 |
| ヴィヴェレ・リベロ | vivere libero | 暫定 | jiyuu__makiya 訳出。原語保持（フォルトゥナ等と同型）。「自由に生きる」と原文の言い換えを併記 |
| 能動（マキヤ、名詞対） | being active | 暫定 | jiyuu__makiya 訳出。「能動を手放した」側。passivity/activity の既出対とは文脈で分ける |
| 能動か、受動か（マキヤ、結論の二択） | active, or passive | 暫定 | jiyuu__makiya 訳出 |
| 致す | to extend | 暫定 | jiyuu__ou 訳出。致良知の核語。直後の説明文で意味を開く |
| 最後の現場 | the very end of the act | 暫定 | jiyuu__ou 訳出。書道比喩（一画を引ききる）との接続を優先 |
| 是非 | right and wrong | 暫定 | jiyuu__ou 訳出。よし・あしを判ずる心の対象 |
| 一画／字／墨の点 | a stroke / a character / a dot of ink | 暫定 | jiyuu__ou 訳出。選ぶことの書道比喩の構成要素 |

### free/ 第16バッチ・期待（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 期待（主題語） | Expectation（見出し） | 暫定 | free 訳出（Issue #38）。title は "I can't help getting my hopes up"（THEME_TITLES_EN）。hub kitai-menu 独白 "how they see expectation" と一致 |
| 真実味 | verisimilitude | 暫定 | kitai__aristo 訳出。『詩学』の「ありそうだ」と感じさせる力の核語。本話の反復も同形 |
| 構成的な使用 | constitutive use | 暫定 | kitai__kantia 訳出。カント標準語。統制的な使用と対で使う |
| 統制的な使用 | regulative use | 暫定 | kitai__kantia 訳出。カント標準語。理念（an idea、既出）の使い方の区別 |
| 仮象 | illusion | 暫定 | kitai__kantia 訳出。カント Schein の標準訳。初出は引用符付き "illusion" |
| 北極星 | the North Star | 暫定 | kitai__kantia 訳出。進路の比喩の核。到着点ではなく導きとして扱う |
| 導きの星 | a guiding star | 暫定 | kitai__kantia 訳出。北極星の言い換え側。約束された到着点 = a promised point of arrival と対 |
| 予告編 | a trailer | 暫定 | kitai__hegru 訳出。映画の比喩。本編 = the main feature と対で使う |
| 本編 | the main feature | 暫定 | kitai__hegru 訳出。予告編と対。生きた現実側 |
| 頭に浮かぶ像は、真理を、イメージの形で先取りしているだけだ | "The image that rises in the mind merely anticipates the truth, in the form of an image" | 暫定 | kitai__hegru 訳出。ヘグルの「像」は Vorstellung（イメージの形での先取り）として処理し、イデアとは扱わない |
| 欲望（デカリス） | desire | 暫定 | kitai__dekaris 訳出。デカルトの désir。スピノザの欲望 = desire (cupiditas)（既出）とは原文の語で書き分け。六つの大本の情念 = the six root passions（既出）の一つ |
| 希望（スピノの定義） | hope | 暫定 | kitai__spino 訳出。『エチカ』III の定義（確かでないものへの喜び）が核。恐れと対で統一 |
| 恐れ（スピノの定義） | fear | 暫定 | kitai__spino 訳出。希望と「同じ振り子の両端」の対 |
| 振り子 | pendulum | 暫定 | kitai__spino 訳出。本話の核比喩。「同じ振り子の両端」= the two ends of the same pendulum |
| 霧の橋 | a bridge over a river on a foggy morning | 暫定 | kitai__hue 訳出。本話の核比喩。過去 = こっち岸（this bank）／未来 = 霧の向こう岸（the bank beyond the fog）とセット |
| 習慣は人生の案内人 | "Habit is the guide of life" | 暫定 | kitai__hue 訳出。原文は「古い人が言っててさ」の伝聞形のため、Hume 原文（Enquiry V）の引用として格上げせず作中の言い回しのまま。習慣 = habit（ohako-hue 先例） |
| 過去（という）鏡 | the mirror of the past | 暫定 | kitai__makiya 訳出。本話の核比喩として統一。「過去は未来を読む鏡になる」も同系 |
| 絵空事 | a fantasy picture | 暫定 | kitai__makiya 訳出。「見たいものを未来に描く絵空事」。ou 話の「絵」とは原文の語が異なるため別形 |
| 実績 | track record | 暫定 | kitai__makiya 訳出。「願望でなく実績で計れ」の効用の語として統一 |
| 絵に描いた餅 | a rice cake drawn in a picture | 暫定 | kitai__ou 訳出。比喩のまま保持。「紙の餅」= paper rice cake と対。餅 = rice cake |
| 真の知 | true knowledge | 暫定 | kitai__ou 訳出。「聞いた話・描いた未来はまだ真の知ではない」。良知 = innate knowledge（既出）とは原文の語で書き分け |
| 本物の知 | real knowledge | 暫定 | kitai__ou 訳出。真の知 = true knowledge と原文の語（真／本物）で書き分け |

### free/ 第17バッチ・孤独（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 孤独（主題語） | Loneliness（見出し） | 暫定 | free 訳出（Issue #38）。title は "I'm lonely on my own"（THEME_TITLES_EN）。hub kodoku-menu 独白 "how they see loneliness" と一致 |
| 棚（アリスト） | a shelf | 暫定 | kodoku__aristo 訳出。「棚を作ろう」= make a shelf |
| 獣か、神か | a beast, or a god | 暫定 | kodoku__aristo 訳出。『政治学』I の核句 |
| 他者と善く生きる本性 | a nature to live well with others | 暫定 | kodoku__aristo 訳出。本性 = nature（aseri 節既出）の再出 |
| 働き（故障の対） | a function at work | 暫定 | kodoku__aristo 訳出。imi 節カノン「働き（アリスト）= function」の同語再出。本話では故障（breakdown）との対で at work の形。"That is not a breakdown. It is a function at work." |
| 羅針盤 | a compass | 暫定 | kodoku__aristo 訳出 |
| 非社交的社交性 | unsocial sociability | 暫定 | kodoku__kantia 訳出。カント標準訳（『普遍史の理念』の文脈） |
| 磁石／引力／斥力／N極 | a magnet / attraction / repulsion / the N pole | 暫定 | kodoku__kantia 訳出。距離の比喩一式 |
| ちょうどよい距離 | just the right distance | 暫定 | kodoku__kantia 訳出 |
| 胸のこわばり | the tightness in my chest | 暫定 | kodoku__kantia 訳出 |
| 私／我々（ヘグル） | "I" / "we" | 暫定 | kodoku__hegru 訳出 |
| 独り言 | talking to yourself | 暫定 | kodoku__hegru 訳出。「独り言は、ほんとうは、ひとりごとじゃない」= "Talking to yourself is, in truth, not talking by yourself alone." |
| 膜（冷たい膜） | a cold film | 暫定 | kodoku__hegru 訳出 |
| ほんとうの孤立 | true isolation | 暫定 | kodoku__hegru 訳出 |
| 精神（ヘグル） | spirit | 暫定 | kodoku__hegru 訳出。ティータイム PR-2 節既出と同一訳の再出 |
| 腑分けする | dissect | 暫定 | kodoku__kantia 訳出。fushin 節の take apart と同系 |
| 考える点 | a "thinking point" | 暫定 | kodoku__dekaris 訳出 |
| 船の操縦士 | the pilot of a ship | 暫定 | kodoku__dekaris 訳出 |
| 心と体が混ざって一個（体） | a single entity in which mind and body have mixed together | 暫定 | kodoku__dekaris 訳出。塩が水に溶ける比喩一式（salt dissolved into water）。教義文脈の「心」は既訳デカリス話のカノンどおり mind（胸の奥 = chest は対象外） |
| 胸がしんと冷える | my chest goes quietly cold, deep inside | 暫定 | kodoku__dekaris 訳出。実文の形に一致 |
| 崩す（デカリス） | break down | 暫定 | kodoku__dekaris 訳出。aseri__dekaris 節既出の再出 |
| 一枚の布／糸 | one piece of cloth / a single thread | 暫定 | kodoku__spino 訳出。本話の核比喩 |
| 縦糸／横糸 | warp / weft | 暫定 | kodoku__spino 訳出 |
| すうすう（胸） | drafty | 暫定 | kodoku__spino 訳出。douchou__kantia／imi 節既出の再出 |
| 汎神家 | the man of God or Nature | 暫定 | kodoku__spino 訳出。aseri 節既出の再出 |
| 跳ね返り／跳ね返る | "bouncing back" / bounce back | 暫定 | kodoku__hue 訳出。本話の核語、引用符付きで統一 |
| こだま | an echo | 暫定 | kodoku__hue 訳出 |
| 欠陥 | a defect | 暫定 | kodoku__hue 訳出。fuan 節既出（hegru/hue 統一形）の再出 |
| 相続／遺産 | an inheritance / an estate | 暫定 | kodoku__makiya 訳出 |
| 世襲の君主／新君主 | a prince who inherits a country by heredity / a new prince | 暫定 | kodoku__makiya 訳出 |
| 更地 | empty land | 暫定 | kodoku__makiya 訳出。本話の核語 |
| ヴィルトゥ | virtù | 暫定 | kodoku__makiya 訳出。ティータイム既出の再出 |
| 井戸／汲む・汲まれる／淀む | a well / draw from / stagnate | 暫定 | kodoku__ou 訳出。本話の核比喩一式 |
| 親民 | drawing close to the people | 暫定 | kodoku__ou 訳出。gouman__ou の "draw close to the people" と同系 |
| ひと汲み | one drawing (of water) | 暫定 | kodoku__ou 訳出 |
| 正体 | the true nature | 暫定 | kodoku__ou 訳出。hub 節既出の再出 |
| 知行家 | the man of Knowledge and Action | 暫定 | kodoku__ou 訳出。douchou 節既出の再出 |
| 観念で終わらせるな | do not let it end as a mere notion | 暫定 | kodoku__ou 訳出。ai__ou 既出の同句再出。一般語 notion でイデア要判断には当たらない |
| 『大学』（台詞内） | the Great Learning | 暫定 | kodoku__ou 訳出。citations.ts WORKS_EN の確定形。テロップの『大学問』= "Inquiry on the Great Learning" とは原文の語で書き分け |

### free/ 第18バッチ・幸福（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 幸福（主題語） | Happiness（見出し） | 暫定 | free 訳出（Issue #38）。title は "What is happiness?"（THEME_TITLES_EN）。hub koufuku-menu 独白 "how they see happiness" と一致 |
| エウダイモニア | eudaimonia | 暫定 | koufuku__aristo 訳出。術語としてそのまま提示。快（pleasure）とは別の棚に置く |
| 快 | pleasure | 暫定 | koufuku__aristo 訳出。幸福（happiness）・eudaimonia と区別される一過性の楽しさ |
| 竪琴弾き | a lyre player | 暫定 | koufuku__aristo 訳出。「生涯よく弾き続ける者」の比喩 |
| 一羽の燕が飛んできても、それで春になりはしない。一日で春になるわけでもない | One swallow does not make a spring, nor does one day | 暫定 | koufuku__aristo 訳出。『ニコマコス倫理学』I.7 の定型に寄せつつ原文の言い回しを保持 |
| 今年ひらいた花／咲き続けている木／消える花弁 | a flower that opened this year / the tree that keeps blooming / falling petals | 暫定 | koufuku__aristo 訳出。徳の習慣の核比喩 |
| 善意志／善い意志 | the good will | 暫定 | koufuku__kantia 訳出。無条件に善い唯一のもの |
| 刃 | a blade | 暫定 | koufuku__kantia 訳出。医師／暴漢の対。善悪は振るう者の意志が決める |
| 徳にふさわしい幸福 | happiness worthy of virtue | 暫定 | koufuku__kantia 訳出。善い意志に導かれた幸福 |
| 理念（ヘーゲル術語 Idee） | the Idea | 暫定 | koufuku__hegru 訳出。『美学講義』の術語としての標準訳。**プラトン的イデアの要判断とは別物**（第2バッチのカント「理念＝an idea」と同種の術語処理） |
| 感性的な形 | a sensuous form | 暫定 | koufuku__hegru 訳出。美の定義文で使用 |
| 雲間から差す陽 | the sun shining through a gap in the clouds | 暫定 | koufuku__hegru 訳出。現れの核比喩 |
| 喜び | joy | 暫定 | koufuku__dekaris 訳出。情念の一つとしての幸福 |
| 満足（自分の意志を善く使ったという） | satisfaction | 暫定 | koufuku__dekaris 訳出。誰にも取り上げられないもの |
| 地の底から湧く泉／井戸 | a spring welling up from the bottom of the earth / a well | 暫定 | koufuku__dekaris 訳出。源が内にある幸福の核比喩。器（vessel）と対比 |
| 至福 | blessedness | 暫定 | koufuku__spino 訳出。『エチカ』V p42 の定訳。JA 原文の構造（「善く生きたことへの褒美ではない」）をそのまま保持し、徳の含意は持ち込まない |
| 善く生きること | living well | 暫定 | koufuku__spino 訳出 |
| よく在ること | being well | 暫定 | koufuku__spino 訳出。「善く生きること（living well）」と原文の語の違いを保持して区別 |
| 足の軽さ | the lightness in the feet | 暫定 | koufuku__spino 訳出。坂を登る最中の軽さ＝歩行そのものに宿る幸福の比喩 |
| 宝箱 | a treasure chest | 暫定 | koufuku__spino 訳出。到達点に置かれた褒美の比喩 |
| 自分に役立つ／他者に役立つ／自分に心地よい／他者に心地よい | useful to oneself / useful to others / agreeable to oneself / agreeable to others | 暫定 | koufuku__hue 訳出。ヒューム自身の語の四分法 |
| 四つの引き出し | the four drawers | 暫定 | koufuku__hue 訳出 |
| 隣の子 | the kid next to you | 暫定 | koufuku__hue 訳出 |
| 混合政体 | mixed government | 暫定 | koufuku__makiya 訳出。『ディスコルシ』I.2 の定訳 |
| 王／重臣／民 | a king / the nobles / the people | 暫定 | koufuku__makiya 訳出。三つの勢力 |
| 単一政体 | a government of a single form | 暫定 | koufuku__makiya 訳出。monarchy とすると「君主制」に狭まるため、原文「単一の形」を保持 |
| 自分の中の議会 | the assembly inside you | 暫定 | koufuku__makiya 訳出 |
| 政変 | a coup | 暫定 | koufuku__makiya 訳出 |
| 本心 | one's original heart | 暫定 | koufuku__ou 訳出。本文では "your original heart" |
| 円満（もとから満ちている） | whole from the start / already full | 暫定 | koufuku__ou 訳出。「欠けがない」側面は whole、器の比喩では full で受ける |
| 器 | a vessel | 暫定 | koufuku__ou 訳出 |
| 濁り | clouding | 暫定 | koufuku__ou 訳出。水面の比喩。除く動作は clear away |
| 渇き | thirst | 暫定 | koufuku__ou 訳出。満ちているのに注ぎ足して溢れさせる状態の名 |

### free/ 第19バッチ・後悔（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 後悔（主題語） | Regret（見出し） | 暫定 | free 訳出（Issue #38）。title は "If only I had done it differently"（THEME_TITLES_EN）。hub koukai-menu 独白 "how they see regret" と一致 |
| 認知（『詩学』の anagnorisis） | recognition | 暫定 | koukai__aristo 訳出。核語。術語 anagnorisis は出さず標準訳の平易形 |
| 構想力 | imagination | 暫定 | koukai__kantia 訳出。カント Einbildungskraft の標準訳。productive imagination には寄せない |
| 直観 | intuition | 暫定 | koukai__kantia 訳出。カント標準訳。像（image）と対で使用 |
| 礎 | foundation | 暫定 | koukai__hegru 訳出。核比喩。土台・地盤は文脈で base / ground と書き分け |
| 情念 | passion | 暫定 | koukai__dekaris 訳出。既出「原初の情念 = primitive passions」と同系の単独形 |
| かじかむ | numbed with cold | 暫定 | koukai__dekaris 訳出。「過去に向かってかじかんでいる」= "numbed with cold toward the past" |
| 後悔（スピノザ術語・感情の定義17） | repentance / to repent | 暫定 | koukai__spino 訳出。『エチカ』III 感情の定義17 の定訳。実文は定義文のため動詞形 "To repent, you see, is to be made to pay twice" で使用。主題語 Regret とは原文の術語性で書き分け |
| 二度払い | paying twice / to be made to pay twice | 暫定 | koukai__spino 訳出。済んだ苦しみを悔いで再び払う比喩 |
| 詰みの盤 | a checkmated board on which only one move could be played | 暫定 | koukai__spino 訳出。実文では "a board that had only one move" 等の言い換えも併用。将棋は shogi のまま保持（盤・駒の比喩はそのまま通るため chess に寄せない） |
| 確からしさ | likelihood | 暫定 | koukai__hue 訳出。『人間本性論』I.iii の蓋然性の度合い |
| 伏せられた賽／出目 | a die lying face down / what came up | 暫定 | koukai__hue 訳出。開く前の賽と、開いて確定した目 |
| 後出し | playing out of turn | 暫定 | koukai__hue 訳出。結果を見てから手を出す不正の比喩 |
| 初心 | the first purpose | 暫定 | koukai__makiya 訳出。建国の志。本文の語彙に合わせ、概念名 return to beginnings は出さない |
| 原点 | the origin | 暫定 | koukai__makiya 訳出。『ディスコルシ』III.1 の立ち返り先 |
| ズレ（初心からの） | drift | 暫定 | koukai__makiya 訳出。時とともに志から逸れていく動き。第10バッチの ズレ = a mismatch（二者の食い違い）とは原文の意味で書き分け |
| 錘／梃子 | a weight / a lever | 暫定 | koukai__makiya 訳出。後悔の二つの使い方の対 |
| 立ち返りの合図 | a signal of return | 暫定 | koukai__makiya 訳出 |
| 綯う／綯い上がる | to twist (strands) together / to be twisted up | 暫定 | koukai__ou 訳出。縄の核比喩 |
| 一筋（縄の） | one strand | 暫定 | koukai__ou 訳出 |

### free/ 第20バッチ・迷い（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 迷い（主題語） | Indecision（見出し） | 暫定 | free 訳出（Issue #38）。title は "I dither and can't decide"（THEME_TITLES_EN・names.ts 正本）。hub mayoi-menu 独白 "how they untie indecision" と一致。台詞内は indecision／waver／can't decide 等で文脈により受ける |
| 三段論法 | syllogism | 暫定 | mayoi__aristo 訳出。核語。hegru の推論（Schluss）も同語 syllogism で受ける（下記推論行参照）。原文の設計どおり両話で同語になる |
| 中間項／中名辞 | the middle term | 暫定 | mayoi__aristo 訳出。JA の「中間項--中名辞」の言い換えは実文 "the middle term --the term in the middle" で保持。前提 = premises、帰結する = follows (of necessity) と一式 |
| いくつかのことが置かれると、それとは別のことが、必然的に帰結する | When some things are placed, something other than them follows of necessity | 暫定 | mayoi__aristo 訳出。『分析論前書』の三段論法定義句。話中盤の反復形（「いくつかが置かれれば、別のことが、そこから必然的に従う」）も follows … of necessity で同系に揃えた |
| 岸／橋（アリストの比喩） | shore / a bridge | 暫定 | mayoi__aristo 訳出。岸 = the shore は act2-02 節の既出カノンの再出。橋は「大切なもの」と「選ぶべき道」の両岸をつなぐ中間項の核比喩として保持 |
| 規定的判断力 | determinant judgment | 暫定 | mayoi__kantia 訳出。カント Urteilskraft の標準区分（bestimmende Urteilskraft）。能力名としての判断力 = judgment（ティータイム PR-1 節の既出カノン）の複合形。書題『判断力批判』= "Critique of the Power of Judgment"（citations.ts 正本）とは書き分ける |
| 反省的判断力 | reflective judgment | 暫定 | mayoi__kantia 訳出。規定的判断力と対（reflektierende Urteilskraft の標準訳）。向きが正反対の対比構造をそのまま保持 |
| 普遍／個別（カンティア） | the universal / the particular | 暫定 | mayoi__kantia 訳出。規則・基準としての普遍と、手元の個別の一つ一つとの対。hegru 話の三項（次行）とは原文の語の範囲で書き分ける |
| 普遍／特殊／個（ヘグル） | the universal / the particular / the individual | 暫定 | mayoi__hegru 訳出。概念の三契機の標準訳。特殊 = particular、個 = individual（kantia の個別 = the particular とは原文の語で区別） |
| 未成年 | minority | 暫定 | mayoi__kantia 訳出。『啓蒙とは何か』の Unmündigkeit の標準訳。対応表に既出なし（grep 確認済み）のため新規登録。実文は "remain in minority" |
| 完成図のないジグソーパズル | a jigsaw puzzle with no completed picture | 暫定 | mayoi__kantia 訳出。反省的判断力の核比喩。一片 = a piece、噛み合う = mesh と一式 |
| 判断（Urteil の語源説明） | judgment / "to divide, from the origin" | 暫定 | mayoi__hegru 訳出。「判じて、断つ」「根源的に、分ける」の語源ほぐしを実文 "To judge, and to sever" / "to divide, from the origin" で保持。主語／述語／判断 = subject／predicate／judgment（fushin__hegru 節既出）とは別文脈の語源説明として |
| 肢 | limbs | 暫定 | mayoi__hegru 訳出。もとは一つの全体が分け出した二つの肢。分けられた肢を媒介する = mediate the divided limbs と一式 |
| 契機（足りない契機・ヘグル） | moment | 暫定 | mayoi__hegru 訳出。ヘーゲルの技術的 Moment として moment。一般語の契機 = occasion（ティータイム PR-2 節）とは文脈で分ける既出カノン（ai__hegru 節・gensou 節）の再出適用。「どちらも一面の真理を持ちながら、そのままでは足りない契機」= "each is a moment that is lacking something" |
| 一面の真理／一面性 | a one-sided truth / one-sidedness | 暫定 | mayoi__hegru 訳出。「両方の一面性を否定し、その本質を保ったまま、新しい全体に組み替える」は止揚の語を出さず原文の記述のまま "Negate the one-sidedness of both, and, while preserving their essence, recombine them into a new whole" とし、止揚 = sublation（jikan__hegru 節既出）の術語化はしていない |
| 割符 | a split tally | 暫定 | mayoi__hegru 訳出。核比喩。一枚を二つに割って片方ずつ持つ形状説明をそのまま保持。合わせ目 = the join と一式 |
| 媒介する（動詞） | to mediate | 暫定 | mayoi__hegru 訳出。媒介される = be mediated（aseri__hegru 節・gensou__hegru 節既出カノン）の能動動詞形としての再出 |
| 推論（ヘグルの Schluss） | syllogism | 暫定 | mayoi__hegru 訳出。Schluss の標準訳。aristo の三段論法と同語になるのは原文の設計どおり（意図的な一致として記録）。atarimae__dekaris 節の推論 = inference（デカリスの手順文脈）とは話・文脈で書き分ける |
| 難問／一つの塊 | a hard problem / one lump | 暫定 | mayoi__dekaris 訳出。塊 = one lump はおはこ節（ohako-aristo「一つの塊 = one lump」）既出カノンの再出 |
| 一口大 | bite-sized | 暫定 | mayoi__dekaris 訳出。『方法序説』第二部の規則（困難を小さな片に切り分ける）の核比喩。噛んで飲み込む = bite and swallow、小さな問いの束 = a bundle of small questions と一式 |
| 足踏み | standing in place | 暫定 | mayoi__aristo 訳出（ヴィンチア冒頭）。hub 節既出（henka／mayoi の足踏み = standing in place）の再出 |
| 判断力（能力名） | judgment | 暫定 | mayoi__kantia 訳出。ティータイム PR-1 節の既出カノンと同一訳の再出。書題の長い形 "Critique of the Power of Judgment" とは書き分ける（既出注記のとおり） |
| 切れ切れの認識（想像） | disconnected knowledge／knowledge that rises up in disconnected pieces | 暫定 | mayoi__spino 訳出。『エチカ』II p40s2 の第一種の認識。原文の言い回し（感じたまま、聞いたまま、切れ切れに浮かぶだけ）のまま術語化を避ける |
| 印象 | impressions | 暫定 | mayoi__spino 訳出。「ばらばらの印象」= separate impressions |
| 想像（第一種の認識の高さ） | imagination | 暫定 | mayoi__spino 訳出。既出「想像／思い描く = imagination／picture」（fuan__spino）と同一訳の再出。「迷いは、想像の高さで起きる」= "Indecision happens at the height of imagination" |
| 理（ことわり） | reason | 暫定 | mayoi__spino 訳出。既出「理（ことわり）= reason」（jikan__spino）と同一訳の再出。第二種の認識としての理を指す |
| 筋道（ものとものを結ぶ） | a line of reasoning (that joins one thing to another)／the line of causes | 暫定 | mayoi__spino 訳出。認識側は line of reasoning、原因側は the line of causes と文脈で受ける |
| 段（認識の） | a level | 暫定 | mayoi__spino 訳出。「いちばん下の段」= the lowest level、「一段上がる」= go up one level。階段一般の step と書き分け |
| 分かれ道が一本に結ばれる | (the roads) are joined into one | 暫定 | mayoi__spino 訳出。本話の核比喩。爪先立ちの結びも保持: 「爪先立ちをやめて、足の裏を地につける」= stop standing on tiptoe and set the soles of my feet on the ground |
| 窓の明かり／灯りをつけては消して（spino 冒頭） | the light in the window／turning the light on and off | 暫定 | mayoi__spino 訳出。物理的な明かりであり light で処理（既出「灯り／明かり（物理的な光）= light」と同一）。概念としての『灯』（確定済み the light の運用）には当たらない |
| 証明（迷いを断ち切る） | proof | 暫定 | mayoi__hue 訳出。「動かぬ証し」も proof で受ける |
| 目利き | true judges | 暫定 | mayoi__hue 訳出。『趣味の標準について』の Hume 標準語彙 true judges を採用。「目利きの見分け方」= how to tell a true judge |
| 場数を踏んだ（目利きの条件） | who have gained experience | 暫定 | mayoi__hue 訳出。目利きの条件列挙（細やかに感じ取れる／何度も触れて目を鍛えた／山ほど見比べた／好き嫌いに引きずられない／分別がある）を原文どおりに保持 |
| 分別（地に足のついた） | good sense | 暫定 | mayoi__hue 訳出。既出「良識 = good sense」（gouman__dekaris、bon sens）と同語。実文は "down-to-earth good sense" |
| 合議／一致（目利きの） | consensus／agreement | 暫定 | mayoi__hue 訳出。「事実上の基準」= the standard in practice、「信頼できる落としどころ」= a trustworthy place to settle と一式 |
| 明日も太陽が昇る（証明できない例） | the sun will rise again tomorrow | 暫定 | mayoi__hue 訳出。Hume の帰納の例として原文どおり保持 |
| 隊形 | formation | 暫定 | mayoi__makiya 訳出。本話の核語。「隊形を組む」= form a formation |
| 秩序（あらかじめ定めた） | order (settled in advance) | 暫定 | mayoi__makiya 訳出。本話の核語。「勝つのはあらかじめ定めた秩序のほう」= "What wins is the order settled in advance" |
| 規律 | discipline | 暫定 | mayoi__makiya 訳出。「定めた手順を守り抜くこと」の名詞形。結び「規律ある歩兵」= disciplined infantry、「勢いだけの騎兵」= cavalry that has only momentum と一式 |
| 決め方を決める | decide how to decide | 暫定 | mayoi__makiya 訳出。本話の核句。「選び方そのものを先に組んでおく」は form the way of choosing itself in advance で受ける |
| 優柔不断（ヴィンチアの紹介） | indecision | 暫定 | mayoi__makiya 訳出。「優柔不断を、いちばん損だと斬る男」= the man who cuts indecision down as the greatest loss of all |
| 事を正す／知を尽くす／意を誠にする／心を正す（『大学』の四段） | set affairs right／carry knowledge through to the end／make your intent sincere／set your heart right | 暫定 | mayoi__ou 訳出。格物・致知・誠意・正心に当たる原文の言い回しを、書名化・術語化せず平易に訳す（ou の先例と同方針） |
| 四段の階段を一点に畳む | fold the four-step staircase into a single point | 暫定 | mayoi__ou 訳出。本話の核句。「四つに見えて、芯は一つ」= They look like four, but the core is one |
| 段取りを増やすほど、迷いは深まる | The more you add plans, the deeper the wavering becomes. | 暫定 | mayoi__ou 訳出。本話の核句。段取り = plans／procedures と文脈で受ける |
| 動いていないなら、まだ分かっていない | if you have not moved, you simply have not understood yet | 暫定 | mayoi__ou 訳出。知行の核（既出「知って動かねば、知らぬのと同じ = To know and not act is the same as not knowing.」と同系）。実文は "you simply have not understood yet" |
| 空論 | empty theory | 暫定 | mayoi__ou 訳出。「畳むべき一点は、空論の中ではなく、最初の一手の中で見えてくる」の受け皿 |

### free/ 第21バッチ・見栄（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 見栄（主題語） | Vanity（見出し） | 暫定 | free 訳出（Issue #38）。title は "I want others to think well of me"（THEME_TITLES_EN・names.ts 正本）。台詞内も vanity で統一 |
| 固有のはたらき | the function proper to it | 暫定 | mie__aristo 訳出。『ニコマコス倫理学』I.7 の ergon 論の標準的な言い方。「機能」と機械的にせず、そのものに固有のはたらきとして保持。imi 節の「働き = function」と同系 |
| 音色／拍手（対） | tone / applause | 暫定 | mie__aristo 訳出。本話の核の対（よく奏でること／認められること）。拍手は認められることの象徴として一貫。音色は "sound" でなく tone で統一 |
| 適法性 | legality | 暫定 | mie__kantia 訳出。カントの Legalität の標準訳。道徳性 = morality と対で使う |
| 道徳性 | morality | 暫定 | mie__kantia 訳出。カントの Moralität の標準訳。適法性 = legality と対。行いの外形でなく動機の側 |
| 表装（書物の比喩） | binding | 暫定 | mie__kantia 訳出。革の表装・金箔の書物の比喩の核語。「表紙」側の言及も cover と文脈で分け、比喩の軸は binding で統一 |
| 仮象（ヘグル） | semblance | 暫定 | mie__hegru 訳出。『大論理学』本質論の Schein の標準訳寄り。既存の仮象 = illusion（kitai__kantia、カント Schein）とは話者・文脈が異なるため書き分け。再出ではなく別文脈として載せる |
| 反省（ヘグル） | reflection | 暫定 | mie__hegru 訳出。視線を当のものへ折り返す運動としての Reflexion。既存の反省的判断力 = reflective judgment（mayoi__kantia）とは別語として、ヘグルの折り返しの意味で使用 |
| 本体（ヘグルの水面の比喩） | the real you | 暫定 | mie__hegru 訳出。水たまりの像に対する立つ当人の側で、全箇所セオを指すため "the real you" で受けた。像 = image / reflection と対 |
| 作りものの観念 | a fabricated idea | 暫定 | mie__dekaris 訳出。『省察』第三の idea ficta の標準的な言い方。「観念」はデカルト術語の一般語として idea で処理し、プラトン的イデアの要判断には当たらない（過去バッチの判定と同型） |
| 理想の自分 | the ideal self | 暫定 | mie__dekaris 訳出。本話の核語。実在しない貼り合わせの像である含みは本文の Pegasus の比喩で運ぶ |
| 貼り絵 | a collage | 暫定 | mie__dekaris 訳出。本物の部品を糊で貼り合わせた像の比喩。動詞側は pasted together で統一し、名詞の総称として collage を使用 |
| 栄誉（グロリア） | honor -- gloria | 暫定 | mie__spino 訳出。『エチカ』III の gloria の定義（他者に認められていると想像するときに湧く喜び）として、英語の honor に原語 gloria を添える形。JA のラテン語表記は全角 ｇｌｏｒｉａ だが、en 脚本では通常のラテン文字表記に置いた（cupiditas 等の既出原語併記と同運用） |
| 空しい栄誉（グロリア・イナニス） | empty honor -- gloria inanis | 暫定 | mie__spino 訳出。gloria inanis の標準的な英訳語に寄せ、直後の「空っぽの名誉」を "honor that is hollow" で受ける |
| 舞台の照明／客席が灯す光 | the lighting on a stage / the lighting the seats keep lit | 暫定 | mie__spino 訳出。本話の核比喩。照明そのものは lighting、光の側は light で受ける |
| 内側から点る光 | a light that lights up from inside you | 暫定 | mie__spino 訳出。舞台照明の比喩の内側版であり物理的・比喩的な light の用法として小文字 light で処理した。概念『灯』の確定済み運用（the light）には当たらない（過去バッチの先例どおり） |
| 是認（ヒュー） | approval | 暫定 | mie__hue 訳出。「相手の是認が流れ込んでくる」= the other person's approval flows into you |
| 人の気持ちの伝染 | people's feelings infect us | 暫定 | mie__hue 訳出。既出「共感（ヒュー）= sympathy／伝染の仕掛け = a mechanism by which feelings infect us」（ikari__hue）と同一訳の再出。本話の JA は sympathy の術語名を出さないため、en でも術語名は足さず infect の言い回しだけで処理した |
| 借りものの熱／借りた火 | borrowed heat / a borrowed fire | 暫定 | mie__hue 訳出。本話の核比喩。焚き火 = a bonfire と一式 |
| 自分の焚き火／自分で自分にうなずく | a bonfire of your own / nod to yourself | 暫定 | mie__hue 訳出。借りた火の対概念。「マッチ一本ぶん」= one match's worth |
| 気前のよさ（マキヤ） | generosity | 暫定 | mie__makiya 訳出。『君主論』16章の文脈（liberality の是非）だが、JA は日常語で語るため術語化せず generosity で統一。デカリスの術語「高邁 = generosity」とは原文の語が異なる別項目 |
| ケチ（と呼ばれる） | stingy / called "stingy" | 暫定 | mie__makiya 訳出。本話の反転の核語。「ケチと呼ばれても平気でいられるか」= "Can I be at ease even if I'm called stingy?" |
| 無心（見栄の帰結） | begging (from someone) | 暫定 | mie__makiya 訳出。財布が空になった末の行為として |
| 後から利子をつけて来る請求書 | a bill that arrives later, with interest added | 暫定 | mie__makiya 訳出。見栄の代償の比喩。増税 = raising taxes と一式 |
| 誠意／意を誠にする | sincerity of intent / making your intent sincere | 暫定 | mie__ou 訳出。既出「意を誠にする = make your intent sincere」（mayoi__ou、『大学』四段）と同一訳の再出。本話では工夫の名として sincerity of intent と名詞形でも受ける |
| 自ら欺くなかれ／毋自欺 | do not deceive yourself / wu zi qi | 暫定 | mie__ou 訳出。『大学』『大学問』の句。漢字表記 毋自欺 は読みを wu zi qi として原語形を残した |
| 悪臭を悪むがごとく、好色を好むがごとし | as you hate a bad smell, so you love a lovely color | 暫定 | mie__ou 訳出。『大学』の誠意の喩え。JA 自身が「良い色／悪い臭い」と言い換えるため、en も lovely color / a bad smell の平易な対で受ける |
| 内と外のずれ／割れ目 | the gap / the split (between the inside and the outside) | 暫定 | mie__ou 訳出。本話の見栄の定義（内と外がふたつに割れていること = the inside and the outside being split in two）。「割れ目を塞ぐ」= closing up that split |
| こしらえた像 | an image someone made up | 暫定 | mie__ou 訳出。飾って好かれた自分を指す。fabricated 等の術語化はせず平易な形に留めた |
| 知って、動かねば、知らぬのと同じだ | To know and not act is the same as not knowing. | 暫定 | mie__ou 訳出。既出の知行の核句（gouman__ou 等）と同一訳の再出 |

### free/ 第22バッチ・儲け（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 儲け（主題語） | Profit（見出し） | 暫定 | free 訳出（Issue #38）。title は "I keep acting based on what I stand to gain or lose"（THEME_TITLES_EN・names.ts 正本）。台詞内の「儲け」は profit／stand to gain 等で文脈により受ける |
| 損得 | gain and loss | 暫定 | moke 7話訳出。既出カノンの再出。本バッチの核語として全話で統一 |
| 損得勘定 | a reckoning of gain and loss | 暫定 | ai__makiya 節の既出カノンの再出。会計用語（profit and loss）に寄せない |
| 勘定（損得の計算一般） | reckoning | 暫定 | moke 訳出。勘定ぐせ = the habit of keeping accounts（hub 節）と同系。「勘定に書き込む／入れ忘れる」は write into the reckoning／leave out of the reckoning |
| 算盤／そろばん | abacus | 暫定 | moke__aristo／hegru／dekaris／hue 訳出。「算盤を弾く」= work an abacus（hue は flicking an abacus とも）、「そろばんの音」= the sound of the abacus |
| いやしい | base | 暫定 | moke__aristo 訳出。「自分がいやしく思える」= I start to seem base to myself。卑しさ（spino 話の対概念）とも同系 |
| 徳の真ん中 | the middle of virtue | 暫定 | moke__aristo 訳出。核語。中庸を術語 mean で固定せず、原文の「真ん中」のまま middle で保持。「真ん中が動く」= the middle moves、「ちょうどの真ん中」= the exact middle |
| 行きすぎ／足りなすぎ | goes too far / does not go far enough | 暫定 | moke__aristo 訳出。過剰／不足（excess/deficiency）の術語化をせず、原文の言い回しのまま対で保持 |
| 理想のぶん | the ideal's share | 暫定 | moke__aristo 訳出。核語。「理想のぶんも同じ勘定に書き込め」が本話の結論 |
| 見栄で配る | hand out for show | 暫定 | moke__aristo 訳出。mie 主題語 Vanity とは別文脈の日常語として for show |
| 胸算用 | mental arithmetic | 暫定 | moke__kantia 訳出（ヴィンチア冒頭）。帳簿 = ledger と対 |
| 帳簿 | a ledger | 暫定 | moke__kantia 訳出。核比喩。「見返りの欄」= the column of return、「帳消し」= written off と一式 |
| 打算的 | calculating | 暫定 | moke__kantia 訳出。「こんなの打算的で、いやになる」= It feels so calculating, I hate it |
| 仮言命法 | hypothetical imperative | 暫定 | moke__kantia 訳出。カント標準訳。本話の核語。「条件つきの命令」= a command with a condition attached と一式 |
| 定言命法 | categorical imperative | 暫定 | moke__kantia 訳出。カント標準訳。仮言命法と対。「無条件の形式」= that unconditional form |
| 格率 | maxim | 暫定 | moke__kantia 訳出。fukushuu 節の既出カノン（カント標準訳）の再出 |
| 道徳法則 | the moral law | 暫定 | moke__kantia 訳出。カント標準訳 |
| 賢さの規則 | a rule of prudence | 暫定 | moke__kantia 訳出。仮言命法の位置づけ |
| 見返り | return | 暫定 | moke__kantia 訳出。「礼も、評判も、貸しも」= thanks, reputation, favors owed と一式。貸し = favors owed |
| 帳消しになる | be written off | 暫定 | moke__kantia 訳出。「道徳がまるごと帳消しになる」= morality is written off entirely |
| きれいごと | fine-sounding words | 暫定 | moke__hegru／hue／ou 訳出。おはこ節の既出カノンの再出。本バッチでは損得との対概念 |
| 理性の狡知 | the cunning of reason | 暫定 | moke__hegru 訳出。ヘーゲル標準訳（List der Vernunft）。本話の核語。セオの受け「理性が……ずるいの？」のみ sly? として温度差を残す |
| 私益 | private interest | 暫定 | moke__hegru 訳出。「人の私益もまた、強い力として働く」 |
| 媒介される／媒介する | be mediated / mediate | 暫定 | moke__hegru 訳出。aseri／gensou 節の既出カノンの再出 |
| くべる | stoke | 暫定 | moke__hegru 訳出。燃料の核比喩。燃料 = fuel、歯車 = a gear と一式 |
| 勘定高さ | reckoning-mindedness | 暫定 | moke__hegru 訳出。「きみのその勘定高さは、ただの汚れではない」 |
| 間に合わせの道徳 | a makeshift morality | 暫定 | moke__dekaris 訳出。『方法序説』第三部の暫定道徳（morale provisoire）。術語 provisional morality で固定せず、原文が一貫して「間に合わせ／その場しのぎ」で言い換える構成のため makeshift で統一 |
| 間に合わせの指針 | a guideline for the meantime | 暫定 | moke__dekaris 訳出。間に合わせの道徳と一式。本文中では a makeshift guideline とも受ける |
| 本宅／小屋 | the main house / a hut | 暫定 | moke__dekaris 訳出。核比喩。理想の道徳 = 建て直す本宅、間に合わせ = 住む小屋。「雨風がしのげる」= keeps out the wind and rain |
| 一番ましな道 | the least bad road | 暫定 | moke__dekaris 訳出。「まし」の相対的で控えめな含意を保持する（the best road は絶対的最善に寄り断定が強まるため不採用、レビュー should）。「最善を尽くす」= doing the best you can と一式 |
| 得（スピノ・核） | gain | 暫定 | moke__spino 訳出。徳 = virtue（henka 節）との核の対。目先の得／深い得も gain 側で一貫 |
| 益（スピノ） | benefit | 暫定 | moke__spino 訳出。自分の益 = your own benefit。得 = gain と文脈で使い分け |
| 有用なもの（スピノの善） | a thing useful to you / the most useful thing | 暫定 | moke__spino 訳出。『エチカ』IV の有用性による善の定義。useful で統一 |
| 善／悪（スピノ） | good / bad | 暫定 | moke__spino 訳出。「きみを生かすもの」が善という定義文脈のため good and evil の重い対には寄せない |
| 自分を生かす力／努め（コナトゥス） | the power to keep yourself alive / striving | 暫定 | moke__spino 訳出。術語 conatus は出さず、原文の平易な言い換えに沿う。『エチカ』III p6 テロップ対応箇所 |
| 目先の得／深い得 | a gain right in front of you / a deep gain | 暫定 | moke__spino 訳出。本話の核の対 |
| 理性で繋がった人どうし | people joined by reason | 暫定 | moke__spino 訳出。相互有用性の文脈 |
| 他人の夜の上に立てる | be built on top of another person's night | 暫定 | moke__spino 訳出。原文の比喩をそのまま保持 |
| である／べき（ヒュー） | is / ought | 暫定 | moke__hue 訳出。本話の核の対。段差 = a step（between "is" and "ought"）で保持 |
| 経験家（ヒュー） | empiricist | 暫定 | moke__hue 訳出。ティータイム節の既出カノンの再出 |
| 蛇口（ヒューの比喩） | a faucet | 暫定 | moke__hue 訳出。駄洒落は再現せず比喩構造を保持。別の蛇口 = a different faucet、「べき」の水 = water from the "ought"、一滴 = a single drop と一式 |
| 板を架ける（ヒューの比喩） | laying down one more board | 暫定 | moke__hue 訳出。「である」から「べき」へ渡る比喩 |
| 儲け勘定 | a reckoning of profit | 暫定 | moke__hue 訳出。テーマ語 Profit と対応。損得勘定（a reckoning of gain and loss）とは原文の語（儲け／損得）で使い分け |
| 打算だけの人間 | a person of nothing but calculation | 暫定 | moke__hue 訳出。打算 = calculation |
| 志（オウ） | a resolve | 暫定 | moke__ou 訳出。本話の核語。志を立てる = set a resolve。大げさな aspiration／ambition には寄せない |
| 一点（を立てる／据える） | a single point (to set / plant firmly) | 暫定 | moke__ou 訳出。志と対の核語。地に据える・植えるは plant in the ground |
| 下僕／主人（損得の） | servant / master | 暫定 | moke__ou 訳出。本話の核の対。損得が下僕になる = gain and loss become your servant |
| 舵 | the rudder | 暫定 | moke__ou 訳出。船・風・帆（a ship / the wind / sails）の比喩系で統一 |
| 目盛り | markings | 暫定 | moke__ou／moke__aristo 訳出。gouman 節 目方行の既出カノン（目盛り・刻み = marks／graduations）の再出。秤 = scale（既出 hegru）と原文の語で書き分けるため the scale は使わない（レビュー should） |
| 胸のつかえが取れた | the lump in my chest has cleared | 暫定 | moke__ou 訳出。結尾。原文が定型「すっきりした」と別表現のため、定型文は使わず体の感覚の表現で対応 |
| 天秤 | a balance | 暫定 | moke__ou 訳出。fushin 節の既出カノンの再出。「頭の中の天秤」 |
| すっきりした（せおの定型） | Somehow, I feel clear now. | 確定 | moke__aristo／moke__hue 訳出。§4 の確定定型を使用（hue は単独形で完全一致、aristo は ja の文構造に沿い文中埋め込み形＝小文字開始）。kantia 話のヴィンチアの「すっきり、というより」は定型ではなく通常訳 |

### free/ 第23バッチ・矛盾（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 矛盾（主題語） | Contradiction（見出し） | 暫定 | free 訳出（Issue #38）。title は "I can't choose between the two"（THEME_TITLES_EN・names.ts 正本）。台詞内は contradiction（ohako 節の既出カノンと一致）。本テーマは hegru 話が無く7話 |
| 同じ点（において） | at the same point / the same point | 暫定 | mujun__aristo 訳出。話を通し point で一貫（標準英訳の respect に寄せず、原文の「点」の語に合わせる） |
| 矛盾の原理の引用（『形而上学』Γ） | "It is impossible for the same thing, at the same point, at the same time, to belong and not belong to something." | 暫定 | mujun__aristo 訳出。同上、point で受ける |
| 自分を偽る | be false to myself | 暫定 | mujun__aristo 訳出。pretend to be someone else は別人への仮装を含意しすぎるため不採用 |
| 二律背反（アンチノミー） | antinomy | 暫定 | mujun__kantia 訳出。核語 |
| 足場（問いの） | footing | 暫定 | mujun__kantia 訳出。土俵 = ring と書き分け、話を通し一貫 |
| 土俵 | ring | 暫定 | mujun__kantia 訳出。「同じ土俵」= the same ring。結尾の「土俵を畳む／リングの床板を剥がす」と一貫させる |
| 同意（デカルト術語） | assent | 暫定 | mujun__dekaris 訳出。一般動詞の consent（ikari 節既出）とは術語として書き分け |
| 意志のフライング | a false start by the will | 暫定 | mujun__dekaris 訳出。デカリスの造語。フライング = a false start（izon 節）の系。jumping the gun は口語に寄るため不採用 |
| はっきり見える | see clearly | 暫定 | mujun__dekaris 訳出。話を通し一貫 |
| 二つの必然 | two necessities | 暫定 | mujun__spino 訳出。必然 = necessity（既出カノン） |
| 引き（押す力） | pull / force | 暫定 | mujun__spino 訳出。文脈で使い分け |
| 理（ことわり） | reason | 暫定 | mujun__spino 訳出。「ひとすじの理に変わる」は a single line of reason とし、問いの引用句で意味を開く |
| 静かな願い／荒ぶる願い | a calm desire / a violent desire | 暫定 | mujun__hue 訳出。Hume の calm / violent passions の対に倣いつつ、原文が一貫して「願い」のため desire で統一。静かな本気／荒ぶる本気 = a calm earnestness / a violent earnestness |
| 板挟み | being caught in between | 暫定 | mujun__makiya／mujun__ou 訳出 |
| 矛盾は病じゃない、道具箱だ | a contradiction is not a sickness; it is a toolbox | 暫定 | mujun__makiya 訳出。核句（実文の二節形で登録） |
| 害の少ない方 | the side of lesser harm | 暫定 | mujun__makiya 訳出。『君主論』21章テロップ対応箇所 |
| 組み手（の相手） | sparring (partner) | 暫定 | mujun__ou 訳出。型 = forms、半歩 = half a step と一式 |
| 稽古の場 | a place of training | 暫定 | mujun__ou 訳出。「矛盾こそが稽古の場」 |
| 揉まれる | be worked over | 暫定 | mujun__ou 訳出。話を通し統一 |

### free/ 第24バッチ・怠け（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 怠け（主題語） | Laziness（見出し） | 暫定 | free 訳出（Issue #38）。title は "I keep putting things off"（THEME_TITLES_EN・names.ts 正本）。怠け = laziness は第5バッチ fuan__hegru の既出カノンの再出 |
| 欲求 | desire | 暫定 | namake__aristo 訳出。本話の核語（アリストテレスの orexis）。指さす知に対置され、足を押す内側の傾き |
| 指さす知 | the knowledge that points | 暫定 | namake__aristo 訳出。欲求との対で反復 |
| やる気 | "motivation" | 暫定 | namake__aristo 訳出。ヴィンチア結び、引用符付き |
| 自由に自らを作る存在 | one that freely makes itself | 暫定 | namake__kantia 訳出。人間の定義（本能で出来上がった獣との対） |
| 鑿／一打ち | chisel / one strike | 暫定 | namake__kantia 訳出。本話の核比喩一式（彫像を彫る） |
| 荒削り | rough-hewn | 暫定 | namake__kantia 訳出。彫りかけの像の状態、反復核語 |
| 度を超える | "passing beyond the measure" | 暫定 | namake__hegru 訳出。本話の核語（量が一点で別の質へひっくり返る）。量／質 = quantity / quality、転化 = transformation も同話 |
| 慣性 | inertia | 暫定 | namake__dekaris 訳出。本話の核語。デカルトの法則として |
| 延長（を持つ物） | extension (a single thing that has extension) | 暫定 | namake__dekaris 訳出。体の物としての規定 |
| 外力 | an external force | 暫定 | namake__dekaris 訳出。最初のひと押しの同定 |
| 最初のひと押し | the first push | 暫定 | namake__dekaris 訳出。本話の結論語、反復統一 |
| 気合い | spirit | 暫定 | namake__dekaris 訳出。「気合いさえあれば」「気合いを込める」を spirit で受ける |
| 気合い（ヒュー） | fighting spirit | 暫定 | namake__hue 訳出。「気合いの量」= the amount of your fighting spirit。dekaris の spirit と同一語の話者別表記として併記（第1巡レビュー nit） |
| 力の満ち欠け | the waxing and waning of power | 暫定 | namake__spino 訳出。核比喩。月が満ちる／欠ける = wax / wane と一式 |
| 生き生きしている（考えの）／生気 | vivid / alive and vivid | 暫定 | namake__hue 訳出。核語。ヒュームの vivacity を術語化せず平易形に。本話の「観念」はヒューム自身の ideas の話として idea を使用（ai__ou の a mere notion はオウ文脈の先例で、本話には適用しない） |
| 音量（遠い目標の） | the volume (of the far one) | 暫定 | namake__hue 訳出。核比喩。近い楽しさ = loud volume と対 |
| 平時／戦（マキヤ） | peacetime / war | 暫定 | namake__makiya 訳出。核比喩。弓の稽古 = peacetime practice と一式 |
| 弓を引く／弦 | draw a bow / the string | 暫定 | namake__makiya 訳出。「一回だけ引いておく」= draw just once |
| 現実家 | realist | 暫定 | namake__makiya 訳出。ヴィンチアの紹介。第3バッチの既出カノンの再出・同形 |
| 知は行の始め、行は知の成なり | "Knowledge is the beginning of action, action is the completion of knowledge" | 暫定 | namake__ou 訳出。『伝習録』引用部 |
| 頭の中の文字 | letters inside your head | 暫定 | namake__ou 訳出。核比喩。本物の知 = true knowledge と対 |
| 一番小さく動け | Move in the smallest way | 暫定 | namake__ou 訳出。第1バッチの既出カノンの再出・同形 |
| 知って動かねば、知らぬのと同じだ | To know and not act is not to know. | 暫定 | namake__ou 訳出。§3 の blurb 確定形に一致 |

### free/ 第25バッチ・妬み（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 妬み（主題語） | Envy（見出し） | 暫定 | free 訳出（Issue #38）。title は "I envy other people"（THEME_TITLES_EN・names.ts 正本） |
| 妬み（フトノス） | envy (phthonos) | 暫定 | netami__aristo 訳出。アリストテレス『弁論術』のギリシア語術語を原語併記で保持 |
| 義憤（ネメシス） | righteous indignation (nemesis) | 暫定 | netami__aristo 訳出。前者は毒、後者は正しい怒りという対比を保つ |
| 競争心（ゼロス） | emulation (zelos) | 暫定 | netami__aristo 訳出。競争心はティータイム comiket-desire 節で emulation として既出。本話ではギリシア語 zelos を併記 |
| ちりちり（胸の） | the prickling in my chest | 暫定 | hub 節の既出カノンの再出（netami では aristo・kantia・dekaris・hue・makiya で使用。hegru は原文が「重くなる」、spino・ou は原文に「ちりちり」自体が無い）。動詞形は my chest prickles、単独の名詞形は a prickling |
| 価格（プライス） | price (Preis) | 暫定 | netami__kantia 訳出。カントの Preis の含みを括弧で保持。尊厳（dignity）と対 |
| 尊厳 | dignity | 暫定 | netami__kantia 訳出。puberty-desire 節の dignity (Würde) と同語。本文では括弧原語なしの形 |
| 自律 | autonomy | 暫定 | netami__kantia 訳出。ikari__kantia の既出形と一致 |
| 目的の王国 | the kingdom of ends | 暫定 | netami__kantia 訳出。gouman__kantia の既出形と一致 |
| 傾向（けいこう） | inclination | 暫定 | netami__kantia 訳出。カントの Neigung の標準訳 |
| 人を手段として扱う／目的それ自体として扱う | treat a person merely as a means / treat them as an end in itself | 暫定 | netami__kantia 訳出。gouman__kantia の既出定式と同形 |
| 主人／奴隷 | master / slave | 暫定 | netami__hegru 訳出。ティータイム PR-2 節の確定運用（日常比喩への転用では plain な形）と一致。本話は自己意識論の文脈だが、椅子の比喩として plain 形を採用 |
| 承認 | recognition | 暫定 | netami__hegru 訳出。ティータイム PR-1 節の既出（Anerkennung の標準訳）と一致 |
| 自己意識 | self-consciousness | 暫定 | netami__hegru 訳出。『精神現象学』B. 自己意識の標準語 |
| 高邁 | generosity | 暫定 | netami__dekaris 訳出。ティータイム PR-3 節の既出確定運用（『情念論』の générosité の標準訳）と一致 |
| 自由に処せる／自由にできる物の外 | (things) you can freely dispose of / lie outside the things you can freely dispose of | 暫定 | netami__dekaris 訳出。sage-time の既出 "the only thing you can truly dispose of freely" と同系 |
| 天秤／皿（天秤の） | scales / pan | 暫定 | netami__dekaris 訳出。他人の持ち物は皿に載らない、という核比喩 |
| SNS | social media | 暫定 | netami__dekaris 訳出。一般語として展開 |
| 従兄弟 | cousin | 暫定 | netami__kantia 訳出。性別を決めない中立名詞。代名詞は they/their で受けた |
| あの子（性別不明の第三者） | that child（代名詞は they/their） | 暫定 | netami 訳出。aristo・kantia・hegru・dekaris は that child、spino・hue・ou は that person、makiya は they のみ（相手の属性により使い分け、いずれも中立形）。一般者・性別不明の第三者は中立形で受ける |
| 受け身の感情／能動（spino） | a passive affect / the active | 暫定 | netami__spino 訳出。『エチカ』の受動感情の標準語。ティータイム PR-2 の「受動／能動 = passive / active」と同系 |
| 心の傾き（spino） | an inclination (of the heart) | 暫定 | netami__spino 訳出。「傾きがほどける」= the inclination comes undone で統一 |
| 原因の鎖（spino） | the chain of causes | 暫定 | netami__spino 訳出 |
| 比較の原理（hue） | the principle of comparison | 暫定 | netami__hue 訳出。『人間本性論』の比較論の一般形。術語として断定しすぎない |
| 共感（hue） | sympathy | 暫定 | netami__hue 訳出。ヒュームの sympathy の標準語。「共感の影」= the shadow of sympathy |
| 重ねる（自分を相手に・hue） | to overlay yourself on them | 暫定 | netami__hue 訳出。「重なり」= overlap（名詞）で統一 |
| 目の錯覚（hue） | an optical illusion | 暫定 | netami__hue 訳出。「近さの錯覚」= an illusion of closeness |
| 私欲（ou） | selfish desire | 暫定 | netami__ou 訳出。既訳 ai__ou / gensou__ou の用例と一致 |
| 私欲が差す霧（ou） | a fog cast by selfish desire | 暫定 | netami__ou 訳出。本話の核比喩。「霧を払う」= clear the fog、「曇り」= clouding（koufuku__ou 用例と同系） |
| 地続き（ou） | continuous (with) | 暫定 | netami__ou 訳出。おはこ節の既存カノン「地続き = continuous (with)」を踏襲 |
| 天の理（ou） | the principle of Heaven | 暫定 | netami__ou 訳出。陽明学 tianli の一般形 |
| 妬まれる側／羨む側（makiya） | the side that gets envied / the envying side | 暫定 | netami__makiya 訳出。本話の対句構造を保つ形 |
| 薪（妬みの比喩・makiya） | firewood | 暫定 | netami__makiya 訳出。「毒にも薪にもなる」= becomes poison or firewood |

### free/ 第26バッチ・老い（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 老い（主題語） | Aging（見出し） | 暫定 | free 訳出（Issue #38）。title は "I don't want to grow old"（THEME_TITLES_EN・names.ts 正本）。en hub oi-menu 独白 "how they see aging" と一致。台詞内は aging / grow old で受ける |
| 完全現実態（エンテレケイア） | complete actuality (entelechy) | 暫定 | oi__aristo 訳出。アリストテレス標準語。可能態／現実態 = potentiality / actuality は既出 |
| 年輪 | growth ring | 暫定 | oi__aristo 訳出 |
| 内感 | inner sense | 暫定 | oi__kantia 訳出。カント標準語 |
| 超越論的統覚 | transcendental apperception | 暫定 | oi__kantia 訳出。カント標準語 |
| 『私は考える』 | the "I think" | 暫定 | oi__kantia 訳出 |
| 有／無／生成（なる） | being / nothing / becoming | 暫定 | oi__hegru 訳出。『大論理学』有論の標準対語 |
| 円熟 | ripeness | 暫定 | oi__hegru 訳出 |
| スマホの『一年前の今日』 | "On This Day" | 暫定 | oi__hegru 訳出。写真アプリの同名機能の表示名として |
| 在らしめられる | be made to exist / being made to exist | 暫定 | oi__dekaris 訳出。「持続的創造」等の術語を持ち込まず原文の言い方のまま保持 |
| 勢い | momentum | 暫定 | oi__dekaris / oi__makiya 訳出。両話の核語として統一（dekaris は老いの幻としての勢い、makiya は若さの武器） |
| 老眼鏡 | reading glasses | 暫定 | oi__spino 訳出 |
| 心細さ | helpless feeling | 暫定 | oi__spino 訳出。anxiety に寄せない |
| 数え（年数の） | counting | 暫定 | oi__spino 訳出。「数えの側」= the side of counting。持続 = duration（第14バッチ既出）と対 |
| フォルトゥナ | Fortune | 暫定 | oi__makiya 訳出。『君主論』25章の擬人化として大文字（第11バッチ ikari__makiya の先例の再出）。原文の「気まぐれな女」を受ける代名詞は she/her ゼロ規則により使わず、名前反復で処理 |
| 運（フォルトゥナと対比される一般語） | luck | 暫定 | oi__makiya 訳出。Fortune と書き分け |
| 好機 | opportunity | 暫定 | oi__makiya 訳出。オッカジオーネ（occasione、原語保持は既出）の言い換え側 |
| 時の窓 | a window in time | 暫定 | oi__makiya 訳出。本話の核比喩 |
| 読み（老いの武器） | reading | 暫定 | oi__makiya 訳出。「読む」= read で統一し、結論語 reading と対 |
| 弾倉／弾／残りの玉数 | magazine / rounds / remaining rounds | 暫定 | oi__makiya 訳出 |
| 持ち替え | switching what you hold | 暫定 | oi__makiya 訳出。「言い換え（rewording）じゃない、持ち替えだ」の対 |
| 逆境の顔／災難の皮 | the face of adversity / the skin of a disaster | 暫定 | oi__makiya 訳出。窓の比喩一式 |
| 一本の私／ずっと同じ私 | a single me / the ever-same me | 暫定 | oi__hue 訳出。本話の核。前提の提示部と結論部で同形反復 |
| 記憶の糸 | a thread of memory | 暫定 | oi__hue 訳出。糸 = thread（既出）の複合形 |
| 本体（hue） | a single unchanging main body | 暫定 | oi__hue 訳出。写し身との対の the original（既出）、fuan__spino の the thing itself とは文脈で分ける |
| 本体（ou） | your true substance | 暫定 | oi__ou 訳出。心の本体 = the original substance of the heart（jikan__ou 既出）に近いが、本話は単独使用のため substance で受ける |
| 殻 | a shell | 暫定 | oi__ou 訳出。henka__hegru の殻 = a shell（既出）と同語。本話の核比喩 |
| 見栄（ou） | vanity | 暫定 | oi__ou 訳出。主題語見出しの Vanity（第21バッチ）と同語の台詞内使用 |
| 鏡の枠／映す働き | the frame of a mirror / the working of reflecting | 暫定 | oi__ou 訳出。本話の核比喩一式 |

### free/ 第27バッチ・論破（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 論破（主題語） | Argument（見出し） | 暫定 | free 訳出（Issue #38）。title は "I want to win the argument"（THEME_TITLES_EN・names.ts 正本）。en hub ronpa-menu と一致。台詞内は win the argument 系で受ける |
| 言い負かす／論破する | win the argument / talk (someone) down / beat (someone) in an argument | 暫定 | ronpa 全話の核動詞。win the argument を全話の軸に、talk down（kantia/hegru/dekaris）と beat in an argument（spino/hue/makiya/ou。hue は受動形 beaten in an argument も併用）を使い分け |
| ぐうの音も出ない | cannot make a sound / cannot say a single word back / can't say a word back | 暫定 | ronpa 各話。cannot make a sound（aristo/kantia/hegru）、cannot say a single word back（kantia/dekaris）、can't say a word back（spino/hue/makiya）の3形 |
| 対話（アリスト） | dialogue | 暫定 | ronpa__aristo 訳出。争論（eristic）との対概念 |
| 争論（アリスト） | eristic | 暫定 | ronpa__aristo 訳出。『トピカ』の標準術語。対話 = dialogue と対 |
| 真理は全体だ | the truth is the whole | 暫定 | ronpa__hegru 訳出。"Das Wahre ist das Ganze" を直後に併置する原文構造を保持（全角ラテン語は通常のラテン文字に置換） |
| 断片（正しさの） | a "fragment" | 暫定 | ronpa__hegru 訳出。後段の「かけら」= a shard と原文の語で書き分け |
| かけら | a shard | 暫定 | ronpa__hegru 訳出 |
| 呑み込む（相手の言い分を） | swallow (the other person's side) whole | 暫定 | ronpa__hegru 訳出。本話の核比喩。止揚の術語は JA が出していないため術語化せず記述のまま（mayoi__hegru 先例） |
| ぎゃふんと言わせる | make them cry uncle | 暫定 | ronpa__hegru 訳出。セオの口語表現 |
| 敢えて賢かれ | Dare to be wise | 暫定 | ronpa__kantia 訳出。Sapere aude の標準英訳 |
| 理性の公共的使用 | the public use of reason | 暫定 | ronpa__kantia 訳出。カント標準訳 |
| 啓蒙（カンティア） | enlightenment | 暫定 | ronpa__kantia 訳出 |
| 平角 | a straight angle | 暫定 | ronpa__dekaris 訳出。内角の和 = the sum of the interior angles と一式 |
| 明晰に、判明に | clearly and distinctly | 暫定 | ronpa__dekaris 訳出。デカルト標準訳の副詞形 |
| 硝子（スピノの比喩） | the glass | 暫定 | ronpa__spino 訳出。曇る硝子 = 理解の曇りの核比喩 |
| 静かな満ち足り | a quiet fullness | 暫定 | ronpa__spino 訳出。勝利の昂り（the elation of victory）と対 |
| 事の筋 | the thread of the matter | 暫定 | ronpa__spino 訳出。「ほどけて見える筋」と対で thread に統一 |
| 信念（ヒュー） | belief | 暫定 | ronpa__hue 訳出。習慣で形成されるものとして |
| 理性は道具 | Reason is a tool | 暫定 | ronpa__hue 訳出。ヒュームの理性奴隷論を断定しすぎない平易形 |
| 意固地になる | grow stubborn | 暫定 | ronpa__hue 訳出。論破された側の反応 |
| 何も変えない花火 | fireworks that change nothing | 暫定 | ronpa__hue 訳出。論破批判の比喩 |
| 勝ち負けの土俵 | the ring of winning and losing | 暫定 | ronpa__hue / ronpa__makiya 訳出。両話共通。「降りる」= step down from the ring と対 |
| 花を持たせる | let them have the credit | 暫定 | ronpa__makiya 訳出。セオの受けは save face で書き分け |
| 本命（マキヤ） | the real prize | 暫定 | ronpa__makiya 訳出。「裏で本命だけかっさらう」の対象 |
| 帳尻 | the final balance | 暫定 | ronpa__makiya 訳出。釣り銭（change）／帳簿（ledger）の会計比喩系と整合 |
| 利子つき（恨み） | with interest | 暫定 | ronpa__makiya 訳出。恨みの増殖の比喩 |
| 鼻を明かす | show (someone) up | 暫定 | ronpa__makiya 訳出 |
| 掲示板 | a message board | 暫定 | ronpa__ou 訳出。ネットの言い合いの場 |
| 言葉に詰まる | be at a loss for words | 暫定 | ronpa__ou 訳出 |
| 口が回る／回らない | who is glib / who is not | 暫定 | ronpa__ou 訳出。「口の巧拙 ≠ 是非」の核。直訳形（whose tongue turns）は第1巡レビュー nit で可読性のため平易形に変更 |
| 後味（の悪さ） | a bad aftertaste | 暫定 | ronpa__ou 訳出。良知の入口として反復使用 |
| 私的な札 | a private label | 暫定 | ronpa__ou 訳出。良知を勝敗の代わりに掲げる札。札の比喩用法（label、mayoi__aristo 先例）に倣う |

### free/ 第28バッチ・死（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 死（主題語） | Death（見出し） | 暫定 | free/ 第28バッチ・死 訳出（Issue #38）。title は "I'm afraid of disappearing"（THEME_TITLES_EN・names.ts 正本）。台詞内の「消える」は disappearing / vanish / disappear（動詞形）と文脈で受け（hue・makiya・ou では disappearance / being gone も）、主題名詞は Death |
| 中身（魂の比喩） | "insides" | 暫定 | shi__aristo 訳出。箱に入った中身としての魂の素朴な像。contents とせず引用符付きの口語形で保持 |
| 形（アリスト） | form | 暫定 | shi__aristo 訳出。蝋と印章の比喩の核語。素材 = material と対 |
| 素材（アリスト） | material | 暫定 | shi__aristo 訳出。形 = form と対 |
| 形であることをやめる | stop being in the form that is you | 暫定 | shi__aristo 訳出。死の定義句。「どこかへ行く」の否定と対で保持 |
| 現象（カンティア） | phenomena | 暫定 | shi__kantia 訳出。単独言及は a phenomenon。おはこ節の phenomenon（単数形）と同系 |
| 認識の限界線 | the boundary line of cognition | 暫定 | shi__kantia 訳出。本話の核比喩。「あの世の地図」= a map of the next world と対 |
| 要請／公準（カンティア） | postulate | 暫定 | shi__kantia 訳出。動詞形も postulate。証明 = proof との対比を全話で保持 |
| 実践理性 | practical reason | 暫定 | shi__kantia 訳出。カント標準訳 |
| 魂の存続 | the continuation of the soul | 暫定 | shi__kantia 訳出。消滅 = annihilation と対 |
| 否定（ヘグル） | negation | 暫定 | shi__hegru 訳出。おはこ節の negation と同一訳の再出。本話では「否定の極み」= the extreme of negation |
| 留まる（ヘグル） | tarry (with) | 暫定 | shi__hegru 訳出。『精神現象学』序文の標準訳語（tarrying with the negative）に寄せた |
| 労働（ヘグル） | labor | 暫定 | shi__hegru 訳出。否定のもとに留まること自体を指す核語 |
| 関節人形 | a jointed doll | 暫定 | shi__dekaris 訳出。繋ぎ目 = seams、部品 = parts と一式 |
| 思惟（デカリス） | thought | 暫定 | shi__dekaris 訳出。身体（部品でできた機械 = a machine made of parts）と分割可能性で対置される核語 |
| 動力 | motive power | 暫定 | shi__dekaris 訳出。機械の比喩内 |
| 印象（ヒュー） | impression | 暫定 | shi__hue 訳出。ヒューム『人間本性論』I.i.1 の impressions の標準語。「生々しい印象」= vivid impressions |
| 観念（ヒュー） | idea / ideas | 暫定 | shi__hue 訳出。ヒューム経験論の術語としての一般語（印象の写し）。プラトン的イデアの要判断（§1・§7）には当たらない（第9バッチ hue「観念 = ideas」・第12バッチ dekaris「観念 = the idea」の判定と同型） |
| 生の手触り | a "living touch" | 暫定 | shi__hue 訳出。印象の質感を指すヒューの言い回し。セオの触覚語彙に寄せ、視覚語彙に寄せない |
| 薄れた写し／色あせたコピー | a faded copy / faded copies | 暫定 | shi__hue 訳出。観念＝印象のコピーという本話の核。実文は複数形 faded copies で出現。「写し身 = a copy」（§7 act1-01 節・暫定）と同系 |
| もと（写すもと） | the original / no original | 暫定 | shi__hue 訳出。「本体 = the original」（§7 act1-01 節・暫定）と同語で、印象の源泉として使用。実文は否定文脈の no original で出現 |
| 空っぽの箱 | an empty box | 暫定 | shi__hue 訳出。知らないものを怖がる比喩の結び |
| 答えの無い宿題 | homework with no answer | 暫定 | shi__hue 訳出。makiya 話の結び「怖さが宿題に変わった」= the fear has turned into homework も同語で統一 |
| 法事 | a memorial service | 暫定 | shi__makiya 訳出。特定の宗派・儀礼名を足さない中立な一般形 |
| 手本 | a model | 暫定 | shi__makiya 訳出。本話の核語。「手本にする」= take (someone) as a model / use (someone) as a model |
| 範例 | an example | 暫定 | shi__makiya 訳出。「効く範例」= an example that works、「範例は人から人へ飛び移る」= An example leaps from person to person。手本 = a model と原文の語で書き分け |
| グロリア | Gloria | 暫定 | shi__makiya 訳出。原文がカタカナで術語として提示する語をそのまま保持し、直後に原文どおり言い換え（後の人間が「あれは手本になる」と覚えていること）を置く。マキアヴェッリの gloria（名声）の含みを断定しすぎない |
| 手（打った手／残る手） | moves | 暫定 | shi__makiya 訳出。「打った手を読む」= read the moves they made、「手が勝手に歩く」= the moves will walk on their own、「一手も足せん」= can't add a single move。行為の核語として統一 |
| 終わりの線／始まりの線 | a line of ending / a line of beginning | 暫定 | shi__makiya 訳出。死の位置づけの対句。「死から立ち上がる」= rise up from death と対 |
| 仁 | benevolence | 暫定 | shi__ou 訳出。「仁の働き」= the working of benevolence。陽明学・儒学の標準訳の一つとして採用（判断メモ参照） |
| 天地万物 | heaven and earth and all things | 暫定 | shi__ou 訳出。「天地万物とひとつの体」の実文は "With heaven and earth and all things, you are originally one body." と語順を前に出す形 |
| ひとつの体 | one body | 暫定 | shi__ou 訳出。本話の核。「自分を一個と数える」= counting yourself as one / a single one と対 |
| 地続き | continuous (with) | 暫定 | shi__ou 訳出。既存カノン（おはこ節・free 第25バッチ netami__ou）の再出。「痛みが地続きで伝わる」= The pain comes through, continuous with you |
| 井戸に落ちかける子ども | a child about to fall into a well | 暫定 | shi__ou 訳出。『孟子』の孺子入井の故事だが、原文は出典を名指さないため書名・術語を補わない |
| 私（という一点）の手応え | the certain feel of "I" | 暫定 | shi__ou 訳出。終盤に残される問いの核。「まぎれもなく『この私』」= unmistakably "this I" と対 |
| すっきりした（単独形） | I feel clear now. | 暫定 | shi__aristo 訳出。JA が「なんだか」を欠く単独形の場合の変形（確定定型 "Somehow, I feel clear now." から Somehow を落とす）。netami__dekaris に先例。本話では直前文に Somehow がある文脈で使用 |

### free/ 第29バッチ・支配（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 支配（主題語） | Domination（見出し） | 暫定 | free/ 第29バッチ・支配 訳出（Issue #38）。title は "I want things my way"（THEME_TITLES_EN・names.ts 正本）。台詞内の「支配」は domination／動詞 dominate、「支配欲」は a desire to dominate / the desire to dominate。非支配 = non-domination（jiyuu__makiya 既出）と対になる語として統一 |
| 慕われる力 | the power to be longed for | 暫定 | shihai__aristo 訳出。本話の核語。押す力 = the power to push と対。慕われる的 = a target that is longed for と一式 |
| 目的（アリスト） | the end | 暫定 | shihai__aristo 訳出。「目的が、手の代わりに人を動かす」= The end moves people in place of the hand |
| 軌道（を描く） | (draw) an orbit | 暫定 | shihai__aristo 訳出。憧れた者が自分から軌道を描いて寄ってくる像を保持 |
| 法の普遍的原理 | the universal principle of law | 暫定 | shihai__kantia 訳出。普遍的な法則 = a single universal law と同系 |
| 両立（自由の） | stand together | 暫定 | shihai__kantia 訳出。両立できる形 = that compatible form。自由が他者の自由を呑み込めば支配、の前提概念 |
| 歯車 | gears | 暫定 | 再出カノン（ikari__dekaris の一式）。shihai__kantia 訳出。本話では噛み合う = mesh、歯 = teeth、軸 = axle と一式で使用 |
| 軸（歯車の） | axle | 暫定 | shihai__kantia 訳出。「自分の軸で回っているか」= turning on their own axle が境目の核句 |
| 呑み込む | swallow up | 暫定 | shihai__kantia 訳出。「君の自由が他者の自由を呑み込めば、それはもう自由でなく支配だ」= If your freedom swallows another's freedom, it is no longer freedom. It is domination |
| 重り | a weight | 暫定 | shihai__kantia 訳出。呑み込んだ歯車の帰結。「支配する者は、支配した分だけ、重くなる」= One who dominates grows heavier by exactly as much as they dominate |
| 砂（ヘグル） | sand / a single grain (of sand) | 暫定 | shihai__hegru 訳出。握るほどこぼれる砂の比喩の核語。掌に残るひと粒 = a single grain |
| 承認（ヘグル） | recognition | 暫定 | 再出カノン（netami__hegru 等）。shihai__hegru 訳出。本話では「片側だけの承認」= one-sided recognition、「認められて、はじめて僕は僕になる」= Only when I am recognized do I become myself |
| 手放して満ちる | It fills not by grasping, but by letting go | 暫定 | shihai__hegru 訳出。「掴んで満ちるんじゃない、手放して満ちる」の対句を保持 |
| 痩せない自由 | a freedom that does not waste away | 暫定 | shihai__hegru 訳出。相手を自由なまま隣に置く境地を指す |
| 空白（デカリス） | void | 暫定 | shihai__dekaris 訳出。「世界に空白は無い」= There is no void in the world。隙間 = gap と使い分け |
| 延長 | extension | 暫定 | shihai__dekaris 訳出。デカルト用語の標準訳（namake 節「延長（を持つ物）」と同系）。「延長のあるところには、必ず物がある」= Wherever there is extension, there is always matter |
| 一点 | a single point | 暫定 | shihai__dekaris 訳出。摘んで動かせる対象としての一点。余白 = margin と一式 |
| 玉突き | like billiards | 暫定 | shihai__dekaris 訳出。原文の像を保持し、押し返しの連鎖は pushes back in a chain と補って訳出 |
| 満ちた世界 | the full world | 暫定 | shihai__dekaris 訳出。「世界は満ちている」= The world is full と同系。詰まった部屋 = a packed room と一式 |
| 本性 | nature | 暫定 | 既出カノンの再出。shihai__spino 訳出。「本人の本性から生まれる」= born from a person's own nature、「花の本性が決める」= the flower's nature decides |
| 観念（スピノ） | idea / ideas | 暫定 | shihai__spino 訳出。スピノザの一般術語としての観念であり、プラトン的イデアの要判断には当たらない（第9バッチ hue・第12バッチ dekaris・第28バッチ hue の判定と同型）。「観念は本人の本性から生まれる」= Ideas are born from a person's own nature |
| 内側からしか開かない扉 | a door that opens only from the inside | 暫定 | shihai__spino 訳出。本話の核比喩。閂 = the bolt（"lift the bolt"）と一式で保持。引き手（こっち側に無い）= has no handle on this side |
| 空っぽの抜け殻 | the empty husk (that obeys) | 暫定 | shihai__spino 訳出。怖さで従うだけの相手を指す結びの像 |
| 庭師 | a gardener | 暫定 | shihai__spino 訳出。花の咲き方を命令しない庭師の比喩。土をほぐす = loosen the soil、差し出す土 = the soil you offer と一式 |
| 誘い（命令に対して） | an invitation | 暫定 | shihai__spino 訳出。命令 = an order と対で保持 |
| 好きな人（スピノ話） | they / them（名詞反復併用） | 暫定 | shihai__spino 訳出。性別不明のため they/them で受け、she/her は残さない（代名詞処理の記録として記載） |
| 意見（ヒュー） | opinion | 暫定 | shihai__hue 訳出。『統治の原理について』の核（支配は意見の上に立つ）として全話で opinion に統一。「相手が自分で意見した」= they themselves formed the opinion |
| 下から持ち上げる手／手のひら | hands below / palms offered up from below | 暫定 | shihai__hue 訳出。本話の核比喩。「下の手がいっせいに引っ込む」= the hands below all withdraw、「手のひらの上に浮く」= floats on palms offered up from below |
| 重し（支配の見かけ） | a weight (pressing down from above) | 暫定 | shihai__hue 訳出。浮いている実態と対で保持 |
| 預かりもの／許可の上に乗る | something on loan / riding on permission | 暫定 | shihai__hue 訳出。「貸しといてあげる」= "lending it to you" と一式 |
| 手綱 | reins | 暫定 | 既出カノン（aseri__makiya）の再出。shihai__makiya 訳出。本話の核（暴れ馬と手綱）。「手綱を付ける」= put reins on、「手綱を放す」= let go of the reins、「緩める・任せるまで含めて手綱」= Knowing where to loosen them and leave things to people is part of the reins too |
| 暴れ馬 | a wild horse | 暫定 | shihai__makiya 訳出。支配欲の比喩の核。厩 = the stable、鞍 = a saddle、蹄を鳴らす = stamps its hooves と一式 |
| 支配欲 | a desire to dominate / the desire to dominate | 暫定 | shihai__makiya 訳出。「制御できている支配欲」= a desire to dominate, under control |
| 燃料（支配欲の位置づけ） | fuel | 暫定 | shihai__makiya 訳出。火薬 = gunpowder、引き金 = the trigger と一式。「善でも悪でもない、ただの燃料」= neither good nor evil, just fuel |
| 版図 | territory | 暫定 | shihai__makiya 訳出。「国でいやあ、版図が伸びる」= In a country, the territory stretches |
| 格物 | the rectification of things | 暫定 | shihai__ou 訳出。原文自体が語を名指し、朱子の読み（物に至り理を窮める）とオウの読み（格す＝正す）を対比させる構造のため、語として訳出。一般的な英訳 "the investigation of things" は朱子側の解釈に寄り、オウの再解釈（格＝正す）を語形に残せないため、オウの読みを体現する rectification を採用。朱子の読みは引用句側（"Go to things, and fathom their principle to the end"）で対比を保持 |
| 格す | to rectify | 暫定 | shihai__ou 訳出。オウの造語的動詞。「外は格せない」= the outside cannot be rectified、「格せるのは…手だけ」= What can be rectified is only that hand of yours。格物 = the rectification of things と語根を揃える |
| 正す | to set right / correct | 暫定 | shihai__ou 訳出。「其の不正を正して、正に帰す」= Correct what is not right, and return it to rightness |
| 朱子 | Zhu Xi | 暫定 | 既出カノン（fushin__ou）の再出。shihai__ou 訳出 |
| 『大学』（台詞内） | the Great Learning | 暫定 | 既出カノン（kodoku__ou）の再出。shihai__ou 訳出。台詞内言及のためテロップ化しない（原文どおり） |
| 理／窮める | principle / fathom … to the end | 暫定 | 既出カノン（atarimae__ou）の再出。shihai__ou 訳出。「物に至り、その理を窮めよ」= "Go to things, and fathom their principle to the end" |
| 意の歪み | the distortion in (your) intent | 暫定 | shihai__ou 訳出。本話の核。「伸ばした手が歪んでいる」= That outstretched hand is already distorted、「歪んだ手」= a distorted hand と一式 |
| 型（自分の型に押し込む） | (one's own) mold | 暫定 | shihai__ou 訳出。型 = mold（izon__kantia 既出）と同系。「ボクの型に押し込もうとしていないか」= "Am I, right now, trying to press this person into my mold?" |
| 観念で終わらせるな | Do not end with a mere notion. | 暫定 | 既出カノン（ai__ou 同句先例）の再出。shihai__ou 訳出。核句 a mere notion は ai__ou と同形（本話では文中のため "So do not end with a mere notion." と小文字で継続） |

### free/ 第30バッチ・執着（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 執着（主題語） | Attachment（見出し） | 暫定 | free/ 第30バッチ・執着 訳出（Issue #38）。title は "I can't let go"（THEME_TITLES_EN・names.ts 正本） |
| 付帯性 | accident | 暫定 | shuuchaku__aristo 訳出。本質 = essence（既出）と対。アリストテレス標準語 |
| 縁飾り | trim | 暫定 | shuuchaku__aristo 訳出。芯 = the core（既出カノン）と対。縁＝edge の位置感を保つ形として trim を採用。「縁飾りを芯と取り違えた握力」= the grip of someone who has mistaken trim for the core |
| 利害 | interest | 暫定 | shuuchaku__kantia 訳出。対象の存在に自分の損得が結びつくこと |
| 利害を離れた満足 | disinterested satisfaction | 暫定 | shuuchaku__kantia 訳出。カント『判断力批判』の標準術語 |
| 在ってほしい | wanting it to be there | 暫定 | shuuchaku__kantia 訳出。「美しい」と対になる欲。引用部は "that it should be there" の形 |
| 終わりの線 | the line of ending | 暫定 | shuuchaku__hegru 訳出。本話の核語。輪郭 = outline（既出）と書き分け |
| 或るもの | something | 暫定 | shuuchaku__hegru 訳出。『大論理学』有論の術語 Etwas の標準訳。台詞内では引用符付き "something" |
| 地と図 | ground and figure | 暫定 | shuuchaku__hegru 訳出。終わりの線が分ける二項 |
| 品（デカリス） | item | 暫定 | shuuchaku__dekaris 訳出。物一般の議論語 thing と書き分け。塊 = lump（既出カノン）と一式 |
| 活動の力 | power to act | 暫定 | shuuchaku__spino 訳出。活動力 = power to act（fuan__spino 既出カノン）と同形に統一 |
| こわばり | stiffness | 暫定 | shuuchaku__spino 訳出。安心と対比される握りの硬さ |
| 受け取れる手 | a hand that can receive | 暫定 | shuuchaku__spino 訳出。「開いた手は、失う手じゃなく、受け取れる手」= An open hand is not a hand that loses; it is a hand that can receive |
| 近さ／似てる／因果（連合の三原理） | closeness / being alike / cause and effect | 暫定 | shuuchaku__hue 訳出。ヒュームの観念連合の三原理。JA が平易な語で語るため術語 contiguity / resemblance には寄せず平易形に揃えた（因果のみ標準形） |
| 芋づるに引っぱられる | pulled along as if by a vine | 暫定 | shuuchaku__hue 訳出。近さの比喩 |
| 窪み／へこんだ道 | a hollow / a sunken path | 暫定 | shuuchaku__hue 訳出。心の癖の比喩一式。坂 = a slope |
| 固執 | clinging | 暫定 | shuuchaku__makiya 訳出。城・石壁の比喩の核語 |
| 最良の砦 | the best fortress | 暫定 | shuuchaku__makiya 訳出。『君主論』20章。「分厚い石じゃない。中にいる者に、憎まれていないことだ」= It is not thick stone. It is not being hated by the one inside |
| 内側の者の機嫌を取る | win the favor of the one inside | 暫定 | shuuchaku__makiya 訳出。固執の向きを変える先 |
| 値札 | price tag | 暫定 | shuuchaku__ou 訳出。私的な札 = a private label（ronpa__ou 先例）は勝敗の札で、本話はセオ自身が「値段のふだ」と受ける価格札のため price tag と書き分け。札一般は tag で統一 |
| 四句教 第一句「無善無悪是心之体」 | No good, no evil: that is the substance of the heart | 暫定 | shuuchaku__ou 訳出。原句の転写は入れず英訳文で受け、直後の JA の言い換え（心の本体には、善悪の名はない）をそのまま続ける |
| 私欲の値札 | the price tag of selfish desire | 暫定 | shuuchaku__ou 訳出。外す対象。私欲 = selfish desire・良知 = innate knowledge（いずれも既出カノン）と一式 |

### free/ 第31バッチ・喪失（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 喪失（主題語） | Loss（見出し） | 暫定 | free/ 第31バッチ・喪失 訳出（Issue #38）。title は "I can't recover from a loss"（THEME_TITLES_EN・names.ts 正本）。台詞内は loss で統一 |
| 名ばかりの手 | a hand in name only | 暫定 | soushitsu__aristo 訳出。本話の核語。『動物部分論』I の同名性（homonymy）の含みは術語化せず、原文の言い換え（同じ名で呼ばれても働きをしない）のまま保持し、反復も同形 |
| 働き（きみの働き） | (your own) working | 暫定 | soushitsu__aristo 訳出。物と結ばれて動いていた側を指す核語。function と術語化せず working とし、「手の働き」= the work of a hand と同系で統一 |
| 物そのもの | "the thing itself" | 暫定 | soushitsu__aristo 訳出。働きとの対で引用符付き提示。fuan__spino の「本体 = the thing itself」とは原文の語が異なる別用法 |
| 幼なじみ | childhood friend | 暫定 | soushitsu__aristo 訳出。性別不明のため they / their と名詞反復（that friend）で受け、動詞の一致も確認済み |
| 崇高 | the sublime | 暫定 | soushitsu__kantia 訳出。本話の核語。カント美学の標準訳。名詞・述語とも the sublime で統一 |
| 美／快／不快 | beauty / pleasure / displeasure | 暫定 | soushitsu__kantia 訳出。崇高との対比の三項として標準語で統一。「すごく美しい」= "very beautiful" と書き分け |
| 絶壁 | cliff | 暫定 | soushitsu__kantia 訳出。本話の核比喩 |
| 毅然 | resoluteness / resolute | 暫定 | soushitsu__kantia 訳出。「屈さぬ君の毅然」= your unyielding resoluteness |
| 屈しない | do not yield / unyielding | 暫定 | soushitsu__kantia 訳出。本話の反復核語。「打ちのめされ、それでも屈しない」構造を全箇所 yield 系で統一 |
| 芯（胸の真ん中に通る） | something like a core | 暫定 | soushitsu__kantia 訳出。既出「芯 = the core」（act4-06 節）の比喩的変形として like を付けた形 |
| 在るだけのもの | "something that merely is" | 暫定 | soushitsu__hegru 訳出。本話の核表現。在る = "is"（ai__kantia 既出）の系で、引用符付き提示し反復も同形 |
| 対象（ヘグル） | an "object" | 暫定 | soushitsu__hegru 訳出。「対象として立ち上がる」= stand up … as an "object"。カンティアの対象 = object（atarimae__kantia 既出）とは文脈が異なるが同語 |
| 陽が沈む／沈んだ星 | the sun sets / the star that set | 暫定 | soushitsu__hegru 訳出。本話の核比喩一式。星 = star（s）で統一 |
| あったかい光が灯った | one warm light has lit up | 暫定 | soushitsu__hegru 訳出。感覚描写としての比喩的な光であり、物理的・比喩的 light の用法として処理した。概念『灯』（the light）の確定運用には当たらない。直前の「光が消えて」も The light goes out と物理的な光として同系処理（mie__spino の先例と同型） |
| 蜜蝋／蝋 | beeswax / wax | 暫定 | soushitsu__dekaris 訳出。本話の核素材。初出は a piece of beeswax、以降は wax で統一（『省察』第二の標準的な呼称） |
| 姿（感覚で触れていた姿） | the "figure" | 暫定 | soushitsu__dekaris 訳出。本話の核語。声・温もり・姿かたちを束ねる語として figure とし、shape（形）とは原文の語で書き分け。引用符付きで提示 |
| 本体（デカリス） | the thing itself | 暫定 | soushitsu__dekaris 訳出。「本体は……溶けてない」= "The thing itself… has not melted." 姿が消えても残るその人そのもの。fuan__spino の「本体 = the thing itself」の別用法先例と同系。aristo の「物そのもの」= 引用符付き "the thing itself" とは引用符の有無で書き分け |
| 特徴や関係 | features and relations | 暫定 | soushitsu__dekaris 訳出。本話の結論語。反復も同形 |
| 頭（同じ蝋だと分かるのは） | the mind | 暫定 | soushitsu__dekaris 訳出。感覚との対で判断する主体として mind とし、全箇所統一。デカリス既出話の mind の用法と同系 |
| 付き合っていた人 | the person I was seeing | 暫定 | soushitsu__dekaris 訳出。性別不明のため they / them / their と名詞反復（that person）で受け、動詞の一致も確認済み |
| 思慕 | longing | 暫定 | soushitsu__spino 訳出。『エチカ』III の desiderium の含みだが、脚本本文は定義文（「失った相手を、なお『いま、ここにいるもの』として、愛し続ける思い」）で展開されるため、ラテン語併記はせず一般語 longing で受けた |
| 空いた席 | the empty seat | 暫定 | soushitsu__spino 訳出。本話の核比喩。act1 節「空席 = an empty seat」（暫定）と同形で統一 |
| 刻印（愛の） | the imprint | 暫定 | soushitsu__spino 訳出。「穴は欠けたしるしじゃない。愛の刻印さ」の核表現 |
| 汎神家（スピノ） | the man of God or Nature | 暫定 | soushitsu__spino 訳出。再出。汎神家 = the man of God or Nature（aseri 節・kodoku 節の既出カノン）と同形で統一。おはこ節「汎神を扱う者 = one who deals in God or Nature」は別語（汎神を扱う者）の訳で、本語には適用しない（第31バッチ第1巡レビュー should） |
| 残像 | an afterimage | 暫定 | soushitsu__hue 訳出。本話の核比喩。瞼の裏に残る光の形として |
| 生きた手応え／色あせた写し | the living impact you feel directly / the faded copy you recall afterward | 暫定 | soushitsu__hue 訳出。ヒュームの impressions / ideas の含みだが、原文自体が術語を出さず言い換えているため、訳も術語化せず原文の言い換えに沿った |
| 経験家（ヒュー） | empiricist | 暫定 | soushitsu__hue 訳出。再出。ティータイム PR-1 節「経験家（ヒュー自称）= empiricist」（暫定）と同一訳で統一（本話はヴィンチアの他称） |
| 運命（フォルトゥナ） | Fortune | 暫定 | soushitsu__makiya 訳出。再出（第11・第26バッチ先例）。『君主論』25章の擬人化として大文字。擬人化の受けは名前反復で処理し she/her は使っていない |
| 腕（ヴィルトゥ） | skill (virtù) | 暫定 | soushitsu__makiya 訳出。本話の核語。「建てた物／建てる腕」の対で skill を本訳とし、初出で virtù を併記。以後の台詞は skill で統一。virtù 単独使用の先例（fukushuu__makiya 等）と同系 |
| 大工の腕 | the carpenter's skill | 暫定 | soushitsu__makiya 訳出。「家を建てる腕」の具体化された比喩形。skill と同語で統一 |
| 勘定（マキヤの比喩） | the accounting / the accounts balance | 暫定 | soushitsu__makiya 訳出。「勘定が間違っている」= an error in the accounting、「勘定が合っている」= the accounts balance。hub 節「勘定ぐせ = the habit of keeping accounts」と同系 |
| 枯禅 | withered Zen | 暫定 | soushitsu__ou 訳出。『伝習録』の戒めの語。「枯れ木 = a withered tree」と withered で統一 |
| 静と動 | stillness and movement | 暫定 | soushitsu__ou 訳出。本話の核対語。「静と動は一つ」= Stillness and movement are one |
| 退く／退き | retreat / a retreat | 暫定 | soushitsu__ou 訳出。本話の核語。「良い退き」= a good retreat |
| 事（目の前の一つの事） | an affair | 暫定 | soushitsu__ou 訳出。「一つの事へ戻る」= return to one affair。ティータイム PR-2 節「事上磨錬 = polishing yourself on actual affairs」の affairs と同系 |
| 心を養う | to nourish the heart | 暫定 | soushitsu__ou 訳出。静坐の目的として |
| 部活 | the club | 暫定 | soushitsu__ou 訳出。セオの文脈（大怪我で続けられなくなった活動）。学校の club activity の含みを保ちつつ短形にした |

### free/ 第32バッチ・正しさ（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 正しさ（主題語） | Rightness（見出し） | 暫定 | free/ 第32バッチ・正しさ 訳出（Issue #38）。title は "I don't know what is right"（THEME_TITLES_EN・names.ts 正本）。台詞内は rightness で統一（おはこ節の既出カノンの再出） |
| 思慮 | practical wisdom | 暫定 | tadashisa__aristo 訳出。再出（ティータイム confession 節の既出カノン）。『ニコマコス倫理学』VI の phronesis の標準訳。本話の核語 |
| 一般の原則／個別の状況 | a general principle / the particular situation | 暫定 | tadashisa__aristo 訳出。本話の二分法の核 |
| 海図／水先案内人 | a nautical chart / the pilot | 暫定 | tadashisa__aristo 訳出。核比喩一式（舵を切る = turn the rudder） |
| 賢慮ある人 | a person of practical wisdom | 暫定 | tadashisa__aristo 訳出。思慮の基準の担い手 |
| 性格の良さ | goodness of character | 暫定 | tadashisa__aristo 訳出 |
| ア・プリオリ／ア・ポステリオリ | a priori / a posteriori | 暫定 | tadashisa__kantia 訳出。カント標準語 |
| 普遍に妥当する | valid universally | 暫定 | tadashisa__kantia 訳出 |
| 道徳の法則 | the moral law | 暫定 | tadashisa__kantia 訳出。moke__kantia の既出形と同形の再出 |
| 格率 | maxim | 暫定 | tadashisa__kantia 訳出。再出（fukushuu 節等の既出カノン、カント標準訳） |
| 現実的（ヘグル） | actual | 暫定 | tadashisa__hegru 訳出。Wirklichkeit の標準訳。「ただ在る = merely existing」と対 |
| 理性的 | rational | 暫定 | tadashisa__hegru 訳出。核句「理性的なものは現実的であり、現実的なものは理性的である」= "What is rational is actual, and what is actual is rational" |
| 体制の犬／抜け殻 | a dog of the establishment / a hollow shell | 暫定 | tadashisa__hegru 訳出 |
| 本質 | essence | 暫定 | tadashisa__hegru / dekaris 訳出。再出（imi 節の既出カノン） |
| 完全性／最も完全な存在者 | perfection / the most perfect being | 暫定 | tadashisa__dekaris 訳出。存在論的論証の文脈 |
| 本性 | nature | 暫定 | tadashisa__dekaris 訳出。再出（aseri 節の既出カノン） |
| 必然 | necessity | 暫定 | tadashisa__dekaris 訳出。再出（jiyuu 節の既出カノン）。本話の核語 |
| 惰性 | inertia | 暫定 | tadashisa__dekaris 訳出。結論部の列挙（気分・多数・惰性）。namake 節の 慣性 = inertia と同訳 |
| 理（ことわり） | reason | 暫定 | tadashisa__spino 訳出。再出（jikan__spino／mayoi__spino の既出カノン）。本話の核語 |
| 共通概念 | common notions | 暫定 | tadashisa__spino 訳出。本話の核語。『エチカ』II の標準訳語 |
| 地盤 | bedrock | 暫定 | tadashisa__spino 訳出。核比喩。「床（floor）をめくると下に一枚の地盤」という層構造のため、礎の節の base / ground の文脈別運用でなく floor と混線しない bedrock を採り話内統一 |
| 床 | floor | 暫定 | tadashisa__spino 訳出。地盤（bedrock）と書き分け |
| 広がり | extension | 暫定 | tadashisa__spino 訳出。『エチカ』の延長（extensio）の標準訳 |
| 理性 | reason | 暫定 | tadashisa__spino 訳出。結論語（「それを、私は理性と呼んでいる」= that, I call reason） |
| 是認／否認 | approval / disapproval | 暫定 | tadashisa__hue 訳出。是認は mie__hue の既出カノンの再出、否認は対として新規。胸に湧く快・不快の対 |
| 秤 | the scale | 暫定 | tadashisa__hue 訳出。再出（fukushuu 節の既出カノン）。定規 = a ruler と対の核比喩 |
| 観念の関係／事実 | relations of ideas / matters of fact | 暫定 | tadashisa__hue 訳出。ヒュームのフォークの標準対語 |
| 身内びいき | favoritism toward your own people | 暫定 | tadashisa__hue 訳出。一般的立場の条件として |
| 貴族／平民 | the nobles / the plebeians | 暫定 | tadashisa__makiya 訳出。『ディスコルシ』I.4 のローマの二勢力 |
| 軋み | grating | 暫定 | tadashisa__makiya 訳出。核比喩。噛み合う対立が法・制度を削り出す比喩を話内統一 |
| 角を突き合わせる | lock horns | 暫定 | tadashisa__makiya 訳出。貴族と平民の対立の描写 |
| 放縦 | license | 暫定 | tadashisa__makiya 訳出。出口のない不和の帰結（自由 = freedom と対比） |
| 理（陽明学の理） | principle | 暫定 | tadashisa__ou 訳出。万物に宿り心に現れる理（li）。spino 話の理（ことわり）= reason とは原文の語の系譜が異なるため書き分け |
| 私欲 | selfish desire | 暫定 | tadashisa__ou 訳出。再出（ai 節等の既出カノン）。「私欲の曇り」と対で再出 |
| 曇り | clouding | 暫定 | tadashisa__ou 訳出。再出（netami 節の霧／曇り系） |
| 外注する | outsource | 暫定 | tadashisa__ou 訳出。「正しさを、書物や世間に外注するな」 |
| 針（心の針） | needle | 暫定 | tadashisa__ou 訳出。結びの比喩（「はじめて自分の針を見た」） |

### free/ 第33バッチ・退屈（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 退屈（主題語） | Boredom（見出し） | 暫定 | free/ 第33バッチ・退屈 訳出（Issue #38）。title は "Everything is boring"（THEME_TITLES_EN・names.ts 正本）。hub taikutsu-menu 独白 "how they see boredom" と一致 |
| 腑分けする | dissect | 暫定 | taikutsu__aristo 訳出。kodoku 節の dissect の再出（fushin 節の take apart と同系）。冒頭の「分けて見せる」モチーフに合わせ解剖の含みを保持 |
| 目的なき合目的性 | purposiveness without a purpose | 暫定 | taikutsu__kantia 訳出。カント『判断力批判』の標準術語（Zweckmäßigkeit ohne Zweck）。本話の核語 |
| 悟性（ヘグル） | the understanding | 暫定 | taikutsu__hegru 訳出。ヘーゲル Verstand の標準訳。対の理性 = reason（既出カノン）と対比を保持 |
| 驚き（デカリス） | wonder | 暫定 | taikutsu__dekaris 訳出。『情念論』で六つの大本の情念の先頭に立つ情念（l'admiration）の標準訳。セオの受け「わあ」= "wow" と温度差を分けた |
| 独楽 | a spinning top | 暫定 | taikutsu__spino 訳出。本話の核比喩。一般語として処理 |
| 味わう力 | the power to taste | 暫定 | taikutsu__hue 訳出。既出カノン「趣味の繊細さ = delicacy of taste」と同系で、舌の繊細さの成長を担う語 |
| 鈍い舌／繊細な舌 | a dull tongue / a delicate tongue | 暫定 | taikutsu__hue 訳出。『趣味の標準について』の鍵と革ひもの逸話の対概念として対で固定 |
| 利き酒の名人 | master wine tasters | 暫定 | taikutsu__hue 訳出。同逸話の標準的言及に合わせた |
| 活力（マキヤ） | vigor | 暫定 | taikutsu__makiya 訳出。本話の核語。virtù（術語・原語保持の既出カノン）とは別語彙の一般語。風船の張り・しぼみの身体的比喩で通し "deflated vigor" / "vigor withers" で一貫 |
| 今この世 | this world here and now | 暫定 | taikutsu__makiya 訳出。反復語（変形 "this present world here and now"）。「ここではない、いつかどこか」への対置が核のため here and now を保持 |
| ふいご | bellows | 暫定 | taikutsu__makiya 訳出。結びの比喩（活力に息を入れる）。一般語 |
| 心の参与 | the participation of your heart | 暫定 | taikutsu__ou 訳出。花の色の立ち現れの条件として直訳保持 |

### free/ 第34バッチ・嘘（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 嘘（主題語） | Lies（見出し） | 暫定 | free/ 第34バッチ・嘘 訳出（Issue #38）。title は "I don't know my true self"（THEME_TITLES_EN・names.ts 正本）。hub uso-menu 独白 "how they separate the real from the false" の文脈 |
| 模倣 | imitation | 暫定 | uso__aristo 訳出。『詩学』mimesis の標準訳。スピノザ文脈の emulation（既出）とは原文の語が違うため分けた |
| 靄（もや） | a haze | 暫定 | uso__hegru 訳出。形になる前の未分化な状態の比喩として中立な語 |
| 外なる自分 | your outer self | 暫定 | uso__hegru 訳出。胸の奥の自分との対比を保持 |
| 皮／嘘の皮 | a skin / a skin of lies | 暫定 | 皮は uso__dekaris、嘘の皮は uso__hegru 訳出。着脱の比喩の核語 |
| 取っ手 | a handle | 暫定 | uso__dekaris 訳出。「掴んで脱がせる取っ手が無い」の比喩をそのまま保持 |
| アバター | avatar | 暫定 | uso__dekaris 訳出。原文がカタカナで直接使うため直訳。ohako の「絵の自分 = a pictured version」とは原文の語が違う |
| 自画像の下描き | sketches for a self-portrait | 暫定 | uso__aristo 訳出。ヴィンチアの締めの比喩 |
| 嘘くさい | smell(s) like a lie | 暫定 | uso__dekaris 訳出。嗅覚形で話内統一 |
| 束（知覚の束） | a bundle | 暫定 | uso__hue 訳出。ヒュームの bundle theory の標準語。本話の核語 |
| 本体（dekaris・脱げない本体） | the true self | 暫定 | uso__dekaris 訳出。「本当の自分」そのものを指す用法。act1 節の写し身との対の the original、mie__hegru の the real you 等とは文脈で分ける既存の運用に倣う |
| 仮面 | mask | 暫定 | uso__spino / hue / makiya 訳出。本バッチの核語。3話共通の中心比喩として統一（ou は顔／像で通し仮面は使わない） |
| 観念（スピノ術語） | idea | 暫定 | uso__spino 訳出。『エチカ』II の術語用法（"idea of the body" は英語圏標準訳）。ai__ou の a mere notion は「観念で終わらせるな」の日常文脈の判定であり、術語用法とは分ける |
| 事物（オウ） | things | 暫定 | uso__ou 訳出。atarimae__ou の "Principle dwells in things outside us" の things と同語で統一 |
| 取り繕う／取り繕った姿 | patch over / a patched-over figure | 暫定 | uso__ou 訳出。「繕う」の縫い直しの含意を保持 |
| 心（オウ・選んでいる心） | the heart | 暫定 | uso__ou 訳出。本話の核。スピノ話の精神（mind）と混線させない |
| 作り笑い | forced smiles | 暫定 | uso__hue 訳出。ヴィンチア冒頭の勘定の対象 |
| 持って見える | appear to have | 暫定 | uso__makiya 訳出。『君主論』18章の含意（持つことより持って見えること）に寄せた |
| 主（知覚を持つ主） | owner | 暫定 | uso__hue 訳出。master は主奴の含意が強く、lord は大仰なため |
| 二枚目 | a second face | 暫定 | uso__makiya 訳出。「二枚舌／第二の顔」の含意と解し、看板／仮面の比喩系に寄せた |

### free/ 第35バッチ・わかってても（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| わかってても（主題語） | Even Though I Know（見出し） | 暫定 | free/ 第35バッチ・わかってても 訳出（Issue #38）。title は "I know what I should do, but I can't bring myself to do it"（THEME_TITLES_EN・names.ts 正本）。hub wakattete-menu 独白 "how they bridge knowing and acting" の knowing 側に対応。台詞内の反復形は "knowing, but being unable to move" / "I know, but I can't move" と構文で変形 |
| 腑分けする | dissect | 暫定 | wakattete__aristo / wakattete__hue 訳出。再出（kodoku 節・taikutsu 節の既出カノン dissect と同形。fushin 節の take apart と同系） |
| 知識が眠っている | knowledge is asleep | 暫定 | wakattete__aristo 訳出。アリストテレス『ニコマコス倫理学』VII の知の保有／使用の区別の文脈。眠り／目覚めの比喩系で統一（起こす = wake） |
| 性向（アリスト） | disposition | 暫定 | wakattete__aristo 訳出。再出（ティータイム farewell 節「性向 = disposition」の既出カノンと同形）。繰り返しで身につく構えとして |
| 繰り返し | repetition | 暫定 | wakattete__aristo 訳出。本話の結論語。起こす回数の反復として |
| 格率 | maxim | 暫定 | wakattete__kantia 訳出。再出（fukushuu 節・moke 節・tadashisa 節の既出カノン、カント標準訳と同形） |
| 主観的な原則 | subjective principle | 暫定 | wakattete__kantia 訳出。格率の定義文（カント標準訳） |
| 根本悪 | radical evil | 暫定 | wakattete__kantia 訳出。『たんなる理性の限界内の宗教』の標準訳語。生まれつきの邪悪さと断定しない原文の留保を保持 |
| 性向（カンティア） | propensity | 暫定 | wakattete__kantia 訳出。格率の順序の転倒が巣くう性向として。再出（ティータイム PR-3 節「性向（自由の）= a propensity of freedom」の propensity と同系）。アリスト話の disposition とは原文の文脈で分ける |
| 美しい魂 | the beautiful soul | 暫定 | wakattete__hegru 訳出。『精神現象学』（C. 精神／良心・美しい魂）の標準訳語。テロップ部表記と一致 |
| 良心 | conscience | 暫定 | wakattete__hegru 訳出。『精神現象学』C. 精神の部表記の標準訳。テロップ訳出と同形 |
| 自惚れ | self-conceit | 暫定 | wakattete__hegru 訳出。立ち止まった純粋さの帰結として |
| 情念 | passion / passions | 暫定 | wakattete__dekaris / wakattete__hue 訳出。再出（ai 節「情念 = passion」の既出カノン）。デカリスは『情念論』の標準訳で身体から来て受け取るものという受動性を保持。ヒューは「理性は情念の奴隷」= "Reason may be a slave of the passions"（『人間本性論』II.iii.3 の標準形。原文「奴隷でいい」の許容含意を may で保持） |
| 精気 | spirits | 暫定 | wakattete__dekaris 訳出。再出（ティータイム sage-time 節・ikari 節「動物精気 = animal spirits」の既出カノンの系。本話は単独の「精気」のため spirits とし、急流の比喩と連動） |
| 御す | manage (by changing direction) | 暫定 | wakattete__dekaris 訳出。力比べでなく向きを変える制御として。舵／手綱の比喩系と統一 |
| お前（デカリス→セオ） | 直接的で荒い you の用法 | 暫定 | wakattete__dekaris 訳出。再出（§3 デカリス専有ルールの既出カノン）。命令形・短い詰問のレジスタで表現し、方言は使わない |
| 頭だけの知 | knowledge of the head alone | 暫定 | wakattete__spino 訳出。本話の核語（直観の知との対） |
| 直観の知／直観 | intuitive knowledge / intuition | 暫定 | wakattete__spino 訳出。『エチカ』II p40s2 の第三種認識に対応する標準的な言い回しとして術語化を抑えた。直観 = intuition は koukai 節の既出カノンの再出（カント文脈とは文脈で分ける） |
| 腑に落ちる | settle into (one) / be taken in whole | 暫定 | wakattete__spino 訳出。地形が「そっくり腑に落ちる」= settles into you, whole、「丸ごと腑に落ちた知」= knowledge taken in whole と核比喩を通した |
| 欲する力 | the power of desire | 暫定 | wakattete__spino 訳出。「動こうとする力」と同格で受ける |
| 文（もん） | sentences | 暫定 | wakattete__spino 訳出。読み仮名の術語化はせず、暗記の対象としての一般語で処理 |
| 経験家（ヒュー紹介） | empiricist | 暫定 | wakattete__hue 訳出。再出（ティータイム finite-life 節「経験家（ヒュー自称）= empiricist」の既出カノン。本話はヴィンチアの紹介） |
| 地図／道しるべ | a map / a signpost | 暫定 | wakattete__hue 訳出。本話の核比喩一式。知識 = knowledge と対で固定 |
| 肩の力が抜ける | the tightness in my shoulders slips away | 暫定 | wakattete__hue 訳出。再出（douchou 節 dekaris の既出形と同形） |
| 丸腰／武装した予言者／丸腰の予言者 | unarmed / armed prophets / unarmed prophets | 暫定 | wakattete__makiya 訳出。『君主論』6章の核の対 |
| 理念（サヴォナローラの） | ideals | 暫定 | wakattete__makiya 訳出。一般語としての複数形 ideals。aseri__kantia の「理念 = an idea」（カント術語 Idee）とは文脈・用法が異なるため分け、プラトン的イデアの要判断には当たらない |
| 火あぶり | burned at the stake | 暫定 | wakattete__makiya 訳出。サヴォナローラの結末 |
| 寝言 | sleep-talk | 暫定 | wakattete__makiya 訳出。「ただの寝言」の比喩を保持 |
| 自前の武器 | arms of one's own | 暫定 | wakattete__makiya 訳出。ティータイム ai-job 節「自前の武器 = your own arms」の既出カノンと同系の再出。話内は arms / weapon を数え方で分ける（武器一般・比喩の核は arms、明日できる一手がなる「最初の武器」は first weapon） |
| 段取り | arrangements | 暫定 | wakattete__makiya 訳出。本話の核語。「最初の一手の段取り」= arrangements for the first single move |
| 一手 | a (single) move | 暫定 | wakattete__makiya 訳出。「最初の一手」= the first single move、「一手を握れ」= take hold of one move |

### free/ 第36バッチ・分けること（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 分けること（主題語） | Pigeonholing（見出し） | 暫定 | free/ 第36バッチ・分けること 訳出（Issue #38）。title は "I keep pigeonholing people"（THEME_TITLES_EN・names.ts 正本）。hub wakeru-menu 独白 "the true nature of pigeonholing" と一致。台詞内も pigeonhole / pigeonholing で統一 |
| 人を決めつけてしまう | pigeonhole (people) | 暫定 | wakeru 7話共通の核動詞。title 正本 "I keep pigeonholing people" の動詞形 |
| 値札 | price tag | 暫定 | wakeru__kantia / wakeru__makiya 訳出。再出（shuuchaku__ou 節の確定カノン「値札 = price tag」と同形）。kantia ではヴィンチアの比喩の札だが、セオ自身が価格札として受ける文脈のため price tag。比喩の札 = a label、デカリス話の物理的な札 = a tag と原文の語で書き分け |
| 規定的判断力 | determinant judgment | 暫定 | wakeru__kantia 訳出。再出（mayoi__kantia 節の既出カノンと同形、カント bestimmende Urteilskraft の標準訳）。本話の核語。対の反省的判断力は本話では名指しされず、向きの言い換え（個が先にあって普遍を探す向き）のみ |
| 普遍／個 | the universal / the individual | 暫定 | wakeru__kantia 訳出。mayoi 節カノン「普遍／個別（カンティア）= the universal / the particular」の系。本話の原文は「個」のため the individual とし、包摂の対語として保持 |
| 包摂（する） | subsume | 暫定 | wakeru__kantia 訳出。再出（mayoi__kantia の既出カノン「包摂 = subsume」と同形） |
| 出来合いの規則 | a ready-made rule | 暫定 | wakeru__kantia 訳出。先に握っている規則の既製品性として |
| 見本（一枚） | a (single sheet of a) specimen | 暫定 | wakeru__kantia 訳出。規則の下に並べた見本の比喩。棚へ放り込む対象・分類を埋める材料と一貫 |
| 宛名（小包の） | an address label | 暫定 | wakeru__kantia 訳出。小包の仕分け比喩。act1-02 節の比喩の札 = a label と同系だが、本話は物理的な宛名ラベルのため address label |
| 値下げする（人を） | mark (a person) down | 暫定 | wakeru__kantia 訳出。見本に値下げする＝価格比喩の継続として |
| 同一性 | identity | 暫定 | wakeru__hegru 訳出。区別と切り離せない対語（ヘーゲル『大論理学』本質論の文脈） |
| 区別 | distinction | 暫定 | wakeru__hegru 訳出。本話の核語。線を引く行為と対で保持 |
| 下じき | an underlay | 暫定 | wakeru__hegru 訳出。ヴィンチアの補助線の比喩。線を乗せている何かとして |
| 補助線 | an auxiliary line | 暫定 | wakeru__hegru 訳出。ヴィンチアの幾何の比喩 |
| 地続き | continuous with each other | 暫定 | wakeru__hegru 訳出。再出（おはこ spino 節「地続き = continuous (with)」の既出カノンと同系。本話は線の両側の相互関係として continuous with each other。独立レビューで ground の含みを再導入しない形に統一） |
| 折り目 | a crease | 暫定 | wakeru__hegru 訳出。一枚の紙の比喩の核。折る = fold、開く = open と一貫 |
| 考えるもの | a thinking thing | 暫定 | wakeru__dekaris 訳出。再出（henka__dekaris 節の既出カノン「考えるもの = a thinking thing」、res cogitans の標準訳と同形） |
| 延長 | extension | 暫定 | wakeru__dekaris 訳出。再出（namake__dekaris 節・shihai__dekaris 節の既出カノンと同形、デカルト用語の標準訳） |
| ラベル／札（名前の比喩） | a label | 暫定 | wakeru__dekaris / wakeru__spino / wakeru__hue / wakeru__ou 訳出。再出（act1-02 節「札（名前の比喩）= a label」の既出カノンと同形）。値札 = price tag、デカリス話の物理的な札 = a tag と書き分け |
| 札（デカリスの物理的な札） | a tag | 暫定 | wakeru__dekaris 訳出。貼る対象の物理的な札。kantia 話の値札 = price tag、比喩のラベル = a label と三者書き分け |
| 本体（人の） | substance | 暫定 | wakeru__dekaris 訳出。人を人たらしめる本体として。§1 の「本体 = the original」（写し身との対）は別用法で、本話は形／中身の対における実体側のため substance |
| 本質 | essence | 暫定 | wakeru__dekaris 訳出。「考えるもの」が本質であるという規定文として |
| 当て推量 | guesswork | 暫定 | wakeru__dekaris 訳出。推して当てた推量。事実の棚に並べる対象として |
| お前（デカリス→セオ） | 直接的で荒い you の用法 | 暫定 | wakeru__dekaris 訳出。再出（§3 デカリス専有ルールの既出カノン）。命令形・短い詰問のレジスタで表現し、方言は使わない |
| 種類の箱 | a box | 暫定 | wakeru__spino 訳出。本話の核比喩。「箱に入れる／出してあげられない」も box で通した |
| 境い目 | a boundary | 暫定 | wakeru__spino 訳出。本話の核語。虹の色の境い目と人の種類の境い目で同語。再出（act3-01 節「境界 = a boundary」） |
| 様態 | a mode | 暫定 | wakeru__spino 訳出。『エチカ』I def5 の標準術語（mode）。henka 節「様態 = modes」の既出カノンの単数形での再出 |
| 単純な知覚 | simple perceptions | 暫定 | wakeru__hue 訳出。『人間本性論』I.i.1 の標準区分（simple / complex perceptions） |
| 複合 | complex / a composite（名詞用法） | 暫定 | wakeru__hue 訳出。同上。単純な知覚と対。名詞用法（「数えきれない知覚の複合」）は a composite |
| 複合体 | a composite | 暫定 | wakeru__hue 訳出。「数えきれない単純なかけらの複合体」を a composite of simple fragments とした |
| かけら | fragments | 暫定 | wakeru__hue 訳出。本話の核語。知覚の最小単位として fragment で統一 |
| 想像力 | imagination | 暫定 | wakeru__hue 訳出。再出（既出カノン imagination）。黄金の山の合成の働き |
| 黄金の山 | a golden mountain | 暫定 | wakeru__hue 訳出。『人間本性論』I.i.1 の標準例（a golden mountain） |
| 像（束ねた像） | an image | 暫定 | wakeru__hue 訳出。かけらを束ねた像。再出（gensou 節「像 = image」） |
| 党派（徒党） | a faction | 暫定 | wakeru__makiya 訳出。本話の核語。「党派の始まり」= the beginning of a faction |
| グエルフィ／ギベリーニ | Guelphs / Ghibellines | 暫定 | wakeru__makiya 訳出。『フィレンツェ史』の標準英字表記 |
| 教皇派／皇帝派 | the papal party / the imperial party | 暫定 | wakeru__makiya 訳出。グエルフィ／ギベリーニの言い換え部 |
| 味方／敵 | ally / enemy | 暫定 | wakeru__makiya 訳出。二分の核語。一般語 |
| 型紙 | a paper pattern | 暫定 | wakeru__ou 訳出。本話の核比喩。布を裁つ型紙として paper pattern で通し、「型に嵌める」= fit into a pattern |
| 出来合いの型紙 | a ready-made paper pattern | 暫定 | wakeru__ou 訳出。「出来合い」= ready-made と複合 |
| よし・あしを判ずる心（是非の心） | the heart of right and wrong | 暫定 | wakeru__ou 訳出。『孟子』是非の心の標準的な言い回しに寄せた。話内で2回同形で反復 |
| はみ出す | stick out | 暫定 | wakeru__ou 訳出。型紙に収まらない部分の動詞 |
| 棚に貼った札 | labels stuck on shelves | 暫定 | wakeru__ou 訳出。棚 = shelves、札は比喩の a label 系（act1-03 節「棚の札 = shelf tags」は物理札で、本話は比喩側） |

### free/ 第37バッチ・許し（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 許し（主題語） | Forgiveness（見出し） | 暫定 | free/ 第37バッチ・許し 訳出（Issue #38）。title は "I just can't forgive"（THEME_TITLES_EN・names.ts 正本）。hub yurushi-menu 独白 "how they see forgiveness" と一致。台詞内は forgive / forgiveness |
| 恨み | resentment | 暫定 | yurushi 8話の核語。再出（fukushuu 節の既出カノンと同形）。untie 系の含みは ou 終盤ヴィンチアの "what comes untied"（握っていた手）で実現（「ほどけない恨み」は hub 独白側の表現で、本バッチ実文には現れない） |
| 見逃す（許すと混同される形） | let … off / overlook | 暫定 | yurushi__aristo / yurushi__spino 訳出。許しと見逃しは別という本バッチ共通の対立軸。aristo は "letting that person off"、spino は "overlooking the other person's wrongdoing" と文脈で配分 |
| 罪（相手の） | wrongdoing | 暫定 | yurushi__aristo / yurushi__spino 訳出。罪が軽くなる = the wrongdoing becomes lighter、罪が消える = the wrongdoing would disappear |
| 浄化（悲劇の） | purification | 暫定 | yurushi__aristo 訳出。原文がカタルシスと名指しせず平易に「浄化だ」と言う構造のため、catharsis と術語化せず平易形。悲劇の働き = the working of tragedy |
| 標本 | a specimen | 暫定 | yurushi__aristo 訳出。「痛い標本」= a painful specimen。観察家の比喩 |
| 航跡 | a wake | 暫定 | yurushi__kantia 訳出。船底との比喩対 |
| 船底 | the hull | 暫定 | yurushi__kantia 訳出。水面下で見えない動機側の比喩核として航海比喩の標準語。原文が「船の底」に語を変える Theo の受けは "the bottom of the boat" と書き分け、原文の語の変化を保持 |
| 領分（理性の） | domain | 暫定 | yurushi__kantia 訳出。「理性が領分を踏み越える」= reason overstepping its domain |
| 判決を保留にする | keep the verdict on hold | 暫定 | yurushi__kantia 訳出。本話の結論語。許す／許さないの二分への対 |
| 余白 | margin | 暫定 | yurushi__kantia 訳出。結びのヴィンチア「その余白」= that margin |
| 裂け目（布の） | a tear | 暫定 | yurushi__hegru 訳出。本話は布の比喩で一貫するため tear とし、縫い目 = a seam と対。gensou 節「裂け目／亀裂 = rift」は別文脈（同一対象への統一）のカノンで、本話には適用しない |
| 縫い目 | a seam | 暫定 | yurushi__hegru 訳出。裂け目との対。「裂け目を縫い目に変える」= change a tear into a seam |
| 職場の先輩 | a senior at work | 暫定 | yurushi__hegru 訳出 |
| 意志 | the will | 暫定 | yurushi__dekaris 訳出。『省察』第四省察の標準訳。知 = knowledge と対 |
| 明晰判明 | clear and distinct | 暫定 | yurushi__dekaris 訳出。同上。「まだ明晰判明じゃない」= not yet clear and distinct |
| 掴み損なう | grab wrong | 暫定 | yurushi__dekaris 訳出。実文形は grabbing wrong in the darkness / may have grabbed wrong outside the light / The grab goes wrong（名詞形は a wrong grab）。光の輪の比喩の核動詞 |
| 憎しみ（スピノの定義） | hatred — sadness with a cause from outside attached to it | 暫定 | yurushi__spino 訳出。『エチカ』III の憎しみ定義（悲しみに外的原因の観念が伴ったもの）の原文平易な言い換えを保持。「あの人のせいだ」という思いを連れた悲しみ = "Sadness accompanied by the thought, 'It is that person's fault.'" |
| 生きる力 | power to live | 暫定 | yurushi__spino 訳出。活動力 = power to act（fuan__spino 節の既出カノン）とは原文の語が異なるため書き分け。単独の「力」は power |
| 荷（憎しみの比喩） | a (heavy) load | 暫定 | yurushi__spino 訳出。本話の核比喩。下ろす = set (it) down、地面に置く = place that weight on the ground |
| 誰が見ても同じに見える場所 | a place that looks the same no matter who looks at it | 暫定 | yurushi__hue 訳出。『人間本性論』III.iii.1 の general point of view の言い換えだが、原文が術語を出さず平易に言い換える構造のため術語は露出させない。受けの「共通の場所」= a place common to everyone（commonplace との誤読回避のため2語の a common place は使わない） |
| 大映し（になる） | loom large | 暫定 | yurushi__hue 訳出。毛穴／傷の大映しで統一 |
| 公の告発 | public accusation | 暫定 | yurushi__makiya 訳出。『ディスコルシ』I.7–8 の制度。行為としての告発 = an accusation と対 |
| 陰口 | gossip behind backs | 暫定 | yurushi__makiya 訳出。陰で並べる悪口 = bad-mouthing lined up in the shadows と文脈で配分（実文2回目は that gossip と短縮形） |
| 中傷 | slander | 暫定 | yurushi__makiya 訳出。路地裏の中傷・ただの中傷で統一 |
| 出口／逃し口 | an outlet / a vent | 暫定 | yurushi__makiya 訳出。怒りの出口は outlet、圧の逃し口は vent と文脈で使い分け |
| 罅 | cracks | 暫定 | yurushi__makiya 訳出。罅が走る = cracks run、内側の罅 = the cracks inside |
| 水盤 | a basin | 暫定 | yurushi__ou 訳出。「水盤に張った水」= water held in a basin。Theo の受けで原文が「傾いた皿」に語を変える箇所は a tilted dish と原文の語の変化を保持 |
| 水面 | the surface of the water | 暫定 | yurushi__ou 訳出。傾き／水平の語彙と話内で一貫 |
| 傾き | tilt | 暫定 | yurushi__ou 訳出。「これは、私の傾きだ」= "This is my tilt."。水平に戻す = bring back to level、平らに = flat と併せて一貫 |
| 心を正す | set your heart right | 暫定 | yurushi__ou 訳出。再出（mayoi__ou 節の既出カノンと同形）。本話の核語 |
| 動かぬ知は知らぬに等しい | Knowledge that does not move is the same as not knowing. | 暫定 | yurushi__ou 訳出。知行の核句の平易形（names.ts blurb の "To know and not act is not to know" とは文脈が異なるため別形） |

### free/ 第38バッチ・罪悪感（Issue #38）

| 日本語 | English | 状態 | 根拠・備考 |
|---|---|---|---|
| 罪悪感（主題語） | Guilt（見出し） | 暫定 | free/ 第38バッチ・罪悪感 訳出（Issue #38）。title は "I blame myself"（THEME_TITLES_EN・names.ts 正本）。hub zaiakukan-menu 独白 "how they see guilt" と一致。台詞内は guilt。罪そのものは文脈で wrongdoing 等（yurushi 節カノン参照） |
| ハマルティア | hamartia | 暫定 | zaiakukan__aristo 訳出。原語保持し「的を外す」= missing the mark の言い換えを伴わせる（原文の構造どおり） |
| 的を外す | miss the mark / missing the mark | 暫定 | zaiakukan__aristo 訳出。本話の核語として話を通して一貫。踏み外す（階段）= miss one's footing / a missed step と比喩側で書き分け |
| 悪意 | malice | 暫定 | zaiakukan__aristo / zaiakukan__kantia 訳出。悪い心 = a bad heart と原文の語で書き分け（aristo） |
| 尊敬（カント術語 Achtung） | respect | 暫定 | zaiakukan__kantia 訳出。偉い人を見上げる敬意ではないと原文が明示する構造を保持。法則への尊敬 = respect for the law |
| 道徳法則 | the moral law | 暫定 | zaiakukan__kantia 訳出。正しさへの法則 = a law of rightness と原文の語で書き分け |
| 自惚れ | self-conceit | 暫定 | zaiakukan__kantia 訳出。再出（wakattete 節の既出カノンと同形）。挫く = strike down で本話内一貫 |
| 内なる重力 | inner gravity | 暫定 | zaiakukan__kantia 訳出。姿勢を正しい向きへ引き戻す比喩の核 |
| 過剰な罪悪感／誤った自責 | excessive guilt / mistaken self-blame | 暫定 | zaiakukan__kantia 訳出。核心の問いの対として |
| 天（理想の自分の置き場）／地上 | heaven / the ground | 暫定 | zaiakukan__hegru 訳出。本話の核の二分。天と地上を結びなおす = bind heaven and ground into one again |
| 引き裂く／引き裂かれた | tear apart / torn, split | 暫定 | zaiakukan__hegru 訳出。二つに分かれている = split in two と一貫 |
| 円（前提と結論の循環） | a circle | 暫定 | zaiakukan__dekaris 訳出。出発点 = the starting point／到達点 = the arrival point の同形反復を保持。入口の前提 = the premise at the entrance |
| 駄目（だ） | no good | 暫定 | zaiakukan__dekaris 訳出。前提と結論で同一語の反復が論理の核のため "I am no good" / "that was no good" で統一 |
| 証明 | a proof / prove | 暫定 | zaiakukan__dekaris 訳出。前提 = a premise と対で保持 |
| お前（デカリス→セオ） | 直接的で荒い you の用法 | 暫定 | zaiakukan__dekaris 訳出。再出（§3 デカリス専有ルールの既出カノン）。短い詰問のレジスタで表現 |
| 良心の呵責 | remorse | 暫定 | zaiakukan__spino 訳出。原文が「済んだことを悪く受け取って、自分を噛むときの悲しみ」と説く構造のため、噛む含意が残る remorse を採用し、実文は定義構造をそのまま保持。koukai 節の 後悔 = repentance（感情の定義17の術語）とは原文の語が異なるため書き分け |
| 後悔（「後悔も、自罰も」） | repentance | 暫定 | zaiakukan__spino 訳出。再出（koukai 節「後悔（スピノザ術語・感情の定義17）= repentance」の系。スピノザ文脈の術語として同系で受ける） |
| 自罰 | self-punishment | 暫定 | zaiakukan__spino 訳出。後悔 = repentance と対で使用 |
| 活動力 | power to act | 暫定 | zaiakukan__spino 訳出。再出（fuan 節の既出カノン。実文2箇所とも同形で統一） |
| 徳（『エチカ』IV def8「徳と力は同じ」） | virtue | 暫定 | zaiakukan__spino 訳出。定義文の構造で受ける（"Virtue … is power to act -- the power to move forward -- itself"） |
| 刃／切先 | a blade / the edge | 暫定 | zaiakukan__spino 訳出。話を通して核比喩として一貫（切先は刃の向きの語として the edge で統一、point は不使用） |
| 灯りをつけたきり（物理的な明かり） | (the room) has had its light left on | 暫定 | zaiakukan__spino 訳出。再出（物理的な明かり = light の既出運用。概念『灯』の the light は発動しない） |
| 共通の視点 | a common point of view | 暫定 | zaiakukan__hue 訳出。yurushi 節「誰が見ても同じに見える場所」の先例どおり、術語 general point of view は露出させず、原文の平易な言い換え（「少し離れて、誰にでも通じる共通の視点」）の構造を保持 |
| 染み | a stain | 暫定 | zaiakukan__hue 訳出。本話の核比喩（胸の染み）として一貫。汚れた手 = a dirty hand と対で使用 |
| 手当て（胸の） | tending (to your chest) | 暫定 | zaiakukan__hue 訳出。責めること（blaming）と対の語として統一 |
| 物差し | a ruler | 暫定 | zaiakukan__makiya 訳出。再出（既出カノンと同形）。目盛り = marks と対で使用 |
| 瀬戸際 | the brink | 暫定 | zaiakukan__makiya 訳出。本話の核語として一貫 |
| 罪の意識 | a sense of guilt | 暫定 | zaiakukan__makiya 訳出。主題語 guilt の語で受け、主題との接続を保持（「罪の意識に溺れる」= drown in a sense of guilt） |
| 贅沢な道楽 | a luxurious pastime | 暫定 | zaiakukan__makiya 訳出 |
| 悔い | regret | 暫定 | zaiakukan__ou 訳出。本話の核語。薬／毒の比喩と対で一貫使用 |
| 悔いは病を去る薬（『伝習録』引用句） | Regret is medicine that drives illness away | 暫定 | zaiakukan__ou 訳出。引用句として原文の構造どおりに置く |
| 改める | to amend | 暫定 | zaiakukan__ou 訳出。本話の接続の核（「飲んで『改めて』初めて効く」= it works only when you drink it and "amend"）。覚えていること = remembering と対で使用 |
| 舐め続ける（薬を） | to go on licking | 暫定 | zaiakukan__ou 訳出。比喩の核（舐めると毒 = Medicine you go on licking becomes poison、飲み込む = swallow / drink と対） |
| 看板（作品群の評判） | brand / hype | 暫定 | tea-time failed-work 訳出。シリーズの看板は brand、「自分の看板を信じる」は believing his own hype |
| 番号を外す | drop the numbers | 暫定 | tea-time failed-work 訳出。ナンバリングを付けない手口 |
| コケる／沈む（作品） | flop / sink | 暫定 | tea-time failed-work 訳出。舟の寓話まわり（スピノ）は sink に揃える |

### ティータイム追加5本（folly-right／quit-smoking／leaving-tokyo／go-viral／parent-phone）

| 日本語 | English | 状態 | 根拠・出典 | 旧訳・備考 |
|---|---|---|---|---|
| 愚行権／愚行 | the right to folly / folly | 暫定 | folly-right 訳出 | ミルの愚行権に当たる平易形 |
| アドバイス罪 | an advice crime | 暫定 | folly-right ほか全5本 | 日本の俗語。各話とも前後の文で「頼まれていない助言」と分かる形にする |
| ドパガキ | dopa-kid | 暫定 | parent-phone 訳出 | 俗語を残し、初出で "craves one jolt after another" と意味を添える（原文にないドーパミンの断定は足さない） |
| 都落ち | miyako-ochi, "falling from the capital" | 暫定 | leaving-tokyo 訳出 | 初出のみ原語併記。以後は falling from the capital。上り下りは鉄道の up / down で受ける |
| 地方 | "the regions" | 暫定 | leaving-tokyo 訳出 | 「関東地方」= the Kanto region と同じ region の語で、首都圏が "the regions" に数えられないことを示す |
| 親孝行 | being a good child (to one's parents) | 暫定 | leaving-tokyo 訳出 | filial piety の儒教術語化を避けた |
