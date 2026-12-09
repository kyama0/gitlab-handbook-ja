---
title: "AI Context Layer"
description: "GitLab AI Context Layer の概要、仕組み、チームによる利用と貢献の方法"
upstream_path: /handbook/enterprise-data/ai/context-layer/
upstream_sha: "982569992c58eace82982b05ee3aac29f5d47962"
lastmod: "2026-12-07T04:36:56-06:00"
translated_at: "2026-12-09T12:54:31+00:00"
translator: codex
stale: false
---

## 目的 {#purpose}

AI Context Layer により、チームメンバーは Claude や OpenCode などの AI ツールから自然言語でビジネス上の質問をし、ガバナンスの適用された GitLab データに基づく回答を得られます。

汎用モデルは、GitLab の会計カレンダー、指標の管理された定義を格納するテーブル、クエリに必須のフィルターを知りません。その文脈がなければ推測に頼り、自信に満ちた誤答は回答がないことよりも悪い結果をもたらします。AI Context Layer は、ガバナンスの適用された GitLab 固有の文脈をモデルに与え、適切なデータを見つけて正しい方法でクエリを実行できるようにします。

Context Layer は、[AI ビジョンと戦略](/handbook/enterprise-data/ai/ai-vision-and-strategy/)の原則に従います。AI は実現手段であり、データ品質とデータ基盤が最優先です。すべてのドメインは認定済みデータに基づいて構築し、dbt で文書化して、リリース前にテストします。

## 仕組み {#how-it-works}

### 構成要素 {#components}

Context Layer には、エージェントとともに読み込む 2 つの構成要素があります。

