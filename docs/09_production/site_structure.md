# サイト構造（実装の正本）

theo-hayami の公開サイト（Astro 静的サイト）の実装構造。設計意図の正本は GitHub Issue #20（索引・意匠設計）/ #21（内容設計）で、本書は**どう実装したか**を記録する。会話劇の描画そのものは持たず、各「読むページ」が name-name（別リポ・PixiJS ノベルエンジン）を `<iframe>` で埋め込むだけ。

## 技術スタック

- **Astro `output: "static"`**（`astro.config.mjs`）。完全静的・バックエンドレス。SSR アダプタなし＝`dist/` を CF Pages にそのまま配信。
- Tailwind（`@tailwindcss/vite`）＋ 独自トークン（`src/styles/global.css` の `--color-th-*`）。React island は不要なので入れない（会話劇の描画自体を持たないため）。PWA 化はしている（Issue #59、詳細は下記「PWA」節）。
- 本番ドメイン `theo-hayami.llll-ll.com`（`site:` に設定・OGP/sitemap の絶対URL生成に使う）。
- テスト＝vitest（`node` 環境。索引ロジックが対象）。

## ルート

すべて `src/layouts/LibraryLayout.astro`（`.th-backdrop` 背景＋フッタ）を通り、`bgImage` prop で敷く図書館背景を選ぶ。

| ルート | 内容 |
|---|---|
| `/`（`index.astro`） | 入口ヒーロー。集合キービジュアルを表紙として使い、第一導線を「本編」に置く。Reading Guide は `001 / READING GUIDE` の下に `002 / STORY`、`003 / FREE ACTION`、`004 / TEA TIME` を並べる。`じっくり読む時間がないときは` は `003 / FREE ACTION` の補足文として残し、`004 / TEA TIME` には「いまの話題が、住人たちのお茶の席に並ぶ」補足を添える。折丁番号の正本は `001`〜`004` に加え、全ページ共通フッタのパンくず行右端に置く `005 / ABOUT`（About ページ導線）までを連番とする |
| `/about`（`about.astro`） | 現実視点の案内。サイトが何か、読み方、開発スタッフ（llll-ll / Planning Div. 42）、サポート先を説明する。世界観を崩さないが、導線はフッタだけに置く |
| `/anthology`（`anthology.astro`） | **住人から選ぶ**（自由行動の代表ページ・索引の主軸）。`003 / FREE ACTION` の folio を持ち、顔アップカード8体グリッドを並べる |
| `/residents/<slug>`（`residents/[character].astro`） | 住人大判キービジュアル＋プロフィール＋その住人が答える業一覧。業一覧は `/themes` と同じカテゴリにまとめる。大判キービジュアルとプロフィールは `max-w-3xl` に留め、業一覧ボタンは広幅 `max-w-5xl` を使ってPCで中途半端に折り返さないようにする。大判キービジュアル直下の `○○の灯` プロフィール節は上罫線なし |
| `/themes`（`themes/index.astro`） | **業から選ぶ**。`003 / FREE ACTION` の folio を持ち、業（テーマ）一覧をカテゴリごとにまとめて表示 |
| `/themes/<theme>`（`themes/[theme].astro`） | その業に答える住人一覧 |
| `/free/<業>__<住人>`（`free/[slug].astro`） | **読むページ**。HTML額縁＋遅延 iframe 埋め込み |
| `/story`（`story.astro`） | 本編の幕別ボタン棚。冒頭の本編導入用集合絵には `002 / STORY` と `物語を辿る` のタイトルだけを重ね、暫定説明文は重ねない。未解放の本編ボタンは**非表示（見せない）**で、表示するのは読了済み＋次の1つ（`getStoryProgress().unlockedStoryIds`）だけ。最初は第一幕01だけが現れ、読了すると次の本編ボタンが現れる。**その幕の表示ボタンが0なら幕見出しセクションごと非表示**（初回は第二幕以降の見出しも出ない）。判定は `selectVisibleStoryIds()` / `isStorySectionVisible()`（`storyProgress.ts` の純粋関数）に寄せ、`applyStoryGate()`（`story.astro` の client script）が各 `<li data-story-item>`・`<div data-story-section>` の `hidden` をトグルする（`[hidden]{display:none}` を CSS に併記）。読了状態は ReadMarks の金の完読印が示すので「未解放/解放済み」ラベルは持たない。`loadStoryButtons()` が幕をまたいだ通しの順序ゲートを1本のフラット配列で返し（現在24件＝第一幕12件〔到着・入口・おはこ8本・違和感・一幕締め〕＋第二幕〜第四幕各4件）、`groupStoryButtonsByAct()` で幕ごとに分割して「第一幕」〜「第四幕」の見出しセクションへ描画する。ボタンごとの文量は揃えなくてよく、おはこ部分は短くてよい |
| `/tea-time`（`tea-time.astro`） | **けふのティータイム**。`004 / TEA TIME` の folio を持ち、時事的な問いの待機列を公開する。採用時に住人を三人ほど選ぶ。索引カードの「〜がお茶の席につきます。」は `teaTimeSpeakerNames()`（`src/data/teaTimeSpeakers.ts`、詳細ページと同じ `findTeaTimeSpeaker` の名前だけのラッパー、住人8人＋セオ／ヴィンチア）で解決する（`findResident` だけだとセオ／ヴィンチアが落ちる。Issue #84） |
| `/tea-time/community`（`tea-time/community.astro`） | **星海への接続端末**（Issue #131・UI再設計 #134）。`004 / TEA TIME` の枝ページで独立folioは持たない。上部に推したい住人ランキング（Nostalgic Ranking API、ID `theo-hayami-fc727d17`）、下部にお題募集BBS（Nostalgic BBS、同ID。post機能込みのembed componentをそのまま埋め込む）を並べる。`<nostalgic-ranking>` のread-only widgetはname/score/rankのテキストのみで住人の顔を出せずピンとこないため使わず、ランキングは住人8人＋セオ＋ヴィンチアの計10件を**書庫の地色に顔を直接並べた正方格子**（1:1のbust.webp＋`.th-face-crop--bust`）で自前レンダリングする。**カード（`<button>`）自体が投票トリガー**で、枠・箱・順位(#N)は持たず得票スコアだけをカード上にオーバーレイし、触れると金に灯る。格子は固定順（スコア順の自動並べ替えはしない）。全10人が専用bust.webpを持つ（セオ・ヴィンチアのbustも作成済み・旧`normal.webp`仮素材の暫定分岐は撤廃）。表示名はカナ（セオ／ヴィンチア）。`VOTE_TARGETS`＝`src/lib/rankingVote.ts` が正本で、投票の判定・URL組み立て・行データ組み立ての純粋関数もここに集約。BBSは外枠(`.th-panel`)を持たずウィジェットを直置きし、`--bbs-*`カスタムプロパティのインライン上書きで書庫トーン（インク地・金縁）に馴染ませる（保存タイトルは「ティータイムのお題を募集」）。`/tea-time` の導入文直後に、素の`.th-door`でなく**専用の`.th-terminal-portal`（星明かり＋金グロー・行動キュー「▷ ひらく」・スマホ幅ではキューを右下に維持）**の誘導入口を置く |

