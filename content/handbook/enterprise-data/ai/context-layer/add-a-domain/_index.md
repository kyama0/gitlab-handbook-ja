---
title: "ドメイン追加ガイド"
description: "エージェント対応テーブルの準備からドメインのテストとマージまで、GitLab AI Context Layer に新しい業務領域を追加する方法"
upstream_path: /handbook/enterprise-data/ai/context-layer/add-a-domain/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-07T04:36:56-06:00"
translated_at: "2026-12-09T12:54:31+00:00"
translator: codex
stale: false
---

## 対象読者 {#who-this-is-for}

このガイドは、自分の業務領域に関する質問に [AI Context Layer](/handbook/enterprise-data/ai/context-layer/) で回答できるようにしたいアナリスト、アナリティクスエンジニア、データサイエンティスト向けです。1 つのドメインは 1 つの業務領域を表し、2 つの部分から成ります。1 つは dbt でそれぞれ独自のエージェント用コンテキストを持つエージェント対応テーブル、もう 1 つは質問をそのテーブルに振り分ける、`snowflake-query-guidance` スキルの短いドメインファイルです。Analytics Engineering チームが analytics リポジトリでスキルを保守し、レビュー時にあなたと一緒に、新しいドメインが既存のドメインと重複していないことを確認します。

ドメインが引き続き `vq_*` ビューを使用している場合は、[`vq_*` ビューからの移行](/handbook/enterprise-data/ai/context-layer/#transition-from-vq_-views)を参照してください。

## 開始前に {#before-you-start}

### 前提条件 {#prerequisites}

1. [analytics リポジトリ](https://gitlab.com/gitlab-data/analytics)に変更をコミットし、MR を開く手段。最新の `master` をローカルにクローンするのが最も簡単です。
1. ドメインのデータに必要なロールでの Snowflake アクセス（[Context Layer のセットアップ](/handbook/enterprise-data/ai/context-layer/setup/#prerequisites)を参照）。
1. analytics リポジトリの dbt モデルと `schema.yml` ファイルに慣れていること。[dbt ガイド](/handbook/enterprise-data/platform/dbt-guide/)を参照してください。

推奨：[エージェントのセットアップ](/handbook/enterprise-data/ai/agent-setup/)に従って Claude Code または OpenCode を設定し、[`contextlayer-setup-assistance`](#using-the-contextlayer-setup-assistance-skill) スキルを利用できるようにします。このスキルは各ステップを効率化しますが、必須ではありません。すべてのファイル形式とルールは [`CONTRIBUTING.md`](https://gitlab.com/gitlab-data/analytics/-/blob/master/marketplace-sync/snowflake-query-guidance/references/CONTRIBUTING.md)と [`TESTING.md`](https://gitlab.com/gitlab-data/analytics/-/blob/master/agents/evals/snowflake_query_guidance/TESTING.md)に記載されているため、手作業でも実施できます。

### アイデアの見つけ方 {#where-to-find-ideas}

ドメインの有力な候補には、通常、次の特徴があります。

1. **繰り返し寄せられる質問。** チームメンバーが、Slack、Issue、またはデータチームへの問い合わせで、その領域について同じ質問をしています。
1. **利用頻度の高いレポート。** その領域の Tableau ダッシュボードが頻繁に使われています。これは需要があることを示し、テスト用の質問と期待される回答の材料になります。
1. **管理されたソース。** データがすでに 1 つの信頼できるテーブルにあるか、1 つに統合できます。
1. **レビューできるオーナー。** ドメインオーナーやパワーユーザーが、テストケースの作成と回答の確認を支援できます。

[データソース一覧](/handbook/enterprise-data/platform/#data-sources)で、すでにウェアハウスにあるデータを確認できます。

## スキルの知識の構成 {#how-the-skills-knowledge-is-organized}

各ファイルは、1 種類の事実を管理します。それぞれの事実を 1 つの適切な場所に置くことで、スキルの正確性を保ち、実行コストを抑えます。この表は、すべての MR のレビュー基準となる作成規約の [`CONTRIBUTING.md`](https://gitlab.com/gitlab-data/analytics/-/blob/master/marketplace-sync/snowflake-query-guidance/references/CONTRIBUTING.md)に従っています。

| ファイル | 場所 | 含める内容 | 含めてはいけない内容 |
|---|---|---|---|
| `SKILL.md` | `marketplace-sync/snowflake-query-guidance/` | ルーティングテーブル、全体のルール、ステップ 4 で `PROD.AGENTS` からコンテキストを読む順序、会計カレンダーや月粒度の日付などのウェアハウス全体の規約 | 単一のテーブルやドメインに固有の情報 |
| `domains/<domain>.md` | `marketplace-sync/snowflake-query-guidance/references/domains/` | オーナー、対象範囲、検証済みクエリ（エージェント対応テーブル）の一覧、語彙、除外事項、曖昧さを解消する質問、テーブルをまたぐルールと結合パターン、対象範囲の不足、ダッシュボード | カラムの情報、フィルター、クエリ例、カーディナリティ、コンテキスト本文のコピー、他のドメインファイルへの参照 |
| モデルの `meta.context` のフロントマター | モデルの `.sql` と同じ場所にある `schema.yml` の該当モデルのエントリ | `summary` は、粒度、このテーブルに振り分ける質問、別のテーブルに振り分ける質問を 1 行で記述します。`keywords` は質問に使われる業務用語とその同義語です | フィルター、ルール、本文に記載済みの情報 |
| モデルの `meta.context` の本文 | 同じエントリのフロントマターの後 | ユースケース、必須フィルターとユーザーの質問に応じたフィルター、キーと結合、内訳と対象範囲のルール、クエリ例。`PROD.AGENTS.TABLE_DETAIL` に公開されます | オーナー、テーブルの選び方、他のテーブルの情報 |
| カラムの `meta.context` | 同じ `schema.yml` の該当カラムのエントリ | カラムを使ってフィルタリング、集計、結合する方法。加法性、大文字と小文字の区別、値の一覧、NULL の可否など。`PROD.AGENTS.COLUMN_DETAIL` に公開されます | 必須フィルター、テーブルをまたぐ結合ルール |
| カラムの `description` | 同じ `schema.yml` の該当カラムのエントリ | 人やカタログに向けたカラムの説明 | クエリの指針。この説明はクエリの仕様ではありません |
| `relationships.md` | `marketplace-sync/snowflake-query-guidance/references/` | キーが特定する対象の正式な定義と曖昧さの解消、キーの連鎖、2 つの粒度から導出できないカーディナリティ | 用語の定義、粒度の再記述、導出可能なカーディナリティ |

エージェントは SQL を作成する前にテーブルのコンテキスト本文をすべて読みますが、カラムのコンテキストを読むのは結合やカラムの扱いのために必要な場合だけです。必須フィルターは本文に記載してください。カラムのコンテキストやドメインファイルに記載したフィルターは、一度も読まれない場合があります。

## ワークフロー {#the-workflow}

まずテーブルをエージェント対応にします。テーブルにコンテキストを追加する前にドメインファイルを書くと、本来はテーブルに記載すべき情報までドメインファイルに抱え込んでしまいます。

```mermaid
flowchart TD
    A["Step 1: Pick or build the tables"] --> B["Step 2: Add meta.context to each table and the columns that need it"]
    B --> B2["Build the model so the context is published to PROD.AGENTS"]
    B2 --> C["Step 3: Write the domain file"]
    C --> D["Step 4: Add the routing row to SKILL.md"]
    D --> E["Step 5: Write test cases and run the eval"]
    E --> F{"Step 6: Does the domain meet the pass bar?"}
    F -->|"Yes"| H["Step 7: Open the MR, review, merge and roll out"]
    F -.->|"No: fix the context, the routing or the cases"| E
```

### ステップ 1：テーブルを選択または構築する {#step-1-pick-or-build-the-tables}

1. ドメインのデータを適切な粒度で保持している既存のデータマートやレポートを選びます。スキーマを問わず、どの dbt モデルもエージェント対応にできるため、ラッパービューは不要です。
1. テーブルがまだ存在しない場合は、まず通常の dbt モデルとして構築します。
1. ドメイン内に同じデータのソースが重複している場合は、先に統合します。統一された 1 つのソースは、重複する複数のテーブルより正確かつ効率的です。
1. `dq_*` ビュー、ワークスペーススキーマ内のビュー、新しい `vq_*` のパススルービューを検証済みクエリとして記載しないでください。このルールの対象はビューだけです。ステップ 2 の Google Analytics テーブルのように、ワークスペーススキーマ内で dbt が構築したテーブルは記載できます。

ドメインを構築するときは、次のクエリでエージェント対応済みのテーブルを一覧表示できます。

```sql
SELECT schema_name, table_name, summary, keywords
FROM PROD.AGENTS.TABLE_CATALOG
ORDER BY schema_name, table_name;
```

### ステップ 2：各テーブルにエージェント用コンテキストを追加する {#step-2-add-agent-context-to-each-table}

モデルの `.sql` と同じ場所にある `schema.yml` の該当モデルのエントリで、`description:` のすぐ下に `config.meta.context` を追加します。YAML のブロックスカラー（`|`）で記述してください。コンテキストはモデルと同じ dbt の MR でリリースします。

コンテキストは、`CONTRIBUTING.md` の次のテンプレートに従います。

```yaml
  - name: <model>
    description: <human description>
    config:
      meta:
        context: |
          ---
          summary: <grain, what routes here, what routes away. Nothing else.>
          keywords: [<term>, <synonym>, <abbreviation>, ...]
          ---
          ## Agent Use Cases              task → filters/columns → valid aggregation. A table when there are many.
          ## Must-apply filters           always applied, or the answer is wrong.
          ## User-query specific filters  what a given breakdown needs. Prefer a named flag over date logic.
          ## Keys and join conditions     key columns, what they identify, nullability, joins to dimensions.
          ## Breakdown & Scope Rules      double-counting traps; ALL/NULL buckets; casing; measures not covered;
                                          data-quality defects with their date window. `###` sub-sections for
                                          large value lists or dated defects.
          ## Example Queries              numbered and runnable: primary use case, secondary, non-obvious comparisons.
```

カラムの説明だけではエージェントが扱いを誤るおそれがある場合に限り、カラムのコンテキストを追加してください。

```yaml
      - name: <column>
        description: <what the column is>
        config:
          meta:
            context: |
              <How to filter, aggregate or join on it. Additive or not. Values and casing.>
```

1. **要約には振り分け先を決める両方の条件を書きます。** このテーブルを使う質問と、別のテーブルを使う質問を 1 行で示します。エージェントは要約だけをもとにテーブルを選びます。
1. **`keywords` はインラインのリストです。** パーサーがフロントマターから読み取るのは `summary` と `keywords` だけです。
1. **`meta` の中で `doc()` を使用しないでください。** dbt v1 のパーサーでエラーになります。コンテキストはその場に直接記述してください。
1. **`description` は人が読む定義として残します。** クエリの指針は説明欄ではなく、コンテキストに記載します。
1. **コンテキストはすべての Snowflake ユーザーに公開されます。** 制限付きスキーマのテーブルでも同じです。記載するのは定義と SQL のパターンだけにし、実際のデータ値や機密性の高いテキストは含めないでください。
1. **書く前に検証します。** テーブル、カラム、粒度に関する記述、フィルターをすべて実際のウェアハウスと照合します。すべてのクエリ例を記載どおりに実行します。検証できないものは事実として述べず、**NEEDS DATA-TEAM INPUT** と記します。
1. **証拠ではなく事実を書きます。** 行数、割合、「verified:」という注記、出典の引用は省きます。会計期間の境界やしきい値など、定義に関わる数値は残します。

次にモデルをビルドし、コンテキストが公開されたことを確認します。

1. **モデルをビルドします。** ビルド時に `publish_agent_context` ポストフックがコンテキストを書き込みます。開発ビルドでは自分の `<USER>_PROD.AGENTS` ビューに、評価用の CI ジョブでは MR のクローンに公開します。`.sql` に変更がなくても、`🏗️🏭build_changes` と評価ジョブは `schema.yml` の `config.meta.context` の変更を検出します。説明の変更など、それ以外の YAML だけの変更では、モデル名を指定してビルドする必要があります。CI の `🔬sqg-eval-auto` は 1 つのジョブでモデルをビルドし、MR のクローンの `<BRANCH>_PROD.AGENTS` にコンテキストを公開して評価を実行します。
1. **公開結果を確認します。** テーブルの要約とキーワードの一覧が `TABLE_CATALOG` に表示され、`AGENT_CONTEXT_DIAGNOSTICS` にはそのテーブルの行がなく、`COLUMN_DETAIL` にはコンテキストを記述したすべてのカラムが載っていることを確認します。
1. **本番環境にはマージ後に反映されます。** MR のマージ後、最初の定期ビルドで本番環境に該当の行が現れます。それまでは、スキルは `PROD` でテーブルのコンテキストを見つけられず、ステップ 4 で停止します。

実例として、[`workspace_marketing/google_analytics_4/schema.yml`](https://gitlab.com/gitlab-data/analytics/-/blob/master/transform/snowflake-dbt/models/workspaces/workspace_marketing/google_analytics_4/schema.yml) の `google_analytics_sessions` と `google_analytics_events` のエントリ、および `web_analytics` のドメインファイルを参照してください。

### ステップ 3：ドメインファイルを書く {#step-3-write-the-domain-file}

`CONTRIBUTING.md` の次のテンプレートから、`marketplace-sync/snowflake-query-guidance/references/domains/<domain>.md` を作成します。セクション名と順序に従い、該当しないセクションは省きます。

```text
---
owners:                         required.
  team: <team name>
  dris:
    - { name: <full name>, gitlab: "@<handle>" }
  slack: "#<channel>"
---
**Scope:** <keyword list the routing row matches>
# <Domain title>                what the domain tracks and answers; one line on its boundary.
## Verified queries             bare list of PROD.SCHEMA.TABLE names (the catalog key).
## Definitions                  | term | means | not to be confused with |
## Not in this domain           subjects people ask here that it can't answer. No destinations.
## Ask before answering         numbered; one per fork the views can't resolve. Bold question, then options.
## Rules this domain forces     what holds between views: join shapes, comparison shape, period anchoring.
## Needs data-team input — do not answer without confirmation
                                optional: coverage gaps; claims no single view can make.
## Dashboards                   optional: | dashboard | description | link |. A fallback, never the answer.
```

1. **フロントマターの `owners:` は必須です。** 担当チーム、1 人以上の DRI、Slack チャンネルを指定します。エージェントは対応に行き詰まったときに、これらの連絡先を案内します。
1. **`**Scope:**` はキーワードのリストで、** 文ではありません。含めるのは肯定的なキーワードだけです。スコープ行に除外事項を記すと、ルーターは除外するはずの対象に一致してしまいます。
1. **`## Verified queries` には `PROD.SCHEMA.TABLE` 名だけを列挙します。** たとえば `PROD.WORKSPACE_MARKETING.GOOGLE_ANALYTICS_SESSIONS` のように大文字を使い、バッククォートは付けません。これは `PROD.AGENTS.TABLE_CATALOG` にあるテーブルの `table_fqn` です。テスト対象のデータベースにかかわらず、常に本番の名前を使ってください。テーブルに関するその他すべての情報は、そのテーブルのコンテキストが正本です。
1. **ユーザーが目にする用語ごとに `## Definitions` に行を追加し**、ドキュメント上の名称と対応付けます。テーブルのコンテキストにしか登場しない用語は、エージェントからはドメインの対象外に見えます。
1. **ドメインファイルに別のドメインファイル名は記載しません。** ルーティングは `SKILL.md` が行います。
1. **2 つのテーブルを結合するクエリは、ドメインファイルにテンプレートとして記載し**、各テーブルのフィルターはプレースホルダーにしておきます。

実例として、[`references/domains/`](https://gitlab.com/gitlab-data/analytics/-/tree/master/marketplace-sync/snowflake-query-guidance/references/domains)の既存ファイルを読んでください。上記のテンプレートに従うファイルを手本にします。

### ステップ 4：ルーティング行を登録する {#step-4-register-the-routing-row}

ドメインファイルは、`SKILL.md` から振り分けられるまでエージェントから見えません。[`SKILL.md`](https://gitlab.com/gitlab-data/analytics/-/blob/master/marketplace-sync/snowflake-query-guidance/SKILL.md)のルーティングテーブルに 1 行追加します。

1. **行のキーワードを、ドメインの `**Scope:**` 行と一致させます。**
1. **最初に衝突を検索します。** キーワードを既存の行と照合して検索します。同じキーワードが 2 行にあると、ルーティングが非決定的になり、どちらのオーナーのテストケースでも検出できません。
1. **大きな分類を表す語より、具体的な用語を優先します。** 大きな分類の語は、より具体的なドメインに属する質問を奪います。
1. **行を編集せずに追加します。** 既存行の編集や範囲の縮小は、他のドメインを壊す原因になります。既存行の変更が必要な場合は、別の MR で行い、スイート全体を実行します（[`SKILL.md` または `relationships.md` の変更](eval-harness.md#changes-to-skillmd-or-relationshipsmd)を参照）。

### ステップ 5：テストケースを書き、評価を実行する {#step-5-write-test-cases-and-run-the-eval}

すべてのドメインは、変更のマージ前に[評価ハーネス](eval-harness.md)で実行するテストケースとともに提供します。良いケースを書くことが品質に最も影響するステップなので、開始前に[テストケースの作成](eval-harness.md#writing-test-cases)を読んでください。

1. ドメインオーナーやパワーユーザーとともに現実的な質問を集めます。複数のオーナーで共同作業する場合は、[テストケーステンプレート](eval-harness.md#convert-the-google-sheet-to-yaml)に基づく Google Sheet が便利です。それ以外の場合は、YAML を直接書きます。
1. `contextlayer-setup-assistance` スキルに、シートを YAML に変換するよう依頼します（リンクを渡します）。ファイルは `agents/evals/snowflake_query_guidance/test_cases/<domain>.yaml` に配置されます。
1. スキルに、自分のドメインのテストケースを実行するよう依頼します。まずルーティングチェックを実行し、次に全件評価を実行します。
1. 自分のドメイン全体と、スコープの重なりが最も近い 2 つのドメインをテストします。その 2 つのドメイン名と選んだ理由を MR の説明に記載します。

スキルを使わない場合は、[ケース YAML スキーマ](eval-harness.md#case-yaml-schema)に従って手作業で YAML を書き、[CI での実行](eval-harness.md#running-in-ci)または[ローカルでの実行](eval-harness.md#running-locally)に従って評価を実行します。[評価ハーネス](eval-harness.md)のページでは、ケースの形式とレポートの読み方を説明しています。

### ステップ 6：合格基準を満たすまでイテレーションする {#step-6-iterate-to-the-pass-bar}

レポートを使って、ルールの不足、曖昧な定義、誤ったファイルへの振り分けなどの問題を特定します。テーブルのコンテキスト、ドメインファイル、またはケースを更新して再実行し、これを繰り返します。ドメインは、次の[合格基準](eval-harness.md#pass-bar)を満たしたら準備完了です。

1. ドメインごとに判定して、実行精度が 80% 以上であること。
1. 想定される拒否を 1 つ含む、少なくとも 5 つのケースがあること。上限はありません。ドメインの複雑さに応じて必要なだけ書きます。
1. 合否判定用の実行では、ケースごとに 3 回実行すること。
1. 全体のスコアが 80% を超えていても、失敗したすべてのケースをレビューして理解していること。

### ステップ 7：MR を開いて展開する {#step-7-open-the-mr-and-roll-out}

1. analytics リポジトリで [`semantic_layer_changes`](https://gitlab.com/gitlab-data/analytics/-/blob/master/.gitlab/merge_request_templates/semantic_layer_changes.md) テンプレートを使って MR を開き、作成者チェックリストを完了します。
1. 新しいドメインのコンテンツを追加する MR には、既存行へのルーティング変更を含めません。これにより、精度の低下をどちらか一方に追跡できます。
1. GitLab Duo のレビュースレッドは、すべて解決するか回答します。Duo は MR を執筆規約とテスト範囲に照らして確認し、別のドメインやテーブルにすでに存在する定義を指摘します。
1. [`CODEOWNERS`](https://gitlab.com/gitlab-data/analytics/-/blob/master/CODEOWNERS)に記載された Semantic Layer コードオーナーから承認を得ます。
1. マージします。スキルはマーケットプレイスへ自動的に同期されるので、2 つ目の MR は不要です。
1. ドメインに合う計画で展開します。
   1. ドメインの精度を共有する説明セッション。
   1. テストケースと独自の質問を使った、パワーユーザーによるテスト。
   1. Data DRI と Business DRI による最終承認。
   1. ユーザー受け入れテストのチェックリスト。

## `contextlayer-setup-assistance` スキルの使用 {#using-the-contextlayer-setup-assistance-skill}

[`contextlayer-setup-assistance`](https://gitlab.com/gitlab-data/analytics/-/blob/master/agents/evals/contextlayer-setup-assistance/SKILL.md) スキルは、Claude Code または OpenCode から各ステップを案内します。analytics リポジトリでエージェントを起動し、`/contextlayer-setup-assistance` に続けて希望する内容を入力するか、自然な言葉でタスクを説明します。

| タスク | プロンプトの例 | 実行内容 |
|---|---|---|
| 新しいドメインのひな型を作成する | `/contextlayer-setup-assistance get started <domain>`、または「新しいドメインガイドの作成を手伝って」 | テンプレートのすべてのセクションと、各セクションの下に短いコメントを含むドメインファイルを作成し、`SKILL.md` のルーティングテーブルに目印を入れます。次に `PROD.SCHEMA.TABLE` 形式でテーブル名を尋ね、各モデルの `schema.yml` のエントリに `config.meta.context` のひな型を、指定したカラムにはカラムのコンテキストのひな型を作成します |
| 事実の配置をレビューする | `/contextlayer-setup-assistance review my docs for <domain>`、または「私のドメインでは、すべて適切なファイルに配置されていますか？」 | ファイルと場所、構造、コンテンツの配置、ケース、実行結果を 1 つずつチェックします。合格、失敗、警告を番号付きの表で返します |
| 文体をレビューする | `/contextlayer-setup-assistance review writing style for <domain>`、または `/contextlayer-setup-assistance review writing style for semantic for <SCHEMA.TABLE>` | 執筆ルールに違反する箇所だけをルール別に報告し、P0（重大）〜 P3（体裁上）の優先度を付けます。各行へのリンクと、そのまま貼り付けられる簡潔な修正文も示します |
| 情報の記載場所を尋ねる | `/contextlayer-setup-assistance where should I document <fact>?`、または「必須フィルターはドメインファイルとテーブルのコンテキストのどちらに書けばよいですか？」 | その情報を記載するファイルとセクション、および他の場所に記載してはいけない内容を示します |
| SME の Google Sheet をテストケースに変換する | `/contextlayer-setup-assistance <Google Sheet URL> <domain>`、または「このシートから私のドメイン用のテストケースを作成してください」 | シートを読み、そのドメインだけの `test_cases/<domain>.yaml` を作成して検証します |
| 評価を実行する | `/contextlayer-setup-assistance run <domain>`、または「私のドメインのスモークテストを行ってください」 | 環境を確認し、ルーティングチェックとスモークケースを実行してコストを示した後、全件評価を実行して結果を報告します |

スキルが行わないこと：

1. スキルは事実を記述しません。プレースホルダーを含むひな型を作成するため、MR のマージ前にすべてのプレースホルダーを埋めてください。
1. スキルは確認なしで dbt を実行しません。Claude にモデルのビルドを依頼するか、自分の開発データベースで `dbt build --select <model>` を実行してください。このビルドと、それに続く `TABLE_CATALOG` の確認でテストします。
1. レビュー指摘を独断で反映しません。どの指摘を反映するか指定した後にのみ編集します。
1. 評価ハーネス、その `config.yaml`、`pyproject.toml`、他のドメインのテストケースは決して編集しません。実行に設定変更が必要な場合は、変更すべき内容を伝えます。

## 記述ガイダンスと得られた教訓 {#writing-guidance-and-lessons-learned}

1. **ドメインファイルをできるだけ小さく保ちます。** 各行を精査し、削除すると結果が変わるかを考えます。SQL と回答が変わらなければ、その行を削除します。コンテキストを減らすと、ドメインの合格率が改善した実績があります。
1. **テーブルの詳細はテーブルのコンテキストに記載します。** 粒度、フィルター、カラムの動作、クエリ例はモデルの `meta.context` に記載し、モデルに合わせて更新します。
1. **統一されたデータソースを優先します。** 対象ごとに 1 つのテーブルを使う方が、重複する複数のテーブルより正確かつ効率的です。
1. **定義は適切な場所に記載します。** ビジネス上の定義はドメインファイルに、技術的な定義はテーブルのコンテキストに記載します。
1. **モデルがすでに知っていることは教えません。** Google Analytics データのような一般的な概念はすでに理解しています。GitLab のデータで特有な点と、GitLab がそれをどう測定するかを記述します。
1. **トークンの予算を守ります。** テーブルに関する質問に答えるたびにコンテキスト本文をすべて読むため、どの行もクエリのたびにトークンを消費します。コンテキスト本文が約 1,500 語、またはドメインファイルが約 1,000 語を超える場合は、その旨を明示し、MR に理由を記載してください。
1. **エージェントが書いたものを読みます。** AI を使ってドメインファイルの草案を作った場合は、MR を開く前にすべての行を自分で読み、簡潔になるよう編集します。
1. **1 つの事実の記載場所は 1 か所だけにします。** 用語を追加する前に、ドメインファイルと `meta.context` ブロックで検索してください。2 つのドメインが同じ用語を異なる意味で定義しても、他の方法では検出できません。

## MR の例 {#example-mrs}

| MR | 内容 |
|---|---|
| [analytics!15073](https://gitlab.com/gitlab-data/analytics/-/merge_requests/15073) | 消費データとウェブ分析のテーブルへの `meta.context` の追加 |
| [analytics!14284](https://gitlab.com/gitlab-data/analytics/-/merge_requests/14284) | エージェント対応テーブル導入前の新規ドメイン追加例。ドメインファイルとテストケースは現在も参考になります。テーブルは `vq_*` ビューを使わず、ステップ 2 に従って構築してください |
| [analytics!14392](https://gitlab.com/gitlab-data/analytics/-/merge_requests/14392) | スキルの Markdown のみの変更：2 つのドメインファイルへの新しいセクションと、`SKILL.md` への新しいルールの追加 |
| [analytics!14589](https://gitlab.com/gitlab-data/analytics/-/merge_requests/14589) | ビューのドキュメント変更をテストするデモ（マージせずクローズ） |

## トレーニングの録画 {#training-recording}

2026 年 10 月に録画されたトレーニングセッション [GitLab の Context Layer への新しいドメインの追加](https://youtu.be/vhtuoUGoq2c)では、Context Layer、`contextlayer-setup-assistance` スキルによるドメイン追加、評価ハーネスについて説明しています。録画内のコマンドやパスは、録画後に変わっている可能性があります。異なる場合は、このガイドと analytics リポジトリに従ってください。
