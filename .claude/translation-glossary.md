# 翻訳用語集 (Translation Glossary)

GitLab Handbook 日本語訳の **唯一の用語集**。Codex の `.codex/agents/translator.toml` / `.codex/agents/translation-reviewer.toml` と、Claude Code の `.claude/agents/translator.md` / `.claude/agents/translation-reviewer.md` から参照され、翻訳・レビュー双方で同じ用語選択になることを保証する。

このファイルは **生きたドキュメント** であり、翻訳・レビュー作業で新しい訳ぶれや判断が発生するたびに追記・更新する。更新方法は末尾の「メンテナンス」を参照。

---

## 1. 基本方針

- 原文の Markdown 構造、コードブロック、Hugo ショートコード (`{{< ... >}}` / `{{% ... %}}`) は **原文と完全に同じ形のまま** 保持する。HTML への展開は禁止。
- 一人称は話者に合わせる。個人の `I / me / my` は「私」、組織やチームの `we / us / our` は「私たち」を基本とする。個人 README や引用の中でも単数と複数を区別し、誰を指すか明らかなら主語や所有格を省く。
- 本文は「です・ます」調、操作手順は「〜します」「〜してください」を基本とする。引用や個人 README は第 8 章も参照。
- 固有名詞・製品名・サービス名・部門名はすべて **英語のまま**。
- 翻訳ファイルの frontmatter は `title` と `description` のみ翻訳し、その他のキーは原文のまま保持する。
- 原文にない内容を持ち込んだり、原文のニュアンスを薄めたり強めたりしない。意訳は「同じことを自然な日本語で言い直す」こと。

## 2. 固有名詞（英語のまま）

製品・サービス・社名・部署・ロールなど。**原文表記を保持**し、日本語の助詞との間に半角スペースを 1 つ入れる（例: `GitLab の`）。

| 種別 | 例 |
| --- | --- |
| プロダクト・社名 | GitLab, Slack, Salesforce, NetSuite, Workday, Okta, Snowplow, Tableau, Coupa, Zip, Zuora, Workato, Navan, Glean, Boardvantage, DocuSign |
| GitLab 用語 | DRI, MR/PR, CI/CD, OKR, MVC, GitLab.com, Issue（第 3 章参照）。画面上のラベルをそのまま示す場合は Merge Request, Epic なども原文表記 |
| 役職・組織名 | Corporate Development, Corporate Development Champion, Corporate Development Deal Process Manager, Product Champion, Engineering Champion, Director of Legal, CLO, CFO, CEO, CPO, CTO, CRO, VP of People-Ops, Sr. Director (Corporate Development), Manager of One |
| フレームワーク | ITIL, SOX, SOC, WCAG, FIRE (Financial Independence, Retire Early), GAAP |
| 略語・ID | EULA, TOS, T&C, NDA, ARR, MRR, SKU, SLA, ETA, AOP, EBA, ERG, TMRG, IRP, BCP, OAuth, MNDA |

**ガイドライン:**
- 「コーポレート・デベロップメント」「プロダクトチャンピオン」「エンジニアリングチャンピオン」のように **固有部署名・ロール名をカタカナ化しない**。
- 略語に和訳の補足を付けたいときは初出時のみ括弧書きで補う（例: `FIRE（経済的自立・早期退職）`）。

## 3. 一般用語（指定訳）

前後の文、操作対象、リンク先を確認して語義を決める。同じ意味の用語は下表に統一する。大文字・小文字だけで判定しない。複合語（`feature flag` など）を先に確認する。