「けふのティータイム」（Issue #15）は `004 / TEA TIME` として扱う。

## 索引データレイヤー（`src/lib/scripts.ts`）

**手作業の一覧をハードコードしない**（Issue #20 指示）。ビルド時に `content/scripts/ja/free/*.md`（296本）をFSスキャンして 業(theme) × 住人(character) 索引を組み立てる。

- ファイル名 `業__住人.md` が永久キー。`slug.split("__")` はちょうど2セグメント必須（違反は throw）。
- 業の日本語名 = 各 .md の frontmatter `title`。
- **sceneId** = 各 .md の先頭見出し `## <character>-<theme>:` から取る（`?scene=` に渡す値）。name-name のメニュー/ディープリンクが依存する規約なので、integration test が `sceneId === {character}-{theme}` を全件アサートする（見出しリネームで dead embed が出るのを防ぐ回帰ネット）。
- 業の並び順・ラベル = ハブ `content/scripts/ja/script.md` の `## hub:` の `[選択]` ブロックを正本にする（プレイヤーと同一の順序ソース）。
- 索引は「存在する組み合わせだけ」を集約＝そのままカバレッジ地図。dead cell は構造的に生じない（行列でなくファイルから組む）。
- 業カテゴリは `src/lib/scripts.ts` の `THEME_CATEGORIES` をサイト表示用の型付き正本にする。初出は `docs/09_production/combination_grid_drafts.md` の分類だが、公開UIでは難語を避け、カテゴリ名を `欲・むさぼり` / `対人` / `感情` / `生きること` / `認識・知` と表示する。カテゴリ内の業順は `loadThemes()` のハブ順を保つ。現行業の分類漏れは integration test で検出する。`/themes` の全業一覧だけでなく、`/residents/<slug>` の住人別の業一覧も `groupThemesByCategory()` で同じ分類を使う。
- 一覧カードや読むページ上部のような短いUIでは、住人の叡智名（例: `認識`）ではなく思想名（例: `認識論`）だけを出す。住人詳細ページのように幅と説明余地がある場所では `叡智：認識（認識論）` を維持する。
- `/themes/<theme>` の住人選択ボタンは、`assets/images/theme-residents/<resident>.webp` の共通 960x540 顔画像を使う。横長ボタンは暗いカード面にし、画像を右側へ住人ごとに位置補正して置く。左端からなだらかな黒グラデーションを重ね、白文字の可読性を保ちながら顔と文字が重ならないようにする。明るい白カードに見えないよう、背景と枠線は控えめにする。

## name-name 埋め込み（`src/components/ReaderFrame.astro`）

