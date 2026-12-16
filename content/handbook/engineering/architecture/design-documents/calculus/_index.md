---
title: GitLab Calculus
description: GitLab Calculus の設計。数式言語とカタログを使って、ユーザーやエージェントが独自の分析メトリクスを定義できます。
status: proposed
creation-date: "2026-12-01"
authors: [ "@pshutsin" ]
coaches: [ "@ankitbhatnagar"]
dris: [ "@pshutsin" ]
owning-stage: "~devops::analytics"
participating-stages: [ ]
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/calculus/
upstream_sha: 60db84426cd8c717ff0748c78a8b0da9058ab5f0
lastmod: 2026-12-16T16:10:49+01:00
translated_at: "2026-12-17T06:24:33+09:00"
translator: codex
stale: false
---

<!-- Design Documents often contain forward-looking statements -->
<!-- vale gitlab.FutureTense = NO -->

<!-- This renders the design document header on the detail page, so don't remove it-->
{{< engineering/design-document-header >}}

## 概要 {#summary}

GitLab Calculus では、GitLab がすでに公開している測定値やディメンションに基本的な演算を適用し、ユーザーやエージェントが独自のメトリクスを定義できます。ユーザーが `quantile(level=0.5, value=merged_at - created_at)` のような数式を書くと、GitLab が数式を検証して実行し、型付きの結果を返します。将来は、数式に名前を付けてメトリクスとして保存し、組み込みのメトリクスと同じように使えるようになります。

現在はすべてのメトリクスをコードで定義しています。集計エンジンでは Ruby DSL で各メトリクスを宣言し、多くの場合 ClickHouse の SQL を直接記述します。GLQL の Rust スキーマでも同じ分析データソースを重ねて定義しています。新しいメトリクスを追加するには 2 つのリポジトリを変更する必要があります。私たちが提供していない計算を行うには、ユーザーがデータをエクスポートし、サードパーティ製のソフトウェアで計算を再現するしかありません。

GitLab Calculus では次の 3 つを追加します。

- **数式言語**。GLQL クレートにコンパイラを一度実装し、ブラウザと Rails の両方で使います。
- **カタログ**。数式で使える各ドメインのアトムとメトリクス、および関数とそのシグネチャを記述します。カタログは DIP オントロジー内のデータなので、ドメインや関数を追加してもコンパイラのリリースは不要です。各関数の SQL はストレージごとに別の方言ファイルに記述します。
- **実行経路**。最初のフェーズから DIP Query API を経由します。Rails が数式をコンパイルして認可し、DIP が SQL を生成して実行します。Rails は独自の実行器を持ちません。

