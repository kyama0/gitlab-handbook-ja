---
title: モジュラー機能向けのパフォーマンステスト
description: モジュラー機能サービスにおいてシフトレフトでのリグレッション検出と AI 支援分析を実現する、コントラクトベースのパフォーマンステスト手法
upstream_path: /handbook/engineering/testing/performance-contracts/
upstream_sha: 7b4218e2684ab0e2d919cef32fcfba84065bf46b
lastmod: 2026-06-05T10:08:12-07:00
translated_at: "2026-06-06T12:00:00Z"
translator: claude
stale: false
---

{{% alert title="ステータス: ドラフト" color="warning" %}}
このページでは、パフォーマンスコントラクトのスキーマと導入ガイドについて説明します。システム全体の設計、根拠、および未決事項については、[モジュラー機能向けのパフォーマンステスト 設計ドキュメント](/handbook/engineering/infrastructure-platforms/developer-experience/design-documents/performance_contracts/)を参照してください。スキーマは Milestone 1 で策定を進めており、[#4407](https://gitlab.com/gitlab-org/quality/quality-engineering/team-tasks/-/work_items/4407) で環境管理ツールが選定され次第、正式なリポジトリの配置場所へ移動する予定です。
{{% /alert %}}

## 概要 {#overview}

コントラクトテストとは、サービスの外部インターフェースを定義し、そのサービスがどのように振る舞うかを規定した機械可読な「コントラクト（契約）」を記述するプラクティスです。このアプローチには以下の利点があります。

- **テスト可能な合意** - 自動テストによってコントラクトへの違反がないかを検証できる
- **明確なインターフェース** - 外部サービス側が安心して連携を設計できる
- **破壊的変更の検出** - 自動検証によって互換性のない変更を早期に検知できる

パフォーマンスコントラクトは、この概念をモジュラー機能のパフォーマンス特性へと拡張したものです。検証可能な YAML ファイル（`performance.yaml`）にパフォーマンス目標を定義することで、チームは以下のメリットを得られます。

- **リグレッションの早期検出** - すべての MR がコントラクトに照らして検証される
- **AI 対応のパフォーマンスガバナンス** - AI コーディングアシスタントが具体的かつ機械可読なパフォーマンスルールを参照できる
- **標準化された導入** - どのモジュラー機能でも再利用できるコントラクトスキーマと検証ツールキットを利用できる

## スコープ {#scope}

パフォーマンスコントラクトは、CI からアクセス可能な環境で動作するモジュラー機能サービスを対象としています。明示的に対象外としている項目の一覧については、[モジュラー機能向けのパフォーマンステスト 設計ドキュメント](/handbook/engineering/infrastructure-platforms/developer-experience/design-documents/performance_contracts/)を参照してください。

現在のイテレーションにおける主な境界は以下のとおりです。

- **本番環境の SLO ツールではない** - コントラクトは SLO の参考情報にはなりますが、SLO を代替するものではありません
- **ローカルテストツールではない** - コントラクトテストは開発者のノート PC 上ではなく、CI 内の一時環境に対して実行されます（ローカル実行への対応は将来のイテレーションで予定）
- **組み合わせテストツールではない** - 各サービスのコントラクトは個別に検証され、サービス間連携のパフォーマンスは対象外です

## コントラクトの種類 {#contract-types}

パフォーマンスコントラクトは、ワークロードの種類や評価対象のメトリクスに応じて、相互に補完し合う複数のツールを組み合わせて実装されます。主に以下の 3 種類のコントラクトをサポートしています。

- **フロントエンド / UI コントラクト (SiteSpeed)** — ページ読み込みおよびブラウザレベルのメトリクス（FCP、LCP、CLS、TBT、パフォーマンススコア、ユーザージャーニー）。
- **バックエンド / サービスコントラクト (k6 / CPT)** — 低〜中負荷下におけるサービスレベルのレイテンシとスループット。CPT によって実行される k6 シナリオ。
- **API / OpenAPI 由来コントラクト (TBD)** — OpenAPI 仕様からのパフォーマンスチェックの自動生成（現在コンセプト検討中）。

いずれのコントラクトタイプも共通のエントリーポイント（`performance.yml`）を使用しますが、それぞれ異なる実行ツールと CI パターンにマッピングされます。以降のセクションでは、フロントエンドの SiteSpeed 方式について詳しく説明し、バックエンドおよび API 方式の概要を解説します。

## アーキテクチャ {#architecture}

### バックエンド / サービスコントラクト {#backend--service-contracts}

パフォーマンスコントラクトシステムは以下のように動作します。

```mermaid
flowchart LR
  subgraph APP[Service under test]
    CONTRACT[performance.yaml]
  end
  subgraph RUNNER[CPT - Component Performance Testing]
    VALIDATION[Schema Validation]
    ENVMAN[Environment Management]
    LOAD[Load Testing / k6]
  end
  subgraph ENV[Test Environment]
    SERVICE[Running Service]
    OBS[Observability Stack]
  end
  subgraph REPORTING[Reporting]
    RESULT[Test Results]
    AI[AI Agent Analysis]
  end
  CONTRACT --> VALIDATION
  VALIDATION --> LOAD
  ENVMAN -- standup/teardown --> ENV
  SERVICE -- metrics --> OBS
  LOAD -- HTTP requests --> SERVICE
  LOAD --> RESULT
  OBS --> AI
  RESULT --> AI
  CONTRACT --> AI
  AI --> DEV[Developer Feedback]
```

環境管理とテスト実行のツールには [CPT (Component Performance Testing)](https://gitlab.com/gitlab-org/quality/component-performance-testing) の採用が確定しています。CPT は以下の処理を担います。

- **環境のライフサイクル** - MR の実行ごとに GCP 上のテスト環境（Docker コンテナまたは CNG インスタンス）をプロビジョニングおよびティアダウンする
- **負荷テストの実行** - テスト対象のサービスに対して k6 テストを実行する
- **MR へのフィードバック** - トリガーとなったマージリクエストにテスト結果をコメントとして投稿する

Milestone 2 では CPT を拡張し、`performance.yaml` を入力として受け取ってコントラクトから k6 シナリオとしきい値を動的に生成できるようにする予定です。スキーマ検証の配置場所（CPT 内に含めるか別リポジトリに切り出すか）は未決事項であり、Milestone 2 で決定します。詳しい判断根拠については[設計ドキュメント](/handbook/engineering/infrastructure-platforms/developer-experience/design-documents/performance_contracts/)を参照してください。

### フロントエンド / UI コントラクト {#frontend--ui-contracts}

フロントエンドのパフォーマンスコントラクトについては、SiteSpeed バジェットを用いた軽量で開発者中心のワークフローをサポートしています。主な設計方針は以下のとおりです。

- バジェットは `sitespeed-measurement-setup` リポジトリの `performance/` ディレクトリ内に、テスト URL リストと並べて配置します。これにより URL とバジェットをまとめてバージョン管理でき、開発者がローカルで実行するのも容易になります。
- メインリポジトリには CI の起点となる `performance.yml` エントリを配置し、`sitespeed-measurement-setup` サブモジュール内の環境別バジェットおよび任意のチーム別バジェットファイルを参照します。
- CI 実行時には、選択された環境バジェットと任意のチーム別バジェットがマージされます。マージのルールは意図的にシンプルに保たれており、SiteSpeed ネイティブのネスト形式を使用したうえで、各セクション内ではメトリクス単位でチーム設定が環境設定を上書きし、URL / エイリアス単位の上書き設定はセクション全体のデフォルト設定とは独立してマージされます。
- MR 単位での SiteSpeed 実行はデフォルトで参考扱い（advisory）となります（MR ジョブでは Browser-Performance パターンを用いてパイプライン内でローカルに SiteSpeed を実行し、`--budget.configPath` でマージ済みバジェットを渡します）。MR での実行は `allow_failure: true` となっており、MR ラベルまたは手動トリガーによるオプトイン方式です。

```mermaid
flowchart LR
  subgraph APP[App Repo]
    CONTRACT[performance.yml]
  end

  subgraph SUBMODULE[sitespeed-measurement-setup]
    URLS[URL suites]
    BUDGETS[budget JSONs]
  end

  subgraph RUNNER[CI Runner - Browser Performance Job]
    VALIDATE[Schema validation]
    MERGE[merge_budgets.js]
    SITESPEED[SiteSpeed run\n--budget.configPath merged.json]
  end

  subgraph REPORTING[Reporting / Analysis]
    ARTIFACTS[Artifacts]
    AI[AI analysis / MR comment]
    MR[Merge Request feedback]
  end

  CONTRACT --> VALIDATE
  CONTRACT --> MERGE
  BUDGETS --> MERGE
  URLS --> SITESPEED
  MERGE --> SITESPEED
  SITESPEED --> ARTIFACTS
  ARTIFACTS --> AI
  AI --> MR
  SITESPEED --> AI
```

`sitespeed-measurement-setup` リポジトリ内のファイルとヘルパー（レイアウト例）:

```plaintext
performance/
  README.md
  schema/budget.schema.json
  budgets/
    default.json
    environments/{production,staging,mr}.json
    teams/{<team>.json}
  scripts/
    validate_budget.js
    merge_budgets.js
```

`validate_budget.js` は JSON スキーマ検証を実行し、`merge_budgets.js` は「チーム設定で環境設定を上書きする」ルールに従ってマージ済みバジェット JSON を生成します。バジェットを変更する PR では CI でこのバリデーターを実行することを推奨します。

開発者のフロー（概要）:

1. 開発者が `sitespeed-measurement-setup` 内の URL リストとバジェットを編集し、MR を作成します。
2. MR ジョブ（オプトイン）が環境バジェットとチームバジェットをマージし、レビューアプリの URL に対してジョブ内でローカルに SiteSpeed を実行して、アーティファクトと `browser_performance` レポートを生成します。
3. このジョブは参考扱いです。厳格な強制へ移行する前に、バジェットを段階的に調整していきます。

## `performance.yml` コントラクト {#the-performanceyml-contract}

`performance.yml` ファイルは本システムの単一のエントリーポイントであり、コントラクトツール、負荷テストの実行、および AI 分析を駆動します。このファイルでは以下の項目を定義します。

- コントラクトのメタデータ（バージョン、サービスの識別情報と説明）
- フロントエンド設定（名前空間化された `frontend` オブジェクト: budgets、teams、default_budget、任意の `enabled`）。フロントエンドバジェットのマージルール（`(url,metric)` の競合時にチーム設定が環境設定を上書きする）も、フロントエンドバジェットオブジェクトの解釈仕様に含まれます
- バックエンドエンドポイントのカテゴリ（latency_p95_ms、latency_p99_ms、error_rate_threshold などのパフォーマンスメトリクスを紐付けた、名前付きのルートグループ）
  - パフォーマンスティア（一般的なサービスの類型向けに、初期設定の目安となるメトリクス値を提供する任意のプリセット）
- リソースバジェット（memory_limit_mb、cpu_limit_cores、connection_pool_max）
- SLI マッピング（Prometheus のメトリクス名、ラベルのマッピング、metrics_namespace/component）
- 検証 / スキーマのメタデータ（コントラクトが所定の構造に準拠していることを確認するためのスキーマバージョンとバリデーター参照）
- 追加のサブシステムメトリクス（データベースや外部依存関係など、必要に応じてサービスごとに定義可能）

## スキーマ定義 {#schema-definition}

`performance.yml` コントラクトは以下のセクションで構成されます。

### コントラクト定義（必須） {#contract-definition-required}

スキーマのバージョン管理データを提供し、コントラクトが現行バージョンに準拠しているかを検証できるようにするセクションです。

```yaml
version: "1.0"
service:
  name: "example-service"
  description: "Example modular feature performance contract"
```

| element | description |
| ---- | ----------- |
| `version` | 互換性追跡のためのスキーマバージョン |
| `service` | サービスの識別情報（name、description） |

### フロントエンド: SiteSpeed パフォーマンスバジェット {#frontend-sitespeed-performance-budgets}

SiteSpeed バジェットを使ったフロントエンドワークフローをパイロット運用しています。基本的な考え方は、SiteSpeed の URL スイートとそのバジェットを `sitespeed-measurement-setup` リポジトリにまとめておき、開発者が同じ PR で URL とバジェットを更新できるようにすることです。メインリポジトリ（ルート）には引き続き `performance.yml` エントリを保持し、これがサブモジュールを指して、CI 実行時に環境バジェットとチームバジェットを選択します。

`performance.yml` エントリの例（起点 — 名前空間化されたフロントエンド設定）:

```yaml
frontend:
  enabled: true            # optional: presence of `frontend` can imply enabled; set false to opt-out
  budgets:
    production: testrunner/sitespeed-measurement-setup/performance/budgets/environments/production.json
    staging:   testrunner/sitespeed-measurement-setup/performance/budgets/environments/staging.json
    mr:        testrunner/sitespeed-measurement-setup/performance/budgets/environments/mr.json
  teams:
    rapid-diffs:
      url_dir: testrunner/sitespeed-measurement-setup/gitlab/desktop/urls
      budget:  testrunner/sitespeed-measurement-setup/performance/budgets/teams/rapid-diffs.json
  default_budget: mr
```

動作に関する補足:

- CI ランナーは、選択された環境バジェットと任意のチーム別バジェットを決定論的なルールでマージします。バジェットには SiteSpeed ネイティブのネスト形式を使用し、各セクション内ではメトリクス単位でチーム設定が環境設定を上書きします。URL / エイリアス単位の上書き（例: `"CodeReview_MR_List": { ... }`）は、セクション全体のデフォルト設定とは独立してマージされます。マージ後の JSON は `--budget.configPath` で SiteSpeed に渡されます。
- MR 単位での実行は参考扱い（`allow_failure: true`）であり、Browser-Performance ジョブのパターンに従ってレビューアプリの URL に対しローカルで SiteSpeed を実行します。バジェットの調整段階でのデータの大量流入を防ぐため、初期パイロットでは MR 実行の結果を中央の sitespeed-runway ランナーへ送信しないようにしています。
- `sitespeed-measurement-setup` リポジトリの `performance/` 配下には、バジェットファイルのサンプル、JSON スキーマ、および 2 つのヘルパースクリプト（`validate_budget.js`、`merge_budgets.js`）が用意されています。バジェットファイルの変更時には CI でバリデーションを実行することを推奨します。

注: スキーマは `frontend` オブジェクトを受け付けます。このオブジェクトが存在すること自体がフロントエンドコントラクトの設定を意味しますが、必要に応じて任意の `enabled` ブール値を使って明示的にオプトアウトまたはオプトインすることも可能です。

### バックエンドエンドポイント {#backend-endpoints}

各エントリは、類似したパフォーマンス特性を持つエンドポイントのカテゴリを表します。同一カテゴリ内のルートはレイテンシ目標を共有します。

```yaml
endpoints:
  fast_reads:
    description: >
      Single item lookup by ID. Simulates one indexed DB read.
      This is the most common call pattern in the Artifact Registry.
    routes:
      - "GET /api/v1/items/{id}"
    metrics:
      latency_p95_ms: 100
      latency_p99_ms: 250
      error_rate_threshold: 0.001
```

各エンドポイントカテゴリには次の要素があります。

| element | description |
| ---- | ----------- |
| `description` | エンドポイントの人間が読める説明 |
| `routes` | テスト対象の API ルート |
| `metrics` | 対象ルートに対して測定するパフォーマンス目標 |

#### パフォーマンスティア {#performance-tiers}

パフォーマンスティアは、一般的なサービスの類型（アーキタイプ）向けに初期設定の目安となるデフォルト値を提供します。対象エンドポイントに最も近いティアを選択し、実際のベースラインデータに基づいて調整してください。

- **Tier 1: Fast Reads** - データベースクエリを伴わない、またはインデックス化された最小限のルックアップだけの単純な読み取り（ヘルスチェック、ステータスエンドポイント）

```yaml
metrics:
  latency_p95_ms: 100
  latency_p99_ms: 250
  error_rate_threshold: 0.001
```

- **Tier 2: Standard Reads** - データベースクエリ、結合（join）、または中程度の計算を伴う読み取り操作

```yaml
metrics:
  latency_p95_ms: 500
  latency_p99_ms: 1000
  error_rate_threshold: 0.005
```

- **Tier 3: Write Operations** - 書き込み操作と複数ステップのトランザクション — 作成・更新・削除のエンドポイント、および複数サービスにファンアウトする操作

```yaml
metrics:
  latency_p95_ms: 1500
  latency_p99_ms: 3000
  error_rate_threshold: 0.01
```

- **Tier 4: Git Operations** - Git プロトコル操作（clone、pull、push、ls-remote）

```yaml
metrics:
  latency_p95_ms: 5000
  latency_p99_ms: 10000
  error_rate_threshold: 0.001
```

### リソース {#resources}

このセクションは、テスト環境のリソース制約を定義します。現在は情報提供目的のみで、強制は将来のイテレーションで予定されています。

```yaml
resources:
  memory_limit_mb: 256
  cpu_limit_cores: 0.5
  # Maximum concurrent connections from the service's outbound pool.
  # Maps to bench.textproto Outbound.Backend.PoolConfig.max_open.
  connection_pool_max: 10
```

### 追加のサービスメトリクス {#additional-service-metrics}

サービスが依存するサブシステムのメトリクスを、それぞれ専用のセクションで定義します。現在は情報提供目的のみで、強制は将来のイテレーションで予定されています。

サービスがデータベースに依存している場合は、次のように定義できます。

```yaml
database:
  # Maximum query latency at the 95th percentile (milliseconds).
  query_latency_p95_ms: 30
  # Hard limit on DB queries per inbound request. N+1 queries violate this.
  max_queries_per_request: 5
```

### SLI マッピング {#sli-mapping}

各コントラクトのエンドポイントカテゴリを、サービスが LabKit v2 経由で出力する Prometheus のメトリクス名とラベル値にマッピングします。これにより、ツール（ダッシュボード、アラート、検証スクリプト）はサービスのソースコードを調べることなく、適切な時系列データを見つけられます。

```yaml
sli_mapping:
  metrics_namespace: gitlab
  component: api

  fast_read:
    requests_total_metric: gitlab_http_requests_total
    duration_metric: gitlab_http_request_duration_seconds
    endpoint_id_label: "GET /api/v1/items/{id}"
    feature_category_label: artifact_registry
```

#### LabKit v2 と SLI マッピング {#labkit-v2-and-sli-mapping}

LabKit v2 は、Go サービス向けの GitLab の標準プラットフォームライブラリです。`sli_mapping` セクションが直接参照するメトリクス名、ラベル規約、SLO に整合したヒストグラムバケットを提供します。すでに LabKit を使用しているサービスは、計装の変更を一切行わずにパフォーマンスコントラクトを導入できます。サービスが出力するメトリクスは、AI 支援による実行後分析のために、オブザーバビリティスタックで自動的に利用可能になります。

## 採用ワークフロー {#adoption-workflow}

{{% alert title="マイルストーン 2 で対応予定" color="info" %}}
導入ワークフローとツールは Milestone 2（MVP）で利用可能になります。このセクションは、ツールの準備が整い次第、詳しい手順で更新されます。
{{% /alert %}}

### クイックスタート（予定） {#quick-start-planned}

1. **コントラクトをスキャフォールドする** - スキャフォールド CLI を使って、出発点となる `performance.yaml` を生成します
2. **目標をカスタマイズする** - サービスの特性に基づいて、レイテンシ、エラー率、リソースの目標を調整します
3. **CI 連携を追加する** - パフォーマンスコントラクトの CI テンプレートを `.gitlab-ci.yml` に取り込みます
4. **検証して反復する** - 変更をプッシュし、MR でコントラクトの検証結果を確認します

### CI インテグレーション（予定） {#ci-integration-planned}

```yaml
# .gitlab-ci.yml
include:
  - project: 'gitlab-org/quality/performance-contracts'
    file: '/templates/performance-contract.yml'
```

## LabKit にまだないメトリクスの扱い {#handling-metrics-not-yet-in-labkit}

{{% alert title="開発中" color="warning" %}}
LabKit がまだメトリクスを出力していないパフォーマンスの側面を扱うためのガイダンスは、[#4406](https://gitlab.com/gitlab-org/quality/quality-engineering/team-tasks/-/work_items/4406) で開発中です。
{{% /alert %}}

LabKit がまだカバーしていないパフォーマンスの側面については、次のようにします。

- **ギャップを文書化する** - 不足しているメトリクスを、コメントとしてコントラクトに記載します
- **プレースホルダー値を使う** - 期待される動作に基づいて目標を定義します
- **計装作業を追跡する** - LabKit に不足しているメトリクスを追加するための Issue を作成します
- **デプロイ後に検証する** - 計装が利用可能になるまで、代替の検証方法を使用します

## AI インテグレーション {#ai-integration}

パフォーマンスコントラクトは、[GitLab Skills リポジトリ](https://gitlab.com/gitlab-org/ai/skills)で公開されているスキルを通じて GitLab Duo と連携します。これにより、AI コーディングアシスタントは以下の情報を活用できます。

- 具体的かつ機械可読なパフォーマンスルール
- レイテンシバジェットおよびリソース制約の把握
- パフォーマンステストを適用すべきタイミングのガイダンス
- 機能面のコントラクトテストへのリンク（構造面とパフォーマンス面の両方を網羅するため）

## 関連リソース {#related-resources}

- **Epic**: [&387 Performance contracts for Modular Features](https://gitlab.com/groups/gitlab-org/quality/-/work_items/387)
- **設計ドキュメント**: [Performance Testing for Modular Features - Design Decisions](/handbook/engineering/infrastructure-platforms/developer-experience/design-documents/performance_contracts/)
- **POC リポジトリ**: [perf-contract-poc](https://gitlab.com/gl-dx/performance-enablement/demos/perf-contract-poc)
- **POC ウォークスルー**: [動画ウォークスルー](https://drive.google.com/file/d/1bz2IwUE80H0MspLT0-TiFj3poWaEa9Cc/view?usp=drive_link)
- **パフォーマンステストツール**: [ツール選定ガイド](/handbook/engineering/testing/performance-tools/)

## フィードバックと質問 {#feedback-and-questions}

これは現在進行中の開発作業です。質問やフィードバックがあれば次のいずれかへどうぞ。

- [&387](https://gitlab.com/groups/gitlab-org/quality/-/work_items/387) にコメントする
- Performance Enablement チームに連絡する
- `#g_performance-enablement` Slack チャンネルのディスカッションに参加する