- タップで初めて `<iframe src="https://name-name.llll-ll.com/play/theo-hayami?scene=<sceneId>">` を生成（遅延マウント・`{ once: true }`）。1ページ1インスタンス。離脱でのアンマウントは静的サイトのフルページ遷移で自動的に満たす（SPAルータなし）。
- **契約（name-name 側で実装済み・本番検証済み）**: `?scene=` ディープリンク（name-name #386）でハブでなく該当シーンから直接開始、TitleOverlay も飛ばす（name-name #388）。対象 script ファイル外への choice ジャンプは confinement で終劇（"to be continued..."）になるため、「別の住人に訊く／業一覧へ」は iframe 内の choice でなく**HTML リンク**で用意する（`free/[slug].astro`）。読了後導線は「住人から選ぶ」を上位、「業から選ぶ」を下位にした階層ツリーとし、選択中の住人の別業・同じ業の別住人へのショートカットを各枝の下に置く。
- name-name 本番は `X-Frame-Options`/`frame-ancestors` CSP を送らない＝iframe 埋め込み可（確認済み）。
- **終劇タブローの言語別ファイル**: 終劇タブローは `assets/scripts/intermission.{lang}.md`（例: 英語は `intermission.en.md`・ロゴは `assets/images/title-en.webp`）があれば言語別に切り替わり、無ければ共通の `assets/scripts/intermission.md` を使う（プレイヤー側の対応は name-name #1258）。
- **2ボタン分岐（Issue #61・kako-jun 案A確定）**: 「読む」（埋め込み枠内で再生）と「全画面で読む」（同じ iframe を生成した上で `iframe.requestFullscreen()` を要求）の2つを stage の上下半分に並べる。どちらが押されても、押された瞬間に stage の子（両ボタン）ごと iframe に置き換わる。fullscreen 要求は非対応環境・拒否時とも例外/Promise reject を握りつぶし、通常の埋め込み再生へフォールバックする（ユーザーにエラーを見せない）。iframe の `allow` は `"autoplay; fullscreen"`、`allowfullscreen`/`webkitallowfullscreen` も付与する。終劇（story-ended）受信時、fullscreen 中であれば `document.exitFullscreen()` を試みて埋め込み表示へ戻す（埋め込み経由・fullscreenでない場合はこの呼び出し自体が no-op）。ユーザーが Esc 等で自分から fullscreen を抜けた場合は何もせず、再生自体は継続する。
- **再全体化トグル（Issue #148・kako-jun 確定）**: スマホのスリープでブラウザが fullscreen を強制解除して埋め込みに戻る（ブラウザ仕様で回避不可）ため、再生開始後に stage 右上隅へ常駐トグル（`.th-reader__fs-toggle`）を出し、途中から全体化へ戻せるようにする。**全体化の対象を iframe → stage ラッパ（`.th-reader__stage`）に変更**（fullscreen 中もトグルが乗り続け真のトグルになる。iframe を対象にすると iframe だけが描画されトグルが消える）。「読む」「全画面で読む」どちらの入口でも、再生開始時に `stage.replaceChildren(iframe, toggle)` で iframe とトグルを一緒に載せる（「全画面で読む」はさらに開始時に `stage.requestFullscreen()`）。トグルは金の塗り三角（鏃だけ・枠 chrome なし・`clip-path` の直角二等辺三角形）で、`fullscreenchange`/`webkitfullscreenchange` を監視して向き（expand=右上向き＝広げる／collapse=左下向き＝畳む）を現在状態に同期する。クリックで、埋め込み中なら `stage.requestFullscreen()`、全体化中なら `document.exitFullscreen()`。透明度は name-name リーダー下部スライダ(SeekBar)に合わせる: 常駐 0.2（`SeekBar.ts` の `INACTIVE_ALPHA=0.2`・0まで消さない＝無操作でも消えない）・タップで 1.0（active alpha=1）・最後の操作から 2.8秒（`INACTIVITY_MS=2800`）で 0.2 へ戻る。再生後は stage 全面をクロスオリジン iframe が覆い iframe 面のタップは親に伝わらないため「消して画面タップで再出現」は成立しない。だから常に薄く見えて常に触れる状態を保つ。hover/focus-visible の 1.0 は CSS の `:hover`/`:focus-visible` で、タップ後の余韻は JS タイマー（`TOGGLE_ACTIVE_HOLD_MS=2800`・トグル1個に1本・`pointerdown`/`focus` で `clearTimeout`→`setTimeout` リセット）が `th-reader__fs-toggle--active` クラスの付け外しで制御する（リスナはトグル要素自身にだけ張る＝クロスオリジン iframe 面のタップは親に来ないため stage/iframe には張らない）。この余韻タイマーは向きの `data-dir` 同期（`fullscreenchange`）とは独立。向き判定・動作選択は `src/lib/fullscreenReader.ts` の純粋関数 `resolveReaderToggleDirection` / `pickReaderToggleAction` に寄せ、`.astro` script は DOM 操作（要素生成・向きの `data-dir` 同期）だけを持つ。iframe の `allow` 属性生成（`buildReaderIframeAttrs`・#61 のテストと結合）は据え置き（実害なし・DRY 維持）。**iframe 内の name-name 側にも同じ金の三角トグル（`.nn-fs-toggle`）があり、そのままだと右上で二重・重なりに見える。これはエントリ脚本 `content/scripts/ja/script.md` の frontmatter `fullscreen_toggle: false`（name-name #1246）で消している**（親側 `.th-reader__fs-toggle` だけを残す。**`en/` など他言語のエントリ `script.md` にも同じ `fullscreen_toggle: false` が必要。入れないとその言語側では iframe 内の三角が二重に出る**（この節が正本）。name-name のデプロイ後に効く。未知キーが先に入っても無視されるだけで害はない）。

## 既読トラッキング（Issue #30）

索引に「どのキャラのどの業を読み終わったか」を、カード色変え＋既読印で出す。name-name の既読 localStorage は name-name オリジンにあり別オリジンの索引からは読めないため、**theo-hayami が自前で完読を記録する**。「開いた＝既読」ではなく **終劇（"to be continued"）まで読み終えた＝完読** を既読とする（kako-jun 確定）。サーバー同期・アカウント連携は無し（localStorage ローカル完結）。

### 契約（name-name #395・本番デプロイ済み）

name-name は終劇（endStory）到達時、**埋め込み時のみ**親へ postMessage する:

```
{ source: "name-name", type: "story-ended", scene: <sceneId|null>, project: <projectName> }
```

`targetOrigin` は `"*"`（受け手が origin を検証する前提）。このメッセージ契約は name-name と共有＝勝手に変えない。

### 記録ストア（`src/lib/appStorage.ts` / `readStore.ts`・クライアント専用）

- localStorage のトップキーは **`theo-hayami` 1つだけ**。後方互換は持たず、旧 `theo-hayami:read` / `theo-hayami:story-progress` / `theo-hayami:pwa-install-dismissed` は読まない。
- 保存構造は `{ read: { completedSlugs }, storyProgress, pwa: { installDismissed } }`。sessionStorage の PWA 更新 cooldown は一時状態なので別扱い。
- `src/lib/appStorage.ts` が localStorage I/O の唯一の境界。機能側は `readStore.ts` / `storyProgress.ts` / `pwa-install.ts` 経由で読む。
- `readStore.ts` は `markRead(slug)`（冪等・追加のみ）／`isRead(slug)`／`getReadSet(): Set<string>` を提供する。slug は読むページ（`free/[slug]`）の URL スラッグ。
- `typeof localStorage === "undefined"` ガード（ビルド時評価・vitest node 環境で壊れない）。JSON 破損・非オブジェクトは空状態にフォールバックし、次の書き込みで自己修復。

### 完読の記録（`src/components/ReaderFrame.astro`）