この文書ではシステムの設計を説明します。コンパイラの詳細は[数式コンパイラ](compiler.md)を参照してください。コンポーネントごとの設計上の決定は個別の ADR に記録します。作成を予定している ADR は[今後の決定事項](#future-decisions)にまとめています。

## 目標 {#goals}

- **ユーザーが安全に計算を定義できること。** ユーザーは許可リストにあるアトムと関数を組み合わせられます。ユーザーが入力した SQL がデータベースに届くことはありません。
- **同じ数式を同じ意味に解釈すること。** GLQL、Rails、ダッシュボード、エージェントは同じ方法で数式を解析、検証、型付けし、同じエラーを返します。
- **スキーマ駆動であること。** ドメイン、アトム、関数の追加に必要なのはカタログの変更だけです。GLQL コンパイラは変更しません。
- **結果に型が付くこと。** 各式の結果の型と単位は、実行前にはエディタやプレゼンターで、実行後にはレスポンスで確認できます。
- **初日から DIP を使うこと。** 開発はすべて DIP Query API を対象とします。SQL への変換器を DIP に 1 つだけ置くため、Rails に仮の実行器を用意して移行する必要はありません。
- **ストレージに依存しない言語であること。** 数式言語、関数のシグネチャ、AST はストレージに依存しません。依存するのは方言ファイルとドメインの物理部分だけです。現在のストレージは ClickHouse のみですが、別のストレージを使うドメインを追加しても、言語、AST、コンパイラを変更する必要はありません。
- **クエリ層でコストとプライバシーを管理すること。** Rails と DIP がコスト制限とプライバシールールを適用します。
- **利用可能な項目を発見でき、安定して利用できること。** 現在の GraphQL スキーマと同様に、クライアントは何をクエリできるかを確認でき、項目の廃止にあたっては所定の非推奨化の手順が踏まれます。

## 対象外 {#non-goals}

- 形式を問わず、ユーザーが入力した SQL。
- 数式内でのドメインをまたぐ結合、サブクエリ、ユニオン。
- CTE（`DuoWorkflows` の `user_activity` のように、キーごとに集計した結果を元の行に結合するもの）への対応は先送りします。DIP Query API がまだ CTE に対応していないため、数式でも扱えません。`user_tier` など CTE に依存するエンジンの部分は集計エンジンに残します。DIP Query API が CTE に対応したら、キーごとの集計に名前を付けてオントロジーに再導入し、そのフィールドをアトムにします。
- 集計エンジンのメトリクスを参照する数式。数式から参照できるメトリクスは、それ自体がオントロジー内の数式です。
- DIP での認可の判定。DIP Query API の設計どおり、引き続き Rails が判定します。

## これまでの経緯 {#historical-context}

<details>
<summary>これまでの経緯の詳細</summary>

### 集計エンジンのメトリクス定義 {#metric-definitions-in-aggregation-engines}

集計エンジンでは Ruby DSL でフィルター、ディメンション、メトリクスを宣言します（[集計エンジンガイド](https://docs.gitlab.com/development/aggregation_engines/)）。メトリクスの型は `count`、`mean`、`quantile`、`rate`、`ratio`、`measurement` などに固定され、必要に応じてパラメータを指定できます。

### GLQL の分析スキーマ {#glql-analytics-schema}

GLQL にはディメンションとメトリクスを扱う分析モードがあります。コンパイラでは各分析データソースを Rust に直接記述し、エンジン側の定義を手作業で反映しています。Rails は `GET /api/v4/glql/schema` でコンパイラのスキーマを配信します。エンジン側のメトリクスの説明はまだこのスキーマに含まれていません（[gitlab-org/gitlab#635940](https://gitlab.com/gitlab-org/gitlab/-/work_items/635940)）。

### GLQL コンパイラの成果物 {#glql-compiler-artifacts}

GLQL コンパイラは Rust で実装されています（[意思決定の記録](https://gitlab.com/gitlab-org/plan-stage/plan-engineering/-/wikis/GLQL-Rust-Decision-Dossier)）。1 つのコードベースから次の 2 種類の成果物を配布します。

- フロントエンドで使う npm パッケージ `@gitlab/query-language-rust` 内の WASM。
- `POST /api/v4/glql` で使うネイティブ Ruby gem `gitlab_query_language`。

### DIP Query API {#dip-query-api}

[DIP Query API](/handbook/engineering/architecture/design-documents/data_insights_platform_querying_api/)は SQL の代わりに gRPC 経由で構造化された Protobuf リクエストを受け取ります。ドメインを記述するオントロジーの YAML ファイルは、ジェネレーターが ClickHouse のスキーマキャッシュと手書きの仕様から生成します。この API はまだ本番環境で使われていません。

</details>

## 採用した方式 {#chosen-solution}

数式言語には GLQL クレート内のデータ駆動型[コンパイラ](compiler.md)を 1 つだけ使います。Rails は DIP のカタログを使って数式をコンパイルし、認可したうえで型付き AST を DIP Query API に送ります。DIP は方言ファイルから SQL を生成し、クエリを実行します。

全体の流れを示します。

```mermaid
flowchart TB
    compiler["GLQL compiler<br>grammar, parser, type checker, catalog format"]
    wasm["GLQL compiler, browser build"]

    subgraph rails["Rails"]
        gem["GLQL compiler, Rails build<br>compile, expand"]
        authz["Authorization, scope,<br>feature flags, limits"]
    end

    subgraph dip["DIP"]
        logical["Signatures,<br>logical part of domains"]
        physical["Dialects,<br>physical part of domains"]
        exec["Executor<br>SQL from dialect templates"]
    end

    compiler -->|build| wasm
    compiler -->|build| gem
    logical -->|public view| gem
    gem -->|public view| wasm
    physical --> exec
    wasm -->|formula text| gem
    gem -->|typed AST| authz
    authz -->|authorized AST| exec

    classDef source fill:#dbeafe,stroke:#1d4ed8,color:#1e3a8a
    classDef endpoint fill:#dcfce7,stroke:#15803d,color:#14532d
    class compiler,logical,physical source
    class exec endpoint
```

カタログの内容は DIP が管理します。Rails は DIP から公開ビューを読み込み、ブラウザビルドに配信します。ユーザーが入力している間、ブラウザビルドはこの公開ビューを使って数式をコンパイルします。実行前に Rails がすべての数式を再度コンパイルします。DIP はコンパイラを実行しません。

### 概念とコンポーネント {#concepts-and-components}

- **数式。** 数式言語で記述した式です。
- **アトム。** ドメインが公開する行レベルの型付きの値です。たとえば `merge_requests.created_at: datetime` や `merge_requests.merged_at: datetime?` です。アトムは型、NULL 許容フラグ、任意の単位、説明、ライフサイクル（`introduced_in`、`deprecated`、`experiment`）を持ちます。他のアトムを使った数式を持つアトムを派生アトムと呼びます。
- **名前付きメトリクス。** アトムカタログにあるレベル L1 以上の数式です。たとえば `throughput_count` があり、数式から名前で参照できます。
- **保存済みメトリクス。** 名前とバージョンを持つ数式で、カタログが組み込みのメトリクスと同じ形で提供します。
- **アトムカタログ。** DIP オントロジーの拡張として、ドメインと各ドメインのアトム、派生アトム、名前付きメトリクスをまとめたものです。論理部分は[コンパイラの契約](compiler.md#atom-catalog)に含まれます。物理部分にはアトムとストレージの対応関係として、方言、テーブル、列、論理行の重複排除方法、列挙型の値をどう格納するかを記述します。
- **ケイパビリティ。** 許可された関数シグネチャ 1 つを指します。たとえば行レベルの `datetime - datetime → duration(s)` です。関数名と引数の型で識別し、ストレージには依存しません。
- **方言。** あるストレージでケイパビリティを実現する SQL テンプレートの集まりです。最初に対応する方言は ClickHouse です。
- **ケイパビリティカタログ。** 関数の許可リストです。シグネチャとストレージごとの方言ファイルからなります。シグネチャは[コンパイラの契約](compiler.md#capability-catalog)に含まれます。
- **レベル。** ノードを実行するクエリ層を表します。
  - L0 行レベル（`row`）。内側のクエリでアトムとスカラー関数を扱います。
  - L1 集計（`aggregate`）。外側のクエリで `sum`、`avg`、`count`、`quantile` などを扱います。
  - L2 ウィンドウ（`window`）。期間ディメンションに適用するウィンドウ関数をフェーズ 2 で扱います。
  - L3 集計後（`post`）。L1 と L2 の結果に対して算術演算を行います。

  型チェッカーがレベルの順序を検証するため、`sum(sum(x))` や `created_at + count()` は無効です。ケイパビリティの識別にはレベルを使いません。
- **論理行。** テーブルに格納されている単位とは別に、ドメインの定義で 1 行とみなす単位です。たとえば `ReplacingMergeTree` テーブルで重複を排除した後の 1 行が該当します。L0 の対象は論理行なので、DIP は重複排除のサブクエリ内で L0 ノードを計算します。
- **公開ビュー。** シグネチャと各ドメインの論理部分からなり、派生アトムと名前付きメトリクスの数式、および番号 `catalog_version` を含みます。クライアントが参照できるのはこのビューだけです。
- **コンパイラ。** GLQL クレート（Rust）のモジュールです。文法、パーサー、汎用型チェッカー、コンパイル関数と展開関数、バージョン管理された AST 形式、カタログ形式、ゴールデンテスト用コーパスを管理します。[数式コンパイラ](compiler.md)を参照してください。
- **実行用 AST。** Rails が名前付きメトリクスと派生アトムを展開した後の型付き AST です。アトム参照、型付きリテラル、関数呼び出しだけを保持します。
- **GLQL。** GLQL クエリ内の数式構文、ユーザーの入力中の検証、結果の型に応じたプレゼンターを提供します。
- **Rails。** 数式のコンパイルと展開、認可、スコープの解決、フィーチャーフラグ、コストとリクエストの制限、スキーマエンドポイントを担当します。
- **DIP Query API。** カタログ、公開ビューの取得手段、実行器、ClickHouse の実行時制限、クエリ統計を提供します。

### Rails と DIP の責務 {#responsibilities-of-rails-and-dip}

Rails は次の処理を担います。

- DIP のディスカバリ RPC（[gitlab-org/analytics-section/platform-insights/core#195](https://gitlab.com/gitlab-org/analytics-section/platform-insights/core/-/work_items/195)）から公開ビューを読み込み、`catalog_version` ごとにキャッシュします。
- コンパイラの Rails ビルドですべての数式をコンパイルします。
- 名前付きメトリクスと派生アトムを展開して実行用 AST を生成します。DIP が数式のテキストを解析することはありません。
- ドメイン、アトム、メトリクスの名前をキーに Ruby オーバーレイの認可ルールとフィーチャーフラグを適用します。カタログに認可ルールはありません。
- スコープを解決し、コストとリクエストの制限を確認して、`Query` RPC で実行用 AST を DIP に送ります。

DIP は次の処理を担います。

- アトムカタログとケイパビリティカタログを方言ファイルとともに管理します。
- [ディスカバリ RPC](#discovery-rpc)で公開ビューを配信します。
- 実行用 AST を SQL に変換し、クエリを実行します。カタログに登録されていないアトムや呼び出しを含むなど、AST が無効な場合は拒否します。
- リクエストのスコープフィールドからスコープを取得して適用します。AST から取得することはありません。
- `strict` のドメインでのみ数式を受け付けます。

DIP は Rails の認可判定とスコープを信頼するのと同様に、Rails から受け取る実行用 AST も信頼します。DIP が AST の型を再検証することはありません。

オントロジーファイルの配置場所と生成に使うジェネレーターについては、[gitlab-org/analytics-section/platform-insights/core#185](https://gitlab.com/gitlab-org/analytics-section/platform-insights/core/-/work_items/185)で検討中です。ClickHouse スキーマの管理は引き続き Rails が担当するため、ジェネレーターは Rails の ClickHouse スキーマキャッシュを読み込みます。Rails の CI では、たとえばオーバーレイに各アトムとメトリクスのエントリがあることを検証するテストのために、既知のバージョンのカタログが必要です。

#### ディスカバリ RPC {#discovery-rpc}

フェーズ 1 には DIP のディスカバリ RPC が必要です。Rails は接続先の DIP インスタンスが配信するカタログだけを使ってコンパイルするため、そのインスタンスで実行できる数式だけを受け付けます。この RPC が返す項目は次のとおりです。

- 各ドメインの論理部分。派生アトムと名前付きメトリクスの数式を含みます。
- アトムとメトリクスのライフサイクルフィールド。
- シグネチャ。
- `catalog_version` と、対応している `formula_version` の値。

### クエリの処理の流れ {#query-flow}

```mermaid
sequenceDiagram
    participant C as GLQL editor / agent / API client
    participant R as Rails
    participant D as DIP Query API
    participant CH as ClickHouse

    R->>D: Discovery RPC (when the cache is stale)
    D-->>R: Public view, catalog_version
    C->>C: Compile formula (WASM) against the public view
    C->>R: POST /api/v4/glql (formula as text)
    R->>R: Compile formula again (gem), expand references
    R->>R: Authorize atoms and metrics, resolve scope, check cost and limits
    R->>D: Query RPC with execution AST, scope, versions
    D->>D: Match the AST against domains and catalogs (no type check)
    D->>D: Generate SQL from the dialect file of the domain
    D->>CH: SQL with runtime limits
    CH-->>D: Rows and statistics
    D-->>R: Typed columns, rows, query statistics, catalog_version
    R->>R: Enrich results, charge user budget
    R-->>C: columns + rows
```

### 物理部分と方言ファイル {#physical-part-and-dialect-files}

[数式コンパイラ](compiler.md#catalogs)はカタログの契約として、ドメインの論理部分とシグネチャを定義します。ドメインの物理部分と方言ファイルを読み込むのは DIP 実行器だけです。これらの形式は DIP チームと合意のうえ、DIP オントロジー形式の拡張として、[DIP Query API の対応](#future-decisions)に関する ADR で定義します。

ドメインの物理部分の例を示します。

```yaml
- domain: merge_requests
  # Logical part: name, atoms and metrics. See the formula compiler page.
  # Physical part. Only the DIP executor reads it. It is not in the public view.
  physical:
    dialect: clickhouse
    table: merge_requests
    hierarchy_path_column: traversal_path
    # Generated from the table definition. The executor builds logical rows with it.
    dedup_config:
      group_by_keys: [traversal_path, id]
      version_column: _siphon_replicated_at
      soft_delete_column: _siphon_deleted
      soft_delete_false_value: false
    columns: { merged_at: metric_merged_at, state: state_id }
    # The executor renders `state = "merged"` as `state_id = {p0:UInt8}` with `p0 = 3`.
    enum_values: { state: { opened: 1, closed: 2, merged: 3, locked: 4 } }
```

[`count` のシグネチャ](compiler.md#capability-catalog)に対応する方言ファイルの例を示します。

```yaml
# dialects/clickhouse.yml: only the DIP executor reads it.
dialect: clickhouse
format_version: 1
render:
  count:
    - { args: [],     sql: "count()" }
    - { args: [bool], sql: "countIf({0})" }
```

### レスポンス形式 {#response-format}

`POST /api/v4/glql` は型情報を含む自己記述的な結果を返します。クライアント側のコンパイラはエディタで使う型を事前に推論します。[型システム](compiler.md#type-system)を参照してください。どのクライアントにもレスポンスで型を明示します。

次の GLQL 内の数式構文は一例です。正式な構文は [GLQL との統合](#future-decisions)に関する ADR で定義します。

```yaml
mode: analytics
query: type = MergeRequest and project = "gitlab-org/gitlab" and created >= 2026-11-01 and created < 2027-01-01
dimensions: created(monthly)
metrics: quantile(level=0.5, value=merged_at - created_at) as "ttm_p50"
```

レスポンスは次のとおりです。

```json
{
  "columns": [
    { "key": "created", "type": "date" },
    { "key": "ttm_p50", "type": "duration", "unit": "s", "nullable": true }
  ],
  "rows": [["2026-11-01", 5400], ["2026-12-01", null]]
}
```

### 利用可能な項目の確認 {#discoverability}

現在のエンジンで利用できる項目は GraphQL スキーマで確認できます。静的な GraphQL スキーマでは数式を表現しきれないため、カタログがその役割を引き継ぎます。

- `GET /api/v4/glql/schema` は Rails が DIP から読み込んだ公開ビューを配信します。公開ビューには説明、型、単位、ライフサイクルフィールドがあり、インスタンス内の全ユーザーに共通の 1 つの文書です。ユーザーがアクセスできないアトムを使った数式は、`POST /api/v4/glql` でエラーになります。
- ジェネレーターがカタログから docs.gitlab.com のリファレンスページを生成します。GraphQL リファレンスと同様に、ページが最新の内容を反映していない場合は CI ジョブが失敗します。
- カタログのダンプをコミットして、すべての変更をレビューで確認できるようにします。事前に非推奨化せずにアトムを削除したり、型を変更したりすると CI が変更をブロックします。

### 認証、認可、セキュリティ {#authentication-authorization-and-security}

- **ユーザーが入力した SQL は使いません。** コンパイラが受け付けるのはカタログ内のアトムと関数だけで、DIP 実行器は方言ファイルのテンプレートだけを使って SQL を生成します。リテラル値は型付きのクエリパラメータとして ClickHouse に渡します。唯一の例外は、`quantile` のレベルのようにストレージが定数を要求する引数です。このような引数は Protobuf メッセージ内では型付きの数値になり、DIP が範囲を検証してから値を SQL に埋め込みます。方言ファイルに書いた SQL はそのままストレージに届くため、方言ファイルは特権を伴う設定として扱い、レビューが必要です。
- **Rails がリクエストごとに認可します。** Ruby オーバーレイはドメイン、アトム、メトリクスの名前をキーに認可ルールを保持します。数式には、参照した名前付きメトリクスや派生アトムの内部で使うものも含め、使用するすべてのアトムのルールを適用する必要があります。認可されていないアトムを使うと数式の検証に失敗します。DIP は Rails の認可判定を信頼するので、DIP の各ドメインに個別の認可は不要です。
- **Rails はオーバーレイにない項目の利用を拒否します。** DIP は独立してデプロイされるため、Rails がまだ認識していないドメイン、アトム、メトリクスを提供することがあります。オーバーレイに該当するエントリが追加されるまで、Rails はこれらを拒否します。
- **Rails は入力を解決して必須のスコープフィルターを決定します。** DIP はリクエストのスコープフィールドからこのフィルターを取得して適用します。数式でスコープを取り除いたり、広げたりすることはできません。
- **DIP は実行用 AST を信頼します。** Rails コンパイラに不具合があると、ClickHouse でエラーが起きたり、誤った結果が返ったりする可能性があります。スコープとリテラル値は AST から SQL テキストとして渡すものではないため、この不具合によってスコープ外のデータが開示されることはありません。
- **数式にはクエリ層でプライバシールールを適用します。** 個人を 1 人に絞り込む数式にどう適用するかは未決定です。
- 初回リリースまでに、「ユーザーの数式から SQL への変換」という新しい信頼境界について脅威モデルを作成する必要があります。

### パフォーマンスとコスト {#performance-and-cost}

数式を使うと、定義済みのメトリクスだけを使う場合よりもクエリのコストを予測しにくくなります。Calculus でコストを制限する方法は、[クエリコスト](#future-decisions)に関する ADR で定義します。以下の項目を扱います。

- 数式の静的コストと関数ごとのコストの重み。
- 指定できる日付範囲の長さ、ディメンション数、メトリクス数などのリクエスト制限。
- ClickHouse の実行時制限と、ユーザーごとの ClickHouse 利用予算。
- コストや制限を超えた場合のエラー。

数式のエラーは `400 INVALID_ARGUMENT` に対応付けます。

### 互換性とバージョン管理 {#compatibility-and-versioning}

- リクエストには `formula_version` と `catalog_version` を含めます。
- `formula_version` は AST 形式のバージョンです。DIP は対応していない `formula_version` を含むリクエストを拒否します。Rails はディスカバリ RPC から対応する値を読み取ります。コンパイラ自体のバージョンは契約に含まれません。
- `catalog_version` はカタログの公開ビューを識別する番号で、公開ビューを変更するたびに増えます。コミットしたカタログのダンプが変わっても番号が変わっていなければ、テストが失敗します。
- DIP は `catalog_version` の完全一致を要求しません。AST のアトムと呼び出しがすべて DIP のカタログにあれば、リクエストは有効です。非推奨化のルールによって同じ名前には同じ型が保たれるので、有効なリクエストの意味は両方のバージョンで一致します。これにより、複数の DIP インスタンスに新しいカタログを順次展開している間も、リクエストは有効なままです。
- DIP は各レスポンスで自身の `catalog_version` を返します。キャッシュのバージョンより新しければ、Rails は公開ビューを再読み込みします。
- 方言ファイルとドメインの物理部分は公開ビューに含まれないため、変更しても `catalog_version` は変わりません。
- AST は Rails と DIP の間の契約です。Protobuf のルールに従い、フィールド番号と名前は再利用せず、削除したフィールドは `reserved` とします。`Query` RPC に汎用の式メッセージを一度追加すれば、その後は関数を追加しても proto を変更する必要はありません。
- Self-Managed では Rails と DIP のバージョンが異なる場合があります。Rails は DIP が配信するカタログを使ってコンパイルするので、DIP で実行できる数式だけを受け付けます。Rails ビルドが DIP のカタログ形式を読み込めない場合、この機能は利用不可と表示されます。
- 外部の GLQL クライアント（IDE、エージェント）は古いコンパイラを使うことがあります。最終的な判定はサーバーが行います。

### テスト {#testing}

- ブラウザ、Rails、CLI の各ビルドは、コンパイラのゴールデンテスト用コーパスでテストします。[数式コンパイラ](compiler.md#testing)を参照してください。
- 実行をテストするのは DIP だけです。Rails と DIP をつなぐのは契約テストです。コーパスから実行用 AST のフィクスチャを生成します。DIP は、あらかじめデータを投入した ClickHouse でこれらのフィクスチャを実行し、結果を期待値と比較します。
- DIP の適合性テストスイートは、シグネチャごとに 1 つの数式をコンパイルし、ストレージが返す型を宣言された型と比較します。ClickHouse の場合は `SELECT toTypeName(...)` を実行します。別のテストスイートで、空のグループ、すべての入力が `NULL` の場合、ゼロ除算の場合の値を検証します。
- シグネチャに対応するエントリが方言ファイルの `render` にない場合、DIP のテストは失敗します。逆に、方言ファイルのエントリに対応するシグネチャがない場合も失敗します。
- `MergeRequests` の測定値 `time_to_merge`、`code_review_time`、`time_to_first_review` を数式に書き換えても、現在の集計エンジンと同じ結果を返します。

## 今後の決定事項 {#future-decisions}

以下の ADR は作成予定です。この文書では方向性を示し、最終的な決定は各 ADR に記録します。

- **数式コンパイラ。** 文法、型システムと単位、リテラル引数、クエリレベル、コンパイル関数と展開関数、バージョン管理された AST 形式、アトムカタログとシグネチャの形式を扱います。コンパイラはデータ駆動型で、GLQL クレートに置きます。
- **GLQL との統合。** GLQL の分析クエリ内の数式構文、数式列の別名、現在のディメンション構文とフィルター構文からアトムへの対応付け、公開ビューを使った入力中の検証を扱います。また、分析モードのコンパイル先を GraphQL から構造化リクエストに変える方法を扱います。
- **Rails との統合。** 公開ビューのキャッシュ、コンパイルと展開、認可とフィーチャーフラグのための Ruby オーバーレイ、スコープ、制限、レスポンスの外部構造、スキーマエンドポイントを扱います。
- **DIP Query API の対応。** DIP オントロジーのカタログ拡張、オントロジーファイルの配置と生成、ディスカバリ RPC、`Query` RPC の汎用の式メッセージ、バージョンのルール、実行器、実行時制限、クエリ統計を扱います。
- **保存済みメトリクスのカタログ。** ユーザーが保存した名前付き数式の保存先、所有権、共有、バージョン管理、名前、認定を扱います。
- **クエリコスト。** 関数ごとのコストの重み、数式の静的コスト、リクエスト制限、実行時制限、ユーザーごとの予算を扱います。[パフォーマンスとコスト](#performance-and-cost)を参照してください。
- **2 種類目のストレージ。** 一部のストレージでしか SQL に変換できない関数をカタログでどう記述するかを扱います。現時点では、どのシグネチャもすべてのドメインで有効です。
- **ウィンドウ関数。** フェーズ 2 の L2 ウィンドウ関数の構文、関数名、期間ディメンション、SQL の生成を扱います。

## 採用しなかった方式 {#discarded-solutions}

- **エンジンの DSL に定義済みのメトリクスを増やす。** 引き続きすべてのメトリクスがレビューを受け、各メトリクスのコストも把握されています。一方、ユーザー自身はメトリクスを定義できず、メトリクスごとに Rails と GLQL の両方を変更する必要があります。
- **制限付き SQL ビルダーでユーザーの SQL を扱う。** 表現力は最も高いものの、SQL のサニタイズには弱点があり、1 か所でも対策が漏れるとスコープ外のデータが開示されたり、認可が迂回されたりします。コストやプライバシーのルールを確実に適用することもできず、結果には型が付きません。
- **定義済みのメトリクス間の算術演算だけを許す。** `throughput_count / total_count` のような、小規模で安全な方式です。ただし `merged_at - created_at` のような行レベルの計算はできないため、主要な用途では引き続きエンジニアの手が必要です。この方式は採用した言語の 1 つのレベルとして残ります。
- **最初は Rails の実行器を使い、後で DIP に移行する。** DIP がすべての環境で一般提供される前に数式を利用できます。ただし Rails 実行器には、論理行の重複排除やフィルターの配置も含めて、DIP の変換器と同じ処理を別途実装する必要があります。2 つの変換器はすべての型検証に通っても異なる数値を返す可能性があり、移行にはドメインごとに結果の一致を確認する仕組みが必要です。
- **DIP でも AST を検証する。** DIP が Go から WASM を呼び出すか、検証処理を Go で実装して、コンパイラの検証を再実行する方式です。Rails コンパイラの不具合には対処できますが、認可とスコープについては DIP はすでに Rails を信頼しています。WASM ビルドを使うと DIP に新たなランタイムが加わり、インスタンスプールの管理やカタログの再読み込みが必要です。Go で実装する場合は、同じ判定を下せる型チェッカーをもう 1 つ維持する必要があります。
- **DIP 内に Go 製コンパイラを置き、GLQL 向けに WASM にコンパイルする。** ClickHouse に依存するすべての処理を DIP で管理できます。ただし数式の構文は GLQL 構文の一部なので、1 つの言語を 2 つの実装言語のコンパイラに分割することになります。Go 製の WASM はブラウザでのサイズが大幅に大きくなるうえ、Rails では Go の `c-shared` ライブラリは Puma と Sidekiq が `fork()` した後に動作しません。

## 導入フェーズ {#phases}

1. **DIP でのインライン数式。** レベル L0、L1、L3 に対応するコンパイラを用意します。DIP には、オントロジーのカタログ拡張、ディスカバリ RPC、式メッセージ、実行器を実装します。まず `MergeRequests` から、初期の対象ドメインのアトムを用意します。Rails が数式をコンパイルして認可し、DIP に送ります。GLQL はユーザーが入力している間に数式を検証します。
2. **ウィンドウ。** 期間ディメンションに適用する `lag` など、L2 ウィンドウ関数に対応します。
3. **保存済みメトリクス。** カタログに名前付き数式を格納します。ユーザーが数式を保存するときに Rails がコンパイルします。ダッシュボードやエージェントは、保存済みメトリクスを組み込みのメトリクスと同じように読み込みます。

## よくある質問 {#qa}

**Q1:** 集計エンジンの GraphQL エンドポイントはどうなりますか？

**A1:** GraphQL スキーマは静的で、ユーザーの数式を記述できないため、これらのエンドポイントの拡張を終了します。カタログと汎用 REST エンドポイント `POST /api/v4/glql` がその役割を引き継ぎます。

**Q2:** 集計エンジンはどうなりますか？

**A2:** Calculus と保存済みメトリクスのカタログで段階的に置き換えます。現在のエンジンに個別に実装されているメトリクスの大半は、カタログの名前付きメトリクスになります。

**Q3:** Rails 以外から DIP を呼び出す場合も数式を使えますか？

**A3:** 今回の設計では使えません。数式のコンパイルと名前付きメトリクスの展開を行うのは Rails だけで、DIP が受け付けるのは実行用 AST だけです。また DIP は Rails の認可判定とスコープを信頼しています。Rails 以外の呼び出し元で数式が必要になれば、DIP にコンパイラ、名前付きメトリクスのカタログ、独自の認可が必要になります。これは別途決定する事項です。[採用しなかった方式](#discarded-solutions)を参照してください。

## 未決定の事項 {#open-questions}

- 「チーム単位で表示するのは 5 人以上の場合」というルールを、ユーザーの数式にどう適用するか。
- 保存済みメトリクスをどこに置くか（Rails の PostgreSQL または DIP）、誰が共有できるか（[保存済みメトリクスのカタログ](#future-decisions)に関する ADR で扱います）。
- オントロジーファイルをどこに置き、どのジェネレーターで生成するか（[gitlab-org/analytics-section/platform-insights/core#185](https://gitlab.com/gitlab-org/analytics-section/platform-insights/core/-/work_items/185)）。

## .com、Dedicated、Cells、Self-Managed での考慮事項 {#considerations-for-comdedicatedcellsself-managed}

- どの種類のインスタンスでも DIP は必須です。数式を実行できるのは、DIP Query API、ClickHouse、Siphon がそろったインスタンスだけです。カタログには、そのインスタンスが提供できるドメインだけが載ります。
- Calculus が DIP 以外に追加するサービスはありません。コンパイラは既存のフロントエンドのバンドルと Rails gem に含めて配布します。DIP にコンパイラは含めません。
- クエリがセルをまたぐことはありません。各数式のスコープはインスタンス、組織、グループ、プロジェクトのいずれかです。
- Self-Managed では Rails と DIP のバージョンが異なる場合があります。[互換性とバージョン管理](#compatibility-and-versioning)を参照してください。

## 参考資料 {#references}

- [GitLab Intelligence のビジョン、設立趣旨、ロードマップ](https://docs.google.com/document/d/1Gg69mGx39YaEL6AIWZz-ex05ukUh2-Cy_zszh7Kbors)
- [Data Insights Platform Querying API](/handbook/engineering/architecture/design-documents/data_insights_platform_querying_api/)
- [集計エンジンガイド](https://docs.gitlab.com/development/aggregation_engines/)
- [GLQL での Rust 採用に関する意思決定の記録](https://gitlab.com/gitlab-org/plan-stage/plan-engineering/-/wikis/GLQL-Rust-Decision-Dossier)
- [gitlab-org/gitlab#635940](https://gitlab.com/gitlab-org/gitlab/-/work_items/635940)：GLQL スキーマ内のメトリクスの説明