| 原文 | 訳語 | 備考 |
| --- | --- | --- |
| iteration | イテレーション | GitLab のバリューや開発サイクル。一般的な反復動作なら「繰り返し」、改善を繰り返す文脈なら「改善を重ねる」など |
| handbook | ハンドブック | カタカナ。`Handbook` も同じ |
| merge request | マージリクエスト | 文中。`MR` は英語のまま |
| issue | Issue | GitLab で作成・割り当て・クローズする対象。一般名詞は「問題」「課題」「相談事項」など |
| pipeline | パイプライン | CI/CD の場合。営業や採用では「商談の進捗」「候補者群」など、何を管理しているかで判断 |
| stage | ステージ | CI/CD の場合。正式な組織名は英語を保ち、一般的な工程は「段階」など |
| slack | Slack | サービス名の場合。日程や工数の余裕を指す場合は「余裕」「余力」など |
| epic | エピック | カタカナ |
| team member | チームメンバー | カタカナ |
| all-remote | オールリモート | 「完全リモート」「リモートオンリー」は不可 |
| feature | 機能 | 「フィーチャー」は不可（FX/SaaS 文脈の慣用は除く） |
| feature flag | フィーチャーフラグ | `feature → 機能` の例外。業界標準訳語で handbook 全体で既に定着 |
| Separation of Duty | 職務分掌 | 「職務分離」は不可（会計監査用語） |
| hosted (リポジトリ種別) | ホスト型 | Artifact Registry のリポジトリ種別 hosted/virtual/remote の訳語統一。旧称 local も同じく「ホスト型」。種別以外の local（enforced locally など）は「ローカル」のまま |
| material effect | 大きな影響 / 重要な影響 | 「物質的な影響」は不可（法務・財務文脈） |
| force multiplier | フォース・マルチプライヤー（成果を何倍にも増幅させる存在） | 初出時に補足、以降は単に「フォース・マルチプライヤー」可 |
| cost to serve | 提供コスト（cost to serve） | 初出時に英語併記推奨 |
| say-do ratio | say-do ratio（言ったことを必ずやる比率） | 英語表記＋補足 |
| true-up | トゥルーアップ | 会計・契約用語 |
| back payment | 事後支払い（バックペイメント） | true-up 文脈 |
| chore (the chore from work など) | 「やらされ感」 | 直訳「苦労感」「雑用感」は避ける |
| contrarian | 天邪鬼 / 反論ありき | 「反骨精神」では意味がずれる |
| Listed name (UI 文脈) | 掲載する〜の名称 | 「リスト名」は不自然 |
| acquired team | 被買収チーム | 「買収チーム」は買収する側を指すので誤り |
| Tech Stack (システム名) | Tech Stack | 部署で言う場合は英語のまま、「テックスタック」は避ける |
| Day 1 | Day 1 | 日付ニュアンスのまま |
| onboarding | オンボーディング | カタカナ |
| dogfooding | ドッグフーディング | カタカナ |

## 4. 文体・助詞

- 段落全体の意味をつかんでから、日本語の読者が一読して理解できる語順に組み替える。同一段落内では文の分割・統合ができる。段落、リスト項目、表のセルをまたいで情報を移さない。
- 慣用句や比喩は文脈上の意味と語気を伝える。不要なカタカナ語を避け、重複する主語や所有格を省く。行為者、対象、因果関係は変えない。
- 「〜することができる」は冗長。可能な限り「〜できる」に短縮。
- 「〜というもの」「〜において」「〜に関して」「〜に対して」は削れるなら削る。
- 「彼」「彼女」「男性/女性」など、原文がジェンダーニュートラル（they, team member）なときに性別を限定する語を使わない。

### 段落の訳し方と読み返し方

- **話題と動作主を見分ける。** 前の文で紹介した対象を話題として受けるときは「は」、新たに起きたことを述べるときは「が」が使える。途中で動作主が変わるときは名前や役割を示す。英語の受動態で動作主が不明なら、訳でも推測で補わない。
- **読者と用途に合わせて品詞を選ぶ。** 手順を初めて読む人には「設定を変更します」と動詞で操作を示す。「設定の変更」は見出しに使える。名詞が連なって動作主や対象がわかりにくいときは「誰が何をするか」を文にする。頻度は「〜することが多い」のように述語でも表せる。同じ役割の表現は形をそろえると、「設定を変更し、結果を確認する」のように並列関係が伝わる。
- **無生物主語と動詞の関係を読む。** 主語が手段や条件を表すときは、日本語ではその関係を直接示せる（`The handbook enables you to …` → 「ハンドブックがあれば〜できます」）。システムが実際に行う処理には「GitLab が通知を送信します」のように主体を残す。
- **修飾語を係り先の近くに置く。** 条件や時を表す句がどの操作にかかるか、`only` が誰を、または何を限定するかを確かめる。たとえば `Only the DRI can approve requests submitted after the deadline.` は「期限後に提出された申請を承認できるのは、DRI だけです」。期限がかかるのは申請の提出だとわかる。二通りに読めるときは、語順を変えるか、読点や文の区切りで係り先を示す。
- **出来事の順序と文のつながりを保つ。** 手順は同じ項目の中で実行順に書くと追いやすい。`it` や `this` は前の文までさかのぼって指すものを確かめる。「これ」では読者が迷う場合は、対応する名称や動作を繰り返す。目的と結果を区別し、接続詞で因果や対比を示すのは、前後の原文からその関係を確認できる場合に限る。