- 遅延マウントの inline script（`is:inline`＋`define:vars`）とは別に、**バンドル `<script>`（type=module）**を持ち、そこで `readStore` を import する（`is:inline` は import 不可のため分離）。
- `.th-reader` に `data-reader-slug={slug}` を持たせ、バンドル script がそこからこのセルの slug を読む（`free/[slug].astro` が `episode.slug` を渡す）。
- `window` の `message` を受け、**`event.origin === "https://name-name.llll-ll.com"`** かつ `data.source === "name-name" && data.type === "story-ended"` のときだけ、`event.data.scene` ではなく**ページ自身の slug**を `markRead()`（埋め込みは1セルなので slug が確実）。origin 検証は本番コードで外さない。リスナ解除は静的サイトのフルページ遷移で自動。

### 索引への反映（`src/components/ReadMarks.astro`）

各索引ページに `<ReadMarks />` を1つ置く（バンドル `<script>` が `getReadSet()` を読み、描画後＝module script は defer で DOM 構築後に走る）:

- **個別セル**（1つの `業__住人` への扉）に `data-slug="業__住人"` を持たせ、既読なら `.is-read` を付与。対象は `themes/[theme].astro`（ある業に答える住人一覧）と `residents/[character].astro`（ある住人が答える業一覧）＝**最低限ここで既読印を出す**。
- **集計カード**に `data-read-group="slug,slug,..."`（束ねる読むページ群）と `[data-read-count]` を持たせ、既読数を数えて「N/M 読了」を常時出す。未読0件でも `0/M 読了` を表示し、総数と進捗を分数で把握できるようにする。分数の左には既読ゲージ（`.th-read-gauge`／幅は `readStore.ts` の `readRatioPercent(readCount, total)` で計算）を添え、`.th-read-meter` としてカード右下に配置する。全読了なら `.is-read-all`。対象は `anthology.astro`（住人カード＝その住人の全業）と `themes/index.astro`（業カード＝その業に答える全住人）。
- 未読/既読でセルをロック・並べ替えはしない（どこからでも読める・#14）。

### 意匠（`.is-read` / `.is-read-all` / `.th-read-badge`・`global.css`）

既読は「達成」なので**暗くしない**（トーン落とし＝消化済みのネガ印象は不採用・kako-jun 指示）。個別セルには温かい金の灯り（金 border＋金グロー）をともし、角に金地の「完読」蔵書印（`::after`ではなく`ReadMarks.astro`が挿す実DOM要素 `.th-read-stamp`・金地×濃墨＝押された勲章）を押す。面は沈めない。全読了カードは金の灯りを強める。集計カードの既読ゲージ+分数バッジ（`.th-read-meter`「N/M 読了」）は金で静かに。派手にしない（#20: 汎用 UI chrome 禁止）。

### 業を象徴する背景画像（Issue #73）

業ボタン（`.th-door`）の悩みの内容を直感させるため、業を象徴する生成絵を背景に敷ける。素材は `assets/images/theme-symbols/<slug>.webp`（黒背景ベース＋下1/3は無地の暗幕・意味内容は上2/3に収める構図。build時 `sync-assets.mjs` で `public/images/theme-symbols/` に複製）。

- `src/lib/scripts.ts` の `themeSymbolImage(slug)` が実在チェック（Node `fs.existsSync`）を行い、配信パス or `null` を返す。**ハードコードの許可リストにしない**＝画像を追加するたびにコード側を触らずに済む。現時点で実在するのは `netami`（人がうらやましい）1点のみ。
- 適用箇所は `ThemeCard.astro`（業一覧の集計扉）と `residents/[character].astro`（住人が答える業一覧の個別扉）の2箇所。どちらも画像が実在する業だけ `.th-door--symbol` クラス＋インライン `background-image` を付与する。
- `background-position: center top`（上端基準クロップ）。同じ1枚の画像を、集計扉（住人ぶんの集計バッジがあり高い）と個別扉（1話=1扉で低い）の両方の高さで使い回すため、絵の意味内容を上2/3に収め下1/3を暗幕にする構図と対で成立する。
- `.th-door:hover, .th-door:focus-visible` の `background` はショートハンドでなく `background-color` のlonghandにしてある（ショートハンドは暗黙に `background-image: none` を巻き込み、ホバー時に象徴画像が消える）。

## 意匠（`src/styles/global.css`）

汎用 UI chrome にしない。半透明パネル（`.th-panel`/`.th-door`）＋真鍮/金の細線＋明朝（Hina Mincho）＋アイボリー・金・紺墨。主人公色 `#FFF6E6`。

### 公開語彙（Issue #56）

- 場所名は `叡智の星海`。人類史の知見が宇宙や海のように蓄積した場として見せる。
- 住人の思想的な力は `能力` ではなく `叡智` と呼ぶ（例: `叡智：認識`）。バトル能力ではなく、問いを開く知の形式として扱う。
- 実在思想家名は説明として大きく出さず、キャラ別プロフィールでは `カントの灯` のような `sourceLight` 表現で由来の気配として扱う。
- キャラ名タイポグラフィ画像は大判キービジュアル上の右寄せ題字として使い、本文・読むページ内の見出しはテキストのまま維持する。

### 背景（`.th-backdrop`）と粗さ対策

背景は name-name のゲーム用 shadow-library 素材（`assets/images/shadow-library/*.webp`、build 時 `scripts/sync-assets.mjs` で `public/images/` に複製）を `object-fit: cover` で引き伸ばして流用（素材節約）。アップスケールの粗さを目立たせないため2層構成にする（name-name #316 の「平坦領域に階調＝高見え」を CSS で薄く適用）:

- **`.th-backdrop__base`**: `filter: blur(0.4px)`。グロー(overlay)の届かない暗い平坦部のアップスケールのドットを溶かす（0.4px は実機 A-B で確定。0.8px 以上はぼけすぎ）。
- **`.th-backdrop__glow`**: 同じ絵のぼかしコピー（`blur(7px)`）を `mix-blend-mode: overlay; opacity: 0.55` で重ね、平坦領域に階調を足して高見えさせる（soft-light は白霞み・暖色 tint は夕方色化で不採用＝#316 の結論）。
- `.th-backdrop::after` は文字可読性の弱いスクリム。**注意**: backdrop の z-index は `0`（負にすると body 背景色の下に潜る＝実機で絵が消える罠。コメント参照）。