1. **`snowflake-query-guidance` スキル。** GitLab データの意味と格納場所を説明する Markdown ファイル群です。このスキルは、何を扱うか、なぜそうするかをモデルに伝えます。
   1. `SKILL.md` は、スキルの実行時に毎回読み込みます。ルーティングテーブル、すべてのクエリを制約するルール、会計カレンダーなどの GitLab 全体の規約を格納します。
   1. `references/domains/<domain>.md` は、1 つのビジネス領域を格納します。モデルは、質問に必要なドメインだけを読み込みます。[利用可能なドメイン](#available-domains)を参照してください。
   1. `references/relationships.md` は、標準のキーと結合経路を格納します。モデルは、テーブルをまたぐ質問のときだけ読み込みます。
   1. `references/CONTRIBUTING.md` は、貢献者向けの執筆規約です。モデルはクエリの実行時には使用しません。
1. **Snowflake 接続とエージェント用コンテキスト。** Claude は Claude Snowflake コネクターを、OpenCode は Snowflake CLI を使用します。どちらもあなた自身の Snowflake ロールで、あなたに代わってクエリを実行します。各ドメインには、検証済みクエリとして、エージェントが問い合わせる対象の管理されたテーブルが列挙されています。各テーブルのコンテキストには、データの粒度、必須フィルター、具体的なクエリ例を記述します。ドメインのオーナーは、dbt の `schema.yml` の該当テーブルのエントリに `meta.context` ブロックとしてコンテキストを記述します。dbt はテーブルをビルドするたびにこれを `PROD.AGENTS` のビューに公開します。コンテキストに含まれるテスト済みの例から、モデルは正しい回答を得る方法を学びます。

> **注：** Context Layer は `vq_*` ビューからエージェント対応テーブルに移行中です。一部のドメインでは引き続き `vq_*` ビューを使用しています。[`vq_*` ビューからの移行](#transition-from-vq_-views)を参照してください。

スキルの唯一の情報源は [analytics リポジトリ](https://gitlab.com/gitlab-data/analytics/-/tree/master/marketplace-sync/snowflake-query-guidance)です。[`gitlab-com/marketplace`](https://gitlab.com/gitlab-com/marketplace) リポジトリへ自動的に同期するため、すべての変更は analytics リポジトリで行い、marketplace 側のコピーを編集しないでください。

```mermaid
flowchart LR
    U["Claude Desktop or OpenCode"] --> S["snowflake-query-guidance skill<br/>SKILL.md, domain files, relationships.md"]
    S --> M["Claude Snowflake connector<br/>or Snowflake CLI"]
    M -->|"1. read the context"| A["PROD.AGENTS views<br/>table_catalog, table_detail, column_detail"]
    M -->|"2. query the data"| T["Agent-ready tables<br/>in their own schemas"]
    D["meta.context in the table's<br/>dbt schema.yml"] -->|"post-hook publishes it on every build"| A
```

### 実行時の流れ {#runtime-flow}

1. チームメンバーが質問します。
1. エージェントがスキルを読み込み、GitLab 全体の規約を適用します。
1. エージェントは、ルーティングテーブルとドメインの `**Scope:**` 行を使い、質問をちょうど 1 つのドメインに振り分けます。適合するドメインがない場合は停止し、質問が文書化されたドメインの範囲外であることを伝え、対象ドメインを列挙します。ウェアハウスを探索することはありません。
1. エージェントは、ドメインに記載されているすべての検証済みクエリについて、1 行の要約を `PROD.AGENTS.TABLE_CATALOG` から読み取ります。
1. エージェントは、選んだ 1 つのテーブルのコンテキスト全文を `PROD.AGENTS.TABLE_DETAIL` から読み取ります。記載されたテーブルにコンテキストがない場合は、カラム名やサンプル行から推測せず、その旨を伝えます。
1. エージェントは、通常はテーブルのクエリ例の 1 つを調整して、そのテーブルに対する SQL を作成し、Snowflake 接続を通じて実行します。
1. エージェントは回答を返し、各数値の対象期間を明示します。

このスキルでは、現在のセッションでコンテキスト全文を読んでいないテーブルに対して SQL を作成することを禁止しています。コンテキストには必須フィルターが記載されており、読み飛ばすと誤答の原因になります。`SKILL.md` で指定する読み取りは次のとおりです。

```sql
SELECT table_fqn, summary FROM PROD.AGENTS.TABLE_CATALOG
WHERE table_fqn IN ('PROD.SCHEMA_A.TABLE_A', 'PROD.SCHEMA_B.TABLE_B');

SELECT physical_fqn, body_md FROM PROD.AGENTS.TABLE_DETAIL
WHERE table_fqn = 'PROD.SCHEMA_A.TABLE_A';
```

どの読み取りでも、ドメインファイルに記載された名前で絞り込みます。スキルがこのフィルターなしで `PROD.AGENTS` を読み取ることはありません。カタログを見て回るのは、Context Layer が不要にするはずのウェアハウスの探索に当たるためです。

```mermaid
flowchart TD
    A["Ask a question"] --> B["Load the snowflake-query-guidance skill"]
    B --> C{"Does one domain cover it?"}
    C -->|"No"| X["Stop and name the covered domains"]
    C -->|"Yes"| D["Read the summaries of the domain's tables<br/>from TABLE_CATALOG"]
    D --> E["Read the full context of the chosen table<br/>from TABLE_DETAIL"]
    E --> F["Write SQL on the table, or adapt an example query"]
    F --> G["Run it through the Snowflake connection"]
    G --> H["Return the answer and its period"]
```

### コンテキストを dbt に記述する理由 {#why-context-lives-in-dbt}

テーブルとカラムの詳細は、スキルファイルではなく、各テーブルのコンテキストに記載します。このコンテキストは dbt でモデルと一緒に管理します。

1. **段階的な情報開示。** モデルは各候補の 1 行の要約を読み、必要なテーブルを 1 つ選んで、そのコンテキストだけを全文読みます。すべてのテーブルのドキュメントを最初に読み込むと、コンテキストウィンドウが埋まり、トークンのコストが増えます。また、コンテキストが長くなるほどモデルの性能が低下するため、精度も落ちます。
1. **変換層と一緒にバージョン管理。** コンテキストはテーブルの `schema.yml` に記述し、テーブルのビルド時に公開します。変更は MR でレビューとテストを行い、説明対象のモデルとともにリリースします。
1. **保守する場所を 1 つに集約。** ドメインファイルは短く保ち、GitLab でその業務領域がどのように機能するかを説明します。データモデルとともに変わるテーブルの情報は、そのテーブルにだけ記載します。同期を保つためのラッパービューは不要です。
1. **技術的な文脈をデータとして扱います。** 物理的な製品が説明書なしでは完成しないのと同様に、データを正しくクエリし、結果を解釈するために必要な情報は、変換自体の一部です。

### アクセスとセキュリティ {#access-and-security}

1. **Snowflake のアクセス権が必要です。** [Lumos](/handbook/security/corporate/systems/lumos/ar/)から申請し、**Analyst** ロールを選んでください。[SAFE](/handbook/enterprise-data/platform/safe-data/) データが必要な場合は **Analyst Safe** を選びます。Analyst Safe を使用すると、[指定インサイダー](/handbook/legal/publiccompanyresources/#designated-insiders)になります。
1. **データへのアクセスは Snowflake ロールが制御します。** スキル自体はアクセス権を付与しません。各テーブルには所属スキーマの権限が適用されるため、`RESTRICTED_SAFE_*` スキーマのテーブルを読めるのは、すでにアクセス権のあるロールだけです。Snowflake の権限が Context Layer にも適用されます。
1. **コンテキスト自体はすべての Snowflake ユーザーに公開されます。** `PROD.AGENTS` には、制限付きのものを含むすべてのエージェント対応テーブルが列挙されます。コンテキストには定義と SQL のパターンだけを記載し、実際のデータ値や機密性の高いテキストは含めません。
1. **行レベルのセキュリティはデータ側で実装します。** 行レベルのセキュリティが必要なドメインでは、ドメインに記載されたテーブルに組み込みます。スキル自体は行をフィルタリングしたり、結果をあなたのアカウントの範囲に限定したりしません。
1. **アクセス権がない場合はその旨を伝え、回避策は取りません。** 使用中のロールにテーブルへのアクセス権がない場合、エージェントはその旨を伝え、Lumos を案内します。別のオブジェクトで再試行することはありません。

## `vq_*` ビューからの移行 {#transition-from-vq_-views}

> このセクションでは、`vq_*` ビューからエージェント対応テーブルへの移行について説明します。すべての `vq_*` ビューを移行したら削除してください。

以前は、各ドメインでソーステーブルごとに薄い `vq_*` ビューを `PROD.SEMANTIC` または `PROD.RESTRICTED_SAFE_SEMANTIC` に作成していました。説明は `semantic.md` のドキュメントブロックに記述し、dbt がその内容を Snowflake のビューコメントとして保存していました。エージェントはそのコメントを `INFORMATION_SCHEMA` から読み取っていました。このラッパービューには、各テーブルについて別のオブジェクトとドキュメントのコピーを管理する負担だけがありました。エージェント対応テーブルの設計については [analytics#29096](https://gitlab.com/gitlab-data/analytics/-/work_items/29096) を参照してください。

| | 移行前：`vq_*` ビュー | 現在：エージェント対応テーブル |
|---|---|---|
| 作成するもの | `vq_*` ビューと、`semantic.md` 内の `{% docs %}` ブロック | `schema.yml` の該当テーブルのエントリにある `meta.context` ブロック |
| エージェントの読み取り先 | `INFORMATION_SCHEMA` にあるビューのコメント | `PROD.AGENTS.TABLE_CATALOG` と `TABLE_DETAIL` |
| ドメインファイルに記載する名前 | `PROD.SEMANTIC.VQ_<NAME>` | `PROD.<SCHEMA>.<TABLE>` |

移行中は次の点に留意してください。

1. **どちらの形式も動作します。** スキルは一覧にあるテーブルごとにまず `TABLE_CATALOG` を確認し、未移行のドメインではビューのコメントを参照します。評価ハーネスは両方を採点し、テストケースでは引き続き `vq_<name>` 形式でビューを指定できます。
1. **新しい `vq_*` ビューは作成しないでください。** 新しいドメインやテーブルには `meta.context` を使います。[ドメイン追加ガイド](/handbook/enterprise-data/ai/context-layer/add-a-domain/)を参照してください。
1. **`vq_*` ビューを手作業で移行しないでください。** [analytics!15073](https://gitlab.com/gitlab-data/analytics/-/merge_requests/15073) で消費データとウェブ分析のドメインを移行し、[analytics!15078](https://gitlab.com/gitlab-data/analytics/-/merge_requests/15078) でさらに移行を進めます。これらがマージされたら、残りのビューは `contextlayer-setup-assistance` スキルに移行を依頼してください。たとえば、`/contextlayer-setup-assistance convert vq_<name> to an agent-ready table` と入力します。
1. **古いビューは別途削除します。** dbt でビューの定義を削除しても Snowflake のビューは削除されないため、各移行 MR で削除用の Data Engineering の Issue を作成します。

残っている `vq_*` ビューは次のクエリで一覧表示できます。

```sql
SELECT table_schema, table_name, TRIM(SPLIT_PART(comment, '---', 1)) AS summary
FROM PROD.INFORMATION_SCHEMA.TABLES
WHERE table_schema IN ('SEMANTIC', 'RESTRICTED_SAFE_SEMANTIC')
  AND STARTSWITH(table_name, 'VQ_')
ORDER BY table_schema, table_name;
```

## 利点 {#benefits}

1. **正確で、ガバナンスの適用された回答。** 回答は認定済みデータと文書化された定義に基づきます。モデルによる GitLab のスキーマの推測には基づきません。
1. **メタデータの保守の一元化。** ビジネス上の意味は短いドメインファイルに、テーブルの詳細はモデルに隣接する dbt に格納します。
1. **リリース前のテスト。** すべてのドメインには、変更のマージ前に[評価ハーネス](/handbook/enterprise-data/ai/context-layer/add-a-domain/eval-harness/)が実行するテストケースを同梱します。
1. **MR で回帰を検出。** 1 つのドメインへの変更を関連ドメインに対してテストするため、ほかの場所の回答を気づかないうちに壊すことを防ぎます。
1. **どのチームでも貢献できます。** 各チームが自分たちのビジネス領域のドメインを追加し、Analytics Engineering チームは analytics リポジトリを通じて共有スキルを保守します。

## 利用可能なドメイン {#available-domains}

ドメインは analytics リポジトリへの MR を通じて追加、変更するため、このページには列挙しません。代わりに次の情報源を確認してください。

1. **ドメインファイル。** [`marketplace-sync/snowflake-query-guidance/references/domains/`](https://gitlab.com/gitlab-data/analytics/-/tree/master/marketplace-sync/snowflake-query-guidance/references/domains)の各ファイルが 1 つのドメインです。`**Scope:**` 行に対象となる主題を列挙しています。
1. **ルーティングテーブル。** ドメインは、[`SKILL.md`](https://gitlab.com/gitlab-data/analytics/-/blob/master/marketplace-sync/snowflake-query-guidance/SKILL.md)のルーティングテーブルに行がある場合に限り有効です。ルーティング行のないドメインファイルは使用しません。
1. **テストケース。** [`agents/evals/snowflake_query_guidance/test_cases/`](https://gitlab.com/gitlab-data/analytics/-/tree/master/agents/evals/snowflake_query_guidance/test_cases)の各ファイルは、ドメインのテストケースを格納します。そのドメインが答える質問の良い例にもなります。
1. **エージェント対応テーブル。** 次のクエリは、エージェント用コンテキストを持つすべてのテーブルについて、要約とキーワードを一覧表示します。

   ```sql
   SELECT schema_name, table_name, summary, keywords
   FROM PROD.AGENTS.TABLE_CATALOG
   ORDER BY schema_name, table_name;
   ```

   要約には、テーブルに何が含まれ、どのような質問がそのテーブルに振り分けられるかが記載されています。あるテーブルのコンテキスト全文を読むには、`PROD.AGENTS.TABLE_DETAIL` でそのテーブルだけを対象に `body_md` を選択します。コンテキストが公開されたものの解析できなかったテーブルは、`PROD.AGENTS.AGENT_CONTEXT_DIAGNOSTICS` に表示されます。

このクエリは、どのようなテーブルがあるかを人が調べるためのものです。エージェントはドメインファイルからしか名前を取得しないため、このクエリを実行しません。

対象ドメインをエージェントに尋ねることもできます。

## 所有と貢献のモデル {#ownership-and-contribution-model}

1. **Analytics Engineering チームがスキルを保守します。** 同チームは、共有ルーティングの窓口（`SKILL.md` と `relationships.md`）を含むスキルを analytics リポジトリで所有し、すべての変更をレビューします。承認は、analytics リポジトリの [`CODEOWNERS`](https://gitlab.com/gitlab-data/analytics/-/blob/master/CODEOWNERS) ファイルに記載された Semantic Layer コードオーナーが行います。
1. **誰でも貢献できます。** [ドメイン追加ガイド](/handbook/enterprise-data/ai/context-layer/add-a-domain/)に従い、[`semantic_layer_changes`](https://gitlab.com/gitlab-data/analytics/-/blob/master/.gitlab/merge_request_templates/semantic_layer_changes.md) テンプレートを使って MR を作成してください。
1. **共有ドメインは共有のまま維持します。** 複数のチームが 1 つのドメインに貢献できます。特定のチームだけに属するドメインファイルはありません。
1. **レビューで重複を検出します。** GitLab Duo は、すべての Context Layer の MR を執筆規約に照らしてレビューし、別のドメインやビューにすでに存在する定義を指摘します。評価ハーネスのルーティングチェックにより、新しいドメインが既存のドメインから質問を奪う場合を検出します。
1. **定義には定まった格納場所があります。** ビジネス上の定義はドメインファイルに、技術的な定義は検証済みクエリのコンテキストに格納します。管理された指標の定義は Context Layer で確認できます。ビジネスチームが定義を変更した場合、ハンドブックと同様に、MR を通じてドメインファイルを更新する必要があります。

## 用語集 {#glossary}

| 用語 | 意味 |
|---|---|
| エージェント用コンテキスト | 検証済みクエリの利用規約。1 行の `summary`、`keywords`、ユースケース・必須フィルター・キー・範囲のルール・クエリ例を記述した本文で構成します。dbt モデルの `config.meta.context` に記載し、必要に応じてカラムにも記載します |
| エージェント対応テーブル | エージェント用コンテキストを持ち、エージェントがラッパービューなしで直接クエリできる dbt モデル。検証済みクエリの標準形式です |
| コンテキスト層 | `snowflake-query-guidance` スキルと、Snowflake に公開されたエージェント用コンテキストを合わせたもの。ドメインファイルを追加し、テーブルをエージェント対応にすることで拡張します |
| ドメイン | Context Layer が質問に答えられる 1 つのビジネス領域。[利用可能なドメイン](#available-domains)を参照してください |
| ドメインファイル（ドメインガイド） | `references/domains/<domain>.md`。ドメインの対象範囲、検証済みクエリの一覧、語彙、除外事項、曖昧さを解消する質問、テーブルをまたぐルールを格納します |
| 評価ハーネス | `agents/evals/snowflake_query_guidance/` にある自動テストフレームワーク。スキルに対してテストケースを実行し、回答を採点します |
| 実行精度 | エージェントの SQL が、そのケースの参照クエリと同じ結果セットを返したかどうか。全体評価の主要指標です |
| 全体評価 | ルーティング、実行精度、判定チェックを採点する評価の実行。デフォルトではケースごとに 3 回実行します |
| ゴールデンクエリ | エージェントがそのまま実行または調整できる、検証済みの具体的な SQL クエリ。各検証済みクエリの `## Example Queries` セクションに格納します |
| 判定チェック | LLM 判定モデルが回答を採点する基準となる、文書化された検証可能な表明。回答の拒否や対象期間の欠落など、実行精度では捉えられないものを検出します |
| `PROD.AGENTS` | エージェントがコンテキストを読み取る Snowflake のビュー。`TABLE_CATALOG`（要約とキーワード）、`TABLE_DETAIL`（本文全体と `physical_fqn`）、`COLUMN_DETAIL`（カラムのコンテキスト）、`AGENT_CONTEXT_DIAGNOSTICS`（解析できなかったコンテキスト）があります |
| 参照クエリ | テストケースに対する、正しいと分かっている SQL。ハーネスはこれを実際に実行し、その結果セットをエージェントのものと比較します |
| `relationships.md` | 標準のキー、結合の連鎖、粒度から導けないカーディナリティの情報を定義するスキルファイル |
| ルーティング | 質問に対して、どのドメインファイルとどの検証済みクエリを読むかをエージェントが選ぶ方法 |
| ルーティングチェック | エージェントが正しいドキュメントを開いたかどうかだけを採点する、高速な評価の実行。回答用のクエリは実行しません |
| `schema.yml` | モデルを登録し、カラムの説明を記載する dbt ファイル。エージェント対応テーブルの場合は、モデルとカラムの `config.meta.context` も格納します |
| スキル | タスクが該当する場合にエージェントが読み込む、パッケージ化された指示群。Context Layer のスキルは `snowflake-query-guidance` です |
| `SKILL.md` | スキルのエントリーファイル。ルーティングテーブル、全体のルール、GitLab 全体の規約を格納します |
| テストケース | `test_cases/<domain>.yaml` 内の 1 つの質問と、振り分け先のドキュメント、参照クエリ、判定チェック、またはその両方 |
| 検証済みクエリ（VQ） | ドメインファイルの `## Verified queries` に `PROD.SCHEMA.TABLE` 名で記載するテーブル。エージェントがデータにアクセスするための、ガバナンスの適用されたテスト済みの経路です |

## 次のステップ {#next-steps}

1. 質問を始めるには、[Context Layer のセットアップ](setup.md)に従ってください。
1. ビジネス領域を追加するには、[ドメイン追加ガイド](/handbook/enterprise-data/ai/context-layer/add-a-domain/)に従ってください。
1. 変更をテストするには、[評価ハーネス](/handbook/enterprise-data/ai/context-layer/add-a-domain/eval-harness/)を参照してください。