たとえば `If a job fails, open an Issue and assign it to the DRI. Retry the job after the DRI closes the Issue.` は「ジョブが失敗したら、Issue を作成して DRI に割り当てます。DRI がその Issue をクローズしてから、ジョブを再実行します」と訳せる。訳文だけで、誰が何をクローズし、いつジョブを再実行するかをたどれるか確かめる。

### 業務手順・規定の読み方

実行者、承認者、適用対象、条件・例外、否定の範囲を文ごとに確かめる。期限と期間を区別し、起算日、営業日と暦日、タイムゾーン、数値、単位、割合、金額を変えない。

| 原文 | 文脈に応じた訳し分け |
| --- | --- |
| must / required | 義務は「〜する必要があります」「必須です」 |
| should | 推奨は「〜することをお勧めします」「〜するのが望ましいです」。予測は「〜するはずです」 |
| may | 許可は「〜しても構いません」、可能性は「〜する場合があります」 |
| must not / should not | 禁止は「〜してはいけません」、控えることの推奨は「〜を避けることをお勧めします」 |
| unless / only if | 例外は「〜の場合を除き」、必要条件は「〜の場合に限り」 |

## 5. タイポグラフィ・記号

- 句読点は **「。」「、」** に統一。「.」「,」は混入させない。
- 英数字・記号は **半角**、日本語の括弧は `（）`、英語の括弧は `()` を使い分ける。
- **英数字と日本語の間に半角スペースを 1 つ入れる**（例: `GitLab の`, `Issue として`, `2 時間`, `12 名のユーザー`, `5 営業日`）。
  - 数字＋助数詞の場合も同様（`10 人`, `30 分`, `6 〜 9 ヶ月`）。ただし `100%`, `5G` のように数字＋記号は密着。
- 箇条書きの語尾は、項目内で揃える（「〜する」「〜する。」「〜すること」「体言止め」のいずれかに統一）。
- 太字・斜体・コード周りの空白は原文を踏襲。
- リンク末尾と続く助詞の間に空白を入れない: `[こちら](url)を参照` （`[こちら](url) を参照` ではない）。

## 6. Markdown / Hugo の扱い

- 見出しに付いた Hugo のカスタムアンカー (`## 見出し {#custom-id}`) は **必ず保持**。
- 原文で自動生成される見出し ID も、同じページや他ページから参照されていれば保持する。翻訳で ID が変わる場合は、原文の Hugo 出力で確認した ID を訳文の見出しに明示する（`## 関連リソース {#related-resources}`）。同名見出しの連番も照合し、既存リンクや明示 ID を書き換えない。原文から壊れているリンクは補修しない。
- リスト記法は原文と一致させる（`+1.` のような原文 typo もそのまま保持。「Markdown 構造は原文と完全に同じ形のまま」の原則）。
- ショートコード属性 (`{{% alert color="info" %}}`, `{{% panel header="..." header-bg="danger" %}}` 等) は **全パラメータ保持**。属性が欠落していたら upstream から復元する。
- `panel` の `header`、`details` の `summary`、`alert` の `title` など読者向けの文言は翻訳し、既訳を英語に戻さない。`header-bg`、`color`、パス、識別子、引用符など構文や動作に関わる部分は保持する。
- 既訳の `<!-- include omitted: ... -->` は、対応する `assets/includes/` の日本語版を確認できた場合に限り呼び出しに戻す。英語だけの間はコメントを維持し、新たな省略を勝手に作らない。
- 翻訳側で `{{% panel %}}` などを HTML `<div>` ブロックに展開しない。すでに展開されているものは upstream を見て shortcode 表記に戻す。
- `<i class="fas fa-..." id="..."></i>` のアイコン HTML、`<link rel="stylesheet" ...>` の CSS 参照行も原文どおり保持。
- リンクの URL は書き換えない。`/handbook/...` 形式の絶対パスに置き換えたり、相対パスを絶対化したりしない。
- 画像 `![alt](src)` の src は変更しない。alt テキストは訳す。