### 住人の顔アップカード（`.th-face-crop--bust`）

- 全身立ち絵の兼用ではなく **LoRA 学習用のバストアップ絵**を使う（Issue #20「顔アップカード＝LoRA 元の顔アップ」）。素材は `docs/07_visual/lora-dataset/<char>/source-candidates/*_phase4-bust_neutral*.png` を選び、`magick`＋`cwebp` で `assets/images/<char>/bust.webp`（幅640・白背景のまま＝FF風のキャラアート）に変換。
- 顔位置は8体で揃える。マキヤは肩幅が広く引きの構図だったので顔中心にズームクロップ、ヒューは顔が右寄りだったので左マージンを削って左寄せ（縦長画像を1:1枠に cover すると横は全幅表示になり `object-position` の横が効かないため、元絵のクロップで調整する）。
- `bust.webp` はサイトのカード専用。name-name の立ち絵（`assets/images/<char>/normal.webp` 等）はプレイヤーが使うので消さない。

### 販促キービジュアル（Issue #35 / #38）

`assets/images/promotional/` をサイト採用版の置き場にする。元解像度・プロンプト・採否管理は #38 側で続け、サイトが読む軽量版だけをここへ置く。

- `promotional/cast/shadow-library-cast.webp`: トップ表紙と OGP に使う集合キービジュアル。
- トップ表紙の集合キービジュアルは横長構図のため、スマホ幅では全員を小さく詰め込まず、`prefers-reduced-motion` を尊重した低速の横パンで端の住人も順に見えるようにする。スマホ幅では指で横へスワイプして任意位置を見られ、指を離すとその位置から端でイーズする自動パンへ戻る。
- `promotional/cast/shadow-library-reading-guide.webp`: トップページの本文背景に使う図版。first viewport の集合キービジュアルと同じ絵が下に続いて見えないよう、`index.astro` の `bgImage` はこれを指定する。
- `promotional/cast/story-opening.webp`: `/story` 冒頭に置く本編導入用の集合絵。横長のまま 1600x900 WebP に正規化する。
- `/story` 冒頭の本編導入絵は、スマホ幅でも横を見切らせない。モバイルでは縦長枠へ `cover` せず `object-fit: contain` で全体を表示する。
- `promotional/cast/tea-time-cast.webp`: `/tea-time`（けふのティータイム）冒頭に置くキービジュアル。`/story` と同じ `.th-story-opening` の表紙表現（16:9・object-fit cover・右下寄せの折込コピー）を流用する。

## 本編読了ゲート（Issue #60）

- 進捗ストアは `localStorage["theo-hayami"].storyProgress`。自由行動の既読は同じトップキー内の `read.completedSlugs`。
- 保存する主な値は `unlockedStoryIds` / `completedStoryIds` / `currentStoryId` / `disappearedResidents` / `completed`。
- 初期状態では最初の本編ボタンだけを解放する。
- `name-name` 埋め込みから `story-ended` を受け取ると、該当ボタンを完了済みにし、次の本編ボタンを解放する。
- 末尾まで `[イベント絵終了]` されていない脚本は「終端イベント絵のまま終劇する脚本」とみなす。md末尾は通常どおり圏外 `→ hub` の選択肢で終劇へ進ませる。name-name は終劇時、イベント絵を消す前に黒フェードを最前面で開始し、黒で覆い切ってからイベント絵と背面を片付ける。保持したくない場合だけ脚本側で `[イベント絵終了]` を書く。
- `/main/<slug>` の直URLでも未解放の本編ボタンは読ませない。静的サイトなのでサーバー側リダイレクトではなく、初期状態で Reader を隠し、クライアント側で進捗判定してから Reader またはロック案内を表示する。
- トップページの `002 / STORY` には、本編の進みとして「最も先まで完読した1件」だけを右側に出す。総数や分母は出さない。理由は、残り量や幕構成を読者へ知らせると、消失順・終盤位置・物語の尺が先に見えてしまうため。
- トップページの `003 / FREE ACTION` には、自由行動全体の読了ゲージを1つだけ右側に出す。住人から選んでも業から選んでも総数は同じなので、子導線ごとにゲージを増やさない。
- `disappearedResidents` は本編完了時に導出して保存する。`act2-02` 完了で `spino`、`act3-01` 完了で `hegru`/`kantia`、`act3-02` 完了で `aristo`、`act3-04` 完了で `dekaris`、`act4-01` 完了で `hue`/`ou`/`makiya`。
- `ReadMarks.astro` は保存済みの `disappearedResidents` を読み、`data-resident-choice` が付いた自由行動の住人選択を `.is-disappeared` にする。`href` を外し、`aria-disabled="true"` を付ける。表示は `DEAD` や灰色化ではなく階調反転で、現実側の UI へ侵食してきたホラーとして見せる。
- `promotional/residents/<slug>-feature.webp`: 住人選択カードと住人詳細ページに使うキャラ別ワイド絵。2026-07-11 18:54:56〜19:02:07 の生成画像を古い順に `ou` → `makiya` → `hue` → `spino` → `dekaris` → `hegru` → `kantia` → `aristo` → `vincia` → `theo` と対応させた。
- `nameplates/{ja,en}/<slug>.webp`: キャラ名タイポグラフィ画像。キャラ別ページの大判キービジュアル上に重ねる題字として使う。本文・読むページ内の見出しはテキストのまま維持し、画像文字は記事内へ持ち込まない。多言語化（Issue #4）で、英語表示のときは同じ位置の画像を `en` に切り替える（`LangImg.astro`）。

## OGP

`LibraryLayout.astro` が `og:image` を組み立てる。既定は `promotional/cast/shadow-library-cast.webp` の絶対URL、`twitter:card: summary_large_image`（耽美キービジュアルが「本作の売り」＝delivery_platform.md）。

- `/story` と `/main/*`: `promotional/cast/story-opening.webp`
- `/tea-time` と `/tea-time/*`: `promotional/cast/tea-time-cast.webp`
- `/residents/<slug>` と `/free/*`: 該当住人の `promotional/residents/<slug>-feature.webp`
- その他ページ: 既定の `promotional/cast/shadow-library-cast.webp`

おはこ `/main/ohako-*` は住人に紐づくが、本編扱いなので `story-opening.webp` を使う。

## シェア導線

全ページ共通で `LibraryLayout.astro` が右上固定の「シェア」ボタンを出す。パンくずは各ページ本文の左上に置くため、シェアは右上固定にして重なりを避ける。文言は用途が即座に分かることを優先して短く「シェア」とする。見た目は紙札ではなく、既存のガラス板＋真鍮線の小さな蔵書票に寄せる。

クリック時は `navigator.share` が使える環境なら OS の共有シートを開く。非対応環境では canonical URL をクリップボードへコピーし、短時間だけラベルを「頁のURLを写しました」に変える。共有URLは各ページの canonical を使うため、見た目と場所は全ページ共通で URL だけが変わる。

シェア文（`navigator.share` の text）の末尾には、表示言語に応じたハッシュタグを付ける（Issue #30）。日本語は `#せおはやみ #哲学`、英語は `#TheoHayami #philosophy`。タイトル・URL は変えない。ハッシュタグの定義と付与は `src/lib/share.ts` の純粋関数 `withShareHashtags` に置く。

## サイト共通フッタ（Issue #62）

全ページ共通の下部情報は `src/components/SiteFooter.astro`（`LibraryLayout.astro` が全ページで使う）に集約する。フッタのサイト名はシンプルに「せおはやみ」とし、その直下に横線区切りなしで QR・作者導線・訪問カウンタを並べる（`.th-hairline` は初期実装で使ったが後の修正で撤去済み・書架の奥付のように控えめに、汎用UI chrome・ガラス板パネルは使わず生成絵に直接乗せて `.th-glow` の text-shadow だけで可読性を担保する）。各ページのパンくずでトップページを指すラベルは「トップ」とする。現実視点の説明ページ `/about` への導線はフッタだけに置く。

- **QR コード**: `assets/images/ui/qr-code.webp`（`https://theo-hayami.llll-ll.com/` を指す、kako-jun が用意した意匠。中央に T ロゴを配置）を他の画像アセットと同じ `scripts/sync-assets.mjs` の仕組みで `/images/ui/qr-code.webp` として配信する。幅120px・`loading="lazy"`。画像自体は透過背景・白モジュールのみで、背景色は CSS 側（`.th-footer__qr { background: var(--color-th-ink); }`）が持つ。金枠は初期実装で使ったが後の修正で撤去済み。周囲には黒ベタパディング（10px）＋角丸（border-radius: 8px）を持たせる（Issue #64）。
  - **配色の設計判断**: QR規格は本来「暗モジュール×明背景」が前提で、本実装（白モジュール×暗背景＝ink）は色反転にあたる。セルフレビューで zbar 系デコーダでは反転配色を一切読み取れないことを確認済み（モジュールのデータ自体は正しく、標準配色に戻すと即座にデコードできる＝純粋に配色由来）。この配色は「叡智の星海」の世界観（生成絵の上に白い意匠が浮かぶ見た目）を優先した kako-jun の明示判断であり、スキャン耐性の低下は承知の上で受容している。最近のスマホ純正カメラは反転QRも読める場合が多いが、zbar系ライブラリを使う一部のQRリーダーアプリでは読み取れない可能性がある。
- **訪問カウンタ**: `src/components/VisitorCounter.astro`。Nostalgic counter（`https://api.nostalgic.llll-ll.com`）の web component を使い、ID は `theo-hayami-0b7d9f8f`（visit・`type="total"`・`format="text"`）。`<nostalgic-counter>` を配置し、hanoba（`src/components/SiteFooter.astro`）と同じ素の `<script is:inline src="https://nostalgic.llll-ll.com/components/visit.js" defer>` で読み込む。theo-hayami は `output:"static"` の MPA（クライアントルーターなし）で `VisitorCounter` は1ページにつき1回しか描画されないため、重複ロード防止ガードは不要（初期実装で付けていたが過剰実装と判断し撤去済み）。読み込みに失敗しても未定義カスタム要素は中身空のまま描画されるだけなので `<nostalgic-counter>` が空で残りレイアウトは崩れない。
- **版表示**: `vYYYY-MM-DD`（JST基準）。`package.json` の `"build"` スクリプトがシェルで `PUBLIC_BUILD_DATE=$(TZ=Asia/Tokyo date +%Y-%m-%d)` を注入し、`SiteFooter.astro` の frontmatter が `src/lib/version.ts` の `formatVersion(process.env.PUBLIC_BUILD_DATE)` を呼んで組み立てる。`astro dev` では未設定（`undefined`）なので `"dev"` にフォールバックする。`??` ではなく `||` を使い、シェル置換が万一空文字を返した場合も `"dev"` にフォールバックする（`formatVersion` は `src/lib/version.test.ts` でテスト済み）。表示位置は `.th-footer` のスタックではなく、フッタのサイト名行の右（`<span class="th-breadcrumb__version">`）。
  - `astro.config.mjs` の `vite.define`（`import.meta.env.PUBLIC_BUILD_DATE` や素のグローバル定数どちらも）は不採用。Astro の `output: "static"` プリレンダーが `astro.config.mjs` を `command` の値を変えながら複数回再評価するため、後の再評価が先の注入を上書きしてしまい実機で `vundefined`/`vdev` 化を確認した。`process.env` はシェルで一度設定すれば再評価に左右されないため、これで固定した（回帰ガード: `src/lib/buildScript.test.ts` が `"build"` スクリプトに `TZ=Asia/Tokyo` と `PUBLIC_BUILD_DATE=` が含まれることを検証する）。