## 7. frontmatter

翻訳側に常に追加するキー:

- `upstream_path` — `handbook.gitlab.com` 上の URL（ファイルパスではない）
- `upstream_sha` — 翻訳時の upstream submodule HEAD のコミット SHA
- `lastmod` — `upstream_sha` 時点で原文を最後に変更した upstream コミットの ISO 8601 タイムスタンプ
- `translated_at` — 翻訳実施日時 (ISO 8601)
- `translator` — 初訳者。新規作成時は Codex なら `codex`、Claude Code なら `claude`。既訳の更新では元の値を保持する。今回の翻訳モデルは manifest の `model` に記録する。
- `stale` — `true` / `false`（manifest 判定に従う）

原文 frontmatter にあった以下は **必ず保持**: `cascade`, `menu`, `weight`, `canonical_path`, `linkTitle`, `manualLinkRelref`, `no_list`, `aliases`, `job`（個人 README）。

## 8. 引用文・トーン

- `>` で始まる人物発言などの引用は、話者の口調・語気をできる限り保つ（過度にフォーマルに整えない）。
- 個人 README は本人の語り口を反映する。「〜だよ」「〜ですよ」など、原文のカジュアルさを必要に応じて再現してよい。

## 9. よくある誤訳と回避

| 原文 | NG 訳 | OK 訳 | 注意点 |
| --- | --- | --- | --- |
| About me | 私たちについて | 私について | 同じ README 内の `we` はチームを指すことがある |
| the full context of the issue | Issue の全体的なコンテキスト | 相談内容の背景 | Legal チームへの相談の文脈。`open an issue` は「Issue を作成する」 |
| taking chances and planning aspirationally | チャンスを取り、野心的に計画する | リスクを取り、高い目標を掲げて計画を立てる | 目標と実現可能性を論じる文脈 |
| you should get a notification | 通知を受け取ることをお勧めします | 通知が届くはずです | シフト開始時のシステムの動作予測 |
| Newark, Delaware (the first state) | ニュージャージー州のデラウェア州（最初の州）のニューアーク | デラウェア州（合衆国で最初の州）のニューアーク | "the first state" は Delaware の通称。Newark は DE / NJ 双方にあるが、原文の `, Delaware` で DE と確定 |
| Director of Legal, Corporate | Director of Legal、Corporate、または〜 | Director of Legal, Corporate または〜 | カンマで 2 つの役職に分けず、1 つの役職名として扱う |
| Main POC for acquired team | 買収チームの主要 POC | 被買収チームの主要 POC | acquired team = 被買収側のチーム |
| support those processes and the back-office teams | プロセス、およびこれらのプロセスをサポートするバックオフィスチームを支援する | プロセスと、これらのプロセスを支えるバックオフィスチームを支援する | `support` が取る 2 つの目的語を入れ子にしない |
| `+1.` (Markdown リスト) | `1.` に修正 | `+1.` のまま | 原文 typo もそのまま保持する（Markdown 構造の原則） |

## 10. メンテナンス

このファイルは翻訳・レビュー作業で **継続的に追記** する。以下のいずれかが発生したら更新を検討:

1. **翻訳・レビューで新しい訳ぶれを発見** したとき → 対応する「3. 一般用語」または「9. よくある誤訳」エントリを追加。
2. **CodeRabbit / 先生から指摘** を受けて訳語を変更したとき → 該当エントリを修正、または新規追加。
3. **新しい固有名詞・部署名** が登場したとき → 「2. 固有名詞」に追加。
4. **タイポグラフィ・記号の方針** に新しい判断が必要になったとき → 「5. タイポグラフィ・記号」に追加。

更新時は以下を守ること:

- 用語集の変更は **独立した PR / コミット** にする（翻訳変更とは分けて、変更履歴を追いやすくする）。
- 変更理由を簡潔にコミットメッセージに記す（例: `glossary: add "force multiplier" entry (from PR #334 review)`）。
- 既存翻訳に影響する変更（既存訳語の置き換え）は、リポジトリ全体への影響を `rg` で確認し、必要なら追従 PR を作る。

`.codex/agents/*.toml` と `.claude/agents/*.md` はこのファイルを参照するように設計されているので、エージェントの動作を変えたい場合もまずこのファイルを更新する。