- **作者導線**: `https://llll-ll.com` へのリンク＋ `© kako-jun` の2点のみ。GitHub Sponsors 等の支援導線は含めない（作者サイトのみに絞る・kako-jun 合意済み）。項目間の区切りは文字列の `──` ではなく CSS 疑似要素の細線で表現し、フォント字間に依存させない。`/about` への導線は作者行からは外し、パンくず行右端の折丁 `005 / ABOUT`（`.th-breadcrumb__about`）へ移した（Issue #137。本編 `001`〜`004` と同格に扱う kako-jun の要望による。スクリーンリーダー向けに `aria-label="About"`・番号部は `aria-hidden`）。

## PWA（Issue #59）

mypace（`repos/2025/mypace/apps/web`）方式に揃える。hanoba は `generateSW` + `workbox` 設定 + `registerType: "autoUpdate"` だが、本サイトは手書き SW + vanilla service worker 登録（更新 overlay ＋ 自動 reload）にする。

- **依存**: `workbox-precaching`（`src/sw.ts` が直接 import するため明示的な devDependency にした）。`@vite-pwa/astro` は Astro 6+ を peer 許容せず、`vite-plugin-pwa` は Astro 7 の build で SW 生成が走らないうえ transitive deprecated warning を持つため使わない。
- **`public/manifest.webmanifest`**: 静的ファイルとして置く。言語で出し分けられないため、`name` / `short_name` / `description` は英語と日本語を併記する（ホーム画面に追加すると、どちらの言語の読者にも名前が読める）。`theme_color` / `background_color` は両方 `#001231`（PWA アイコン外周の濃紺）に揃える。PWA 起動スプラッシュでアイコン外側が別色になると黒い縁や境目に見えるため、html/body の実背景色ではなくアイコン外周色を優先する。`LibraryLayout.astro` の `<meta name="theme-color">` も同じ値に揃えてある。icons は `favicon-192x192.png` / `favicon-512x512.png`（`purpose: "any"` のPNG）2つだけ。maskable・SVGエントリは入れない（hanoba #511/#513 の教訓）。
- **`scripts/build-sw.mjs`**: `src/sw.ts` を Vite で `dist/sw.js` に bundle し、`dist` 内の `js/css/html/svg/woff2` だけを走査して `self.__WB_MANIFEST` に注入する。画像（webp/png）は含めない。サイト全体の背景画像だけで35MB超（296組の読むページがそれぞれ全画面背景を持つ）あり、SW install 時に全部precacheすると初回が重すぎる。本文の生成絵は通常のネットワークナビゲーション＋ブラウザHTTPキャッシュに任せる。
- **`package.json`**: `npm run build` は `astro build` の後に `npm run build:sw` を必ず実行する。Cloudflare Pages もこの build script を使うため、本番でも `dist/sw.js` が生成される。
- **`src/sw.ts`**: `precacheAndRoute` + `cleanupOutdatedCaches` のみの最小構成（push通知・share targetは静的読み物サイトに不要なので持ち込まない）。`navigateFallback` 相当の「未一致ナビゲーションを `/` に束ねる」処理は絶対に追加しない（`/free/<業>__<住人>` 等のマルチページ構成で個別ページがトップページにすり替わる実害が hanoba #291/#538 で出た教訓）。
- **`src/lib/pwa-update.ts`**: reload loop 防止の cooldown 判定を純粋関数 `shouldSkipUpdate(lastUpdateAt, now, cooldownMs)` に切り出し、`vitest`（`node` 環境）でテストする。sessionStorage I/O（`getLastUpdateAt` / `recordUpdateAt`）は別関数に分離。
- **`LibraryLayout.astro`**: body 末尾の module `<script>`（既存のスクロール連動ズームと同じ作法）で `/sw.js` を登録する。新SW検知で cooldown 判定→ overlay 表示（`.th-pwa-overlay` / `.th-pwa-overlay__panel th-panel`、th-panel と同じガラス＋真鍮トーン）→ `controllerchange` リスナー設置 → `SKIP_WAITING` postMessage → reload。`controllerchange` が来ない環境向けに2秒後の fallback reload も用意する。`<head>` には `<link rel="manifest" href="/manifest.webmanifest" />` を明示で追加する。

## 将来の余地（未実装・別Issue）

- 参戦ムービー導線: `ResidentCard.astro` に `<div data-slot="entrance-movie" hidden>` を `<a>` の外（兄弟）に用意済み（`<a>` 入れ子の interactive trigger は不正HTMLになるため）。
- 本編四幕（`/story`）・けふのティータイム（Issue #15）。

## 多言語化（Issue #2・#4）

- 方式: **1 ページ 1 アドレスの同一 URL 切替**（idle-agent-hub と同じ。言語別のパス `/en/`・Astro i18n ルーティング・hreflang の相互参照・言語別 sitemap は使わない。ページ数は 395）。全ページが同じ HTML に ja と en を両方持ち、`<html data-lang>` に応じて `global.css` の `.l-ja` / `.l-en`（文字）・`.i-ja` / `.i-en`（画像）・`.only-en`（英語のときだけの案内）が片方だけを表示する。
- 仕組み: `t()` と `src/i18n/names.ts` の関数は「ja と en の組」を 1 本の文字列（私用領域 3 文字で区切る）で返し、ページは言語を意識せずそのまま描画する。`LibraryLayout` の `<Bilingual>` が仕上がった HTML の組を `resolve()`（`src/i18n/index.ts`）で展開する。本文は `<span class="l-ja">…</span><span class="l-en" lang="en">…</span>`、属性（alt・aria-label・title など）は en を属性に、両言語を `data-ja-*` / `data-en-*` に置く。
- 言語の決定は `public/lang.js`（`<head>` で同期読み込み。描画前に `<html data-lang>`・`lang` を設定するので初回フレームでちらつかない）。順序は、localStorage `lang`（`en` | `ja`）の保存済み選択 → `navigator.languages[0]` が `ja` で始まるときだけ ja、それ以外は **en**。**既定は常に英語**（JS なし・HTML の素の状態も英語）。`<title>`（`data-ja` / `data-en`）・属性は JS が入れ替える。meta description・OGP・JSON-LD は静的なので英語のまま。
- 切替は画面右上（シェアボタンの左）の地球儀ボタン。メニューは **English → 日本語** の 2 択（英語が先）。idle-agent-hub との違いは、メニューに「ブラウザの言語（auto）」項目が無いこと（保存を消して自動判定へ戻す操作は作らない）。選んだ言語は保存され、以後は自動判定より優先。他タブへは `storage` イベントで追従する。ボタン・メニューは `hidden` で出し lang.js が表示する（JS なしでは出さない）。
- UI 文字列の辞書は `src/i18n/ui.ts`（ja/en を同じキーで持つ）。固有名詞・タイトルの英語表記（住人・業・本編題・ティータイム題・世界用語）は `src/i18n/names.ts` の1か所。ja の表示は従来どおり `content/` と `src/data/` が正本。
- 画像: 英語ロゴ（`theo-logo-en`）・題字（`nameplates/{ja,en}`）は `LangImg.astro` が ja 用と en 用を両方出し、初期値は両方 `loading="lazy"`。ホーム冒頭のロゴだけ `eager` を指定し、画像直後のインラインスクリプトが描画中に表示側だけ `loading="eager"` に切り替える。言語変更後は `lang.js` が表示側を更新する。JS 無効時は `<noscript>` 内の英語ロゴを eager で表示し、通常の英語ロゴを隠す。非表示側は遅延読み込みのままなのでダウンロードされない。
- 脚本本文の英訳（Issue #10 で開始）: 脚本の英訳は `content/scripts/en/` に ja と同相対パスで置く（name-name 側が選択言語を優先し、無ければ ja に fallback する。構成の一致は script-parity が検査する）。読むページでは ReaderFrame が iframe 生成時に現在の表示言語（`documentLocale()`）を `?lang=` で name-name に渡すため、**英語表示のときだけ英語脚本が開き、日本語表示では日本語のまま**になる（静的 HTML は実際の表示言語を持たないので、サーバ側の embedSrc には付けない）。公開しているページの脚本（main・free・公開済みティータイム）はすべて `en/` に対応ファイルを置く（公開時に英訳を揃える。`src/lib/scripts.integration.test.ts` が検査する。未公開の下書きは対象外）。訳語・代名詞・声・記法の正本は対応表 `docs/09_production/translation_glossary.md`（翻訳 PR は対応表の更新を同じ PR に含める）。プレイヤー UI の言語はエントリ脚本（ハブ `script.md`）の言語に従う仕様（name-name #1251）のため、ハブ未訳の間は本文が英語でもプレイヤー UI は日本語のまま（既知の残件。ハブ英訳は後続バッチ）。栞（出典）一覧は、英語 UI でも読了後（英語表示でも日本語の脚本を読み終える）に出るため、`src/i18n/citations.ts` が書名・章節を英語表記にする（書名は英語圏で通用する標準題のみ。著作名でない記述的な項目や、章節を機械的に訳せないものは日本語表記に `(Japanese)` を添える。リンク先は日本語版 Wikipedia のままなので英語表示では `(Japanese Wikipedia)` を添える）。
- クライアントスクリプトの文言は `documentLocale()`（`<html lang>`）で辞書を引く。描画後に作る文言（既読バッジ・完読印・本編の読了題）は ja/en 両方の span で出すので、切替に追従する。既読は slug 単位で言語に依らない。投票（Nostalgic ランキング）の保存キーは言語に関わらず ja の名前のまま。
- 英語の用語: 自由行動 = Free Time（ペルソナ・ダンガンロンパの公式英訳）。業は一律には訳さず、karma は仏教専門語で行為と果報の意が加わるため使わない（Issue #8）。使い分け: **`human condition` は作品全体の説明**（トップの説明・タグライン・About・siteDescription・OGP など、人間の生に共通する条件を指すとき）だけに使い、**業ごとの導線**（索引・住人・読後導線の `By question` / `Choose by question` / `Ask {name} another question` など）は `question` に統一する。個別の題は `I …` の一人称の悩み文。住人は実在の哲学者本人ではなく思想を人格化した存在なので `residents who embody different philosophies` と書く。
- 英語の代名詞（kako-jun 確定）: **せお（Theo）だけが中性**で、せおを指すときは `he` / `she` を使わず、代名詞を避けるか `they` を自然に使う。**それ以外の登場人物（住人8人・ヴィンチアほか）は全員男性**なので `he` / `his` / `him` に統一し、`she` / `her` を使わない。紹介文・題・相談文・UI・栞のどこでも同じ。男性であることの正本は kako-jun の確定事項（せおのみ中性・他は全員男性）。参考: 画像プロンプト（`docs/07_visual/reference/IMAGE_PROMPTS.md`）は adult man が6人（デカリス・ヒュー・カンティア・マキヤ・オウ・ヘグル）で、アリスト・スピノ・ヴィンチアは androgynous 表記、日本語脚本の「男」「彼」の呼称は4人（アリスト・デカリス・マキヤ・スピノ）にしか出ないため、資料だけでは決められない。確定事項が優先。設定資料（`character_bible.md`・`thinkers/*.md`）自体には性別の記述が無い。
- 既知の制約（許容）:
  - `/tea-time/community` の掲示板（Nostalgic BBS）の見出しは Nostalgic 側の保存タイトルで描かれる。保存タイトルは英語を先にした日英併記（`Tea Time Topic Requests / ティータイムのお題を募集`）に更新済み（Nostalgic API の `POST /bbs?action=update` に url・token・title を渡す。url は登録時の `https://theo-hayami.llll-ll.com/tea-time/community`。token はここに書かない）。タイトルは 1 つの保存値でウィジェットは言語別に出せないため併記にした。ウィジェットの `lang` 属性は言語に合わせて切り替える。
  - サーバーが返す HTML は英語（meta description・OGP・JSON-LD、JS なしの読者）。リンクプレビューは常に英語。日本語は CSS で隠されたまま HTML にあるため、検索エンジンが隠しテキストと見なす可能性がある（許容）。
  - 日本語の本文も全ページに入るので HTML は増える（SW のプリキャッシュは約 6.6MB）。

