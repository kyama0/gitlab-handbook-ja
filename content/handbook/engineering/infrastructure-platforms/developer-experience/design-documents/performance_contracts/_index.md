---
title: "モジュラー機能向けのパフォーマンステスト"
description: "モジュラー機能サービスにおいてシフトレフトでのリグレッション検出と AI 支援分析を実現する、コントラクトベースのパフォーマンステスト手法に関する設計ドキュメント"
status: accepted
creation-date: "2026-04-21"
authors: [ "@AndyWH" ]
coach:
dri: ["@AndyWH"]
approvers: []
owning-stage: "~stage::developer-experience"
participating-stages: []
toc_hide: true
upstream_path: /handbook/engineering/infrastructure-platforms/developer-experience/design-documents/performance_contracts/
upstream_sha: 7b4218e2684ab0e2d919cef32fcfba84065bf46b
lastmod: "2026-06-05T10:08:12-07:00"
translated_at: "2026-06-06T12:00:00Z"
translator: claude
stale: false
---

{{< engineering/design-document-header >}}

[[_TOC_]]

## 用語集 {#glossary}

| 用語 | 定義 |
| ---- | ---------- |
| Performance contract | モジュラー機能サービスのパフォーマンス目標を記述した `performance.yaml` ファイル。CI で自動的に検証される |
| Modular Feature | モジュラー機能アーキテクチャ（Runway、Bench、LabKit v2）上に構築されたスタンドアロンの GitLab サービス |
| Contract tooling | スキーマ検証、環境管理、およびコントラクトに基づく負荷テストの実行を担うツール。CPT が選定されている（[#4407](https://gitlab.com/gitlab-org/quality/quality-engineering/team-tasks/-/work_items/4407)を参照） |
| SLI | Service Level Indicator - サービスパフォーマンスの特定の側面を測定するメトリクス |
| LabKit v2 | Go サービス向けの GitLab 標準プラットフォームライブラリ。メトリクス名、ラベル規約、および SLO に整合したヒストグラムバケットを提供する |
| CPT | Component Performance Testing - コントラクトツールの実行環境基盤およびテストランナー |
| Performance model | 個々のサービスコントラクトを集約して構築される、組み合わせ可能なシステムレベルの GitLab パフォーマンス特性ビュー |

## エグゼクティブサマリー {#executive-summary}

GitLab がモジュラー機能アーキテクチャへ移行するにあたり、パフォーマンステストにも新たなアプローチが求められています。単一のモノリシックな対象をテストするのではなく、各モジュラー機能サービスが自身のパフォーマンス目標を定義した `performance.yaml` コントラクトを持ちます。このコントラクトをもとにサービス単位で CI での自動検証、負荷テストの実行、および AI 支援分析を行い、マージ前にリグレッションを検出するシフトレフトのフィードバックループを構築します。

サービス単位のコントラクトアプローチは、組み合わせ可能な（コンポーザブルな）GitLab のパフォーマンスモデルに向けた第一歩でもあります。各コントラクトが成熟して安定すれば、起こり得るすべての組み合わせに対して網羅的な統合テストを実行しなくても、コントラクトを集約することでサービスを組み合わせた際のシステム全体のパフォーマンスを推論できるようになります。

実装の進捗は [&387 Performance contracts for Modular Features](https://gitlab.com/groups/gitlab-org/quality/-/work_items/387) で追跡しています。

## 課題の説明 {#problem-statement}

これまで GitLab のパフォーマンステスト戦略は、稼働中の GitLab インスタンス全体に負荷をかけるという、単一の統合環境に対するテストに依存してきました。GitLab がモノリスだった頃はこれで機能していましたが、Modular GitLab と Modular Features（モジュラー機能）への移行に伴い、テストを取り巻く前提が根本から変わります。

GitLab が独立してデプロイ可能なモジュラー機能サービスへと分割されるにつれ、以下の 2 つの明確な課題が浮上します。

- **組み合わせマトリクスの問題（テストインフラ）:** 単一だったテスト対象が、多様な組み合わせを取り得る多数のモジュラーサービスへと変化します。すべての組み合わせをテストするのは現実的ではありません。マトリクスが膨大になり、ある変更に対してどの組み合わせをテストすべきかの判断が曖昧になるうえ、組み合わせをまたいだ結果の解釈も複雑になるためです。
- **共通言語の問題（システム全体の推論）:** モジュラー機能サービスにとって「良好なパフォーマンス」とは何かを表す、機械可読な共通定義が存在しません。これがないと、チーム間で一貫した目標を設定できず、AI コーディングエージェントもパフォーマンス要件を把握できず、デプロイ設定のリソース制限が本来の目標値から乖離し、システム全体のパフォーマンスを論理的に評価することもできません。

パフォーマンスコントラクトは、この 2 つの課題を同時に解決します。各サービスが自身のコントラクトを定義することで、あらゆる組み合わせを網羅的にテストする必要がなくなります。同時に、CI での自動検証や AI エージェントからの参照が可能で、将来はシステム全体のパフォーマンスモデルへと合成できる、パフォーマンス期待値の「共通言語」を確立します。

## 目標 {#goals}

### 現在 (マイルストーン 1-4) {#current-milestone-1-4}

- どのモジュラー機能サービスでも導入できる、安定したバージョン管理付きの `performance.yaml` スキーマを定義する
- モジュラー機能チーム向けのセルフサービス機能として、すべての MR で CI 上でのコントラクト検証と負荷テスト実行を自動化する
- テスト結果の AI 支援分析を開発者へのフィードバックとして MR 上に提示する
- 1 日未満で導入できるよう、再利用可能な CI テンプレートとスキャフォールディングを提供する

### 将来の方向性 {#future-direction}

- **コントラクトの合成** - 個々のサービスコントラクトを統合ビューに集約し、網羅的な組み合わせテストを行わずにシステムレベルのパフォーマンスを推論できるようにする。これが GitLab パフォーマンスモデルの土台となる。
- **GitLab のパフォーマンスモデル** - 合成されたコントラクトと観測メトリクスから導き出される、全モジュラー機能にわたる GitLab のパフォーマンス特性の生きた機械可読モデル。
- **ローカル開発環境での実行** - MR を作成する前に開発者がローカル環境に対してコントラクトテストを実行できるようにし、パフォーマンスのフィードバックをさらに前倒し（シフトレフト）する。

## 対象外 {#non-goals}

- 環境管理はコントラクトスキーマ自体のスコープ外とする（コントラクトは _何を_ 測定するかを定義するものであり、環境を _どのように_ プロビジョニングするかは扱わない）
- ローカル開発環境でのテストは将来の方向性であり、現在のエピックのスコープには含めない
- 本番環境の完全な SLO 管理（コントラクトは SLO の参考情報にはなるが、SLO を代替するものではない）
- コントラクトの合成およびパフォーマンスモデルは将来の方向性であり、現在のエピックのスコープには含めない

## アーキテクチャ {#architecture}

[パフォーマンスコントラクトのハンドブックページ](/handbook/engineering/testing/performance-contracts/)では、開発者へのフィードバックが生成されるまでにどの処理がどの順序で行われるかという、コントラクトテスト実行の論理フローを示しています。これに対し、以下の図はどのリポジトリがどのコンポーネントを所有し、それらがどう接続されるかという構造面のビューを示しています。

```mermaid
flowchart TD
  subgraph SERVICE_REPO[Service Repository]
    CONTRACT[performance.yaml]
    CI_CONFIG[.gitlab-ci.yml\n+ CI template include]
  end
  subgraph CPT_REPO[CPT - Component Performance Testing]
    VALIDATION[Schema Validation]
    ENVMAN[Environment Management]
    LOAD[Load Testing / k6]
    AI_ANALYSIS[AI Analysis]
  end
  subgraph GITLAB_PLATFORM[GitLab Platform]
    MR[Merge Request]
    OBS[Observability Stack]
    TEST_ENV[Test Environment]
  end
  subgraph AI_ECOSYSTEM[AI Ecosystem]
    SKILL[Performance Contract Skill\ngitlab-org/ai/skills]
    DUO[GitLab Duo\nCoding Assistant]
  end
  CI_CONFIG -- triggers downstream pipeline --> CPT_REPO
  CONTRACT -- read by --> VALIDATION
  CONTRACT -- read by --> AI_ANALYSIS
  VALIDATION --> LOAD
  ENVMAN -- standup/teardown --> TEST_ENV
  LOAD -- performance tests --> TEST_ENV
  TEST_ENV -- metrics --> OBS
  LOAD --> AI_ANALYSIS
  OBS --> AI_ANALYSIS
  AI_ANALYSIS -- posts results --> MR
  SKILL -- informs --> DUO
  DUO -- assists developer --> SERVICE_REPO
  DUO -- assists analysis --> AI_ANALYSIS
```

### フロントエンド: SiteSpeed の構造ビュー {#frontend-sitespeed-structural-view}

ハンドブックページにはコントラクトタイプ別の詳細なフローを掲載していますが、バジェットと URL スイートの配置場所や、それらが MR 単位の実行および任意の中央集約にどう渡されるかを把握できるよう、フロントエンドのフローを以下にも再掲します。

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

## スキーマ設計の決定事項 {#schema-design-decisions}

### 決定: エンドポイントのカテゴリを自由形式のラベルとする {#decision-endpoint-categories-as-free-form-labels}

**コンテキスト:** `endpoints` セクションでは、API ルートをパフォーマンスのカテゴリごとにグループ化します。ここでの論点は、カテゴリ名（`fast_reads`、`standard_reads`、`writes`）を固定の enum にすべきか、自由形式のラベルにすべきかという点です。

**決定:** 自由形式のラベルとします。各チームはサービスの特性や意味合いに合わせてカテゴリ名を自由に付けられます。パフォーマンスティア（後述）が推奨デフォルト値を提供しますが、スキーマ側で強制はしません。

**根拠:** 固定の enum にすると、新しいサービスの類型が見つかるたびにスキーマの変更が必要になります。自由形式のラベルにすることで、ティアシステムによるガードレールを提供しつつ、各チームが柔軟に表現できるようになります。

**ステータス:** Accepted

---

### 決定: パフォーマンスティアをスキャフォールディングのデフォルトとする {#decision-performance-tiers-as-scaffolding-defaults}

**コンテキスト:** 新規サービスには、初期目標の根拠となる本番データが存在しません。各チームがゼロから目標値をひねり出さなくても済むよう、出発点となる目安を提供する必要があります。

**決定:** 推奨されるレイテンシ / エラー率のデフォルト値に対応付けた、名前付きのパフォーマンスティアを定義します。チームはいずれかのティアを出発点として選択し、そこから調整を行います。

**根拠:** ティアには、一般的なサービスの類型において「どの程度であれば良好か」という組織の知見が集約されています。これにより、最初のコントラクトを作成する際の認知負荷を下げられます。

**ステータス:** 開発中 - [#4406](https://gitlab.com/gitlab-org/quality/quality-engineering/team-tasks/-/work_items/4406)を参照

**未決事項:** ティアの捉え方（メンタルモデル）として最適なのは、レイテンシバジェット、サービスの類型、SLO クラス、あるいは別の概念のどれか？

---

### 決定: `resources` および `database` セクションを MVP では任意とする {#decision-resources-and-database-sections-are-optional-for-mvp}

**コンテキスト:** リソース制限やデータベース制約の定義は有用ですが、それらを強制する仕組みはまだ固まっていません。

**決定:** MVP では両セクションとも任意（オプション）とします。意図を明文化するために記述しておくことは可能ですが、強制の仕組みが実装されるまではバリデーションで CI をブロックしません。

**根拠:** まだ強制できないセクションを必須にしてしまうと、検証されているかのような誤った安心感を与えてしまいます。任意セクションにすることで、強制機能の実装を進めつつ、各チームが先行して目標値の文書化を始められます。

**ステータス:** MVP として Accepted。強制の仕組みは TBD。

**未決事項:** `database` セクション（例: `max_queries_per_request`）には、explain ジョブによる実行後分析が必要になる。既存の Database チームの explain ジョブツールとどのように連携させるか？

---

### 決定: `sli_mapping` は LabKit v2 のメトリクス名を直接参照する {#decision-sli_mapping-references-labkit-v2-metric-names-directly}

**コンテキスト:** コントラクトでは、パフォーマンス目標を観測可能な Prometheus メトリクスに対応付ける必要があります。LabKit v2 は Go サービス向けに標準化されたメトリクス名を提供しています。

**決定:** `sli_mapping` セクションでは LabKit v2 のメトリクス名を直接参照します。LabKit v2 を使用していないサービスでは、同等のメトリクス名を手動で指定する必要があります。

**根拠:** LabKit v2 はモジュラー機能サービスの標準ライブラリです。直接参照することで変換レイヤーが不要になり、計装の標準仕様とコントラクトの整合性を常に維持できます。

**ステータス:** Accepted

---

### 決定: スキーマの正式な配置場所はツールの選定完了まで保留する {#decision-schema-canonical-location-deferred-pending-tooling-selection}

**コンテキスト:** スキーマのテンプレートファイルには、バージョン管理や検証ツールからの参照、新規サービスへのインポートを行える恒久的な配置場所が必要です。

**決定:** マイルストーン 1 の期間中は、スキーマを暫定的に[ハンドブックページ](/handbook/engineering/testing/performance-contracts/)で管理します。正式な配置場所は、[#4407](https://gitlab.com/gitlab-org/quality/quality-engineering/team-tasks/-/work_items/4407) で環境管理ツールが選定された後に決定します。

**根拠:** スキーマの配置場所はツールの選定結果と密接に関わるため、ツールが決まる前に場所を固定すると、後から影響の大きい移行が発生するリスクがあります。

**ステータス:** [#4407](https://gitlab.com/gitlab-org/quality/quality-engineering/team-tasks/-/work_items/4407) 待ち

---

### 決定: フロントエンド設定を `performance.yml` の `frontend` 配下に名前空間化する {#decision-namespace-frontend-configuration-under-frontend-in-performanceyml}

**コンテキスト:** フロントエンドのコントラクトには関連する複数の設定フィールド（budgets、teams、default）が必要であり、将来のオプション追加に向けて拡張可能である必要があります。

**決定:** フロントエンド関連の設定はすべて `performance.yml` 内の `frontend` オブジェクト配下にまとめます。このオブジェクトが存在すること自体がフロントエンドコントラクトの設定を意味し、明示的にオプトアウトしたい場合は任意の `enabled` ブール値を使用できます。

**根拠:** 名前空間を分けることで関連設定が整理され、スキーマの将来的な拡張が容易になり、トップレベルに無関係なキーが並ぶのを防げます。

**ステータス:** Accepted

## 環境とツールの決定事項 {#environment-and-tooling-decisions}

### 決定: 環境管理ツールの選定 {#decision-environment-management-tooling-selection}

**コンテキスト:** コントラクトテストでは、MR ごとにテストを実行するための一時環境が必要です。第一候補として CPT (Component Performance Testing) を評価しました。

**決定:** MR 単位でのコントラクト実行の環境基盤として CPT を正式採用します（[#4407](https://gitlab.com/gitlab-org/quality/quality-engineering/team-tasks/-/work_items/4407) で評価済み）。

**根拠:**

- CPT の Docker および CNG デプロイパスが、すでにモジュラー機能サービスのデプロイパターンを網羅している
- GCP 上に 2 台の VM（テスト対象サービス用と k6 用）をプロビジョニングするモデルは、MR 単位の実行において十分に許容範囲内である
- 環境管理を行える有力な代替ツールが他に存在しない（Sitespeed はテスト実行を担うツールであり環境プロビジョニング機能を持たないため、将来フロントエンド / UX のコントラクトメトリクスを補完する用途に適している）

**検討した選択肢:**

| 選択肢 | 長所 | 短所 |
| ------ | ---- | ---- |
| CPT | 同一チームが所有、実績のある環境管理、Docker / CNG サポート、k6 連携済み | `performance.yaml` を入力として受け取り、k6 シナリオを動的生成するための改修が必要 |
| 専用の新規ツール | コントラクト専用に最適設計できる | 開発コストと保守負荷が高く、現時点で環境管理機能が存在しない |
| Runway のエフェメラル環境 | 本番環境に近い | セットアップが複雑で、コストと可用性に課題がある |
| Sitespeed | フロントエンドテストで広く普及している | 環境管理の課題は解決できない。UX / フロントエンドのコントラクトメトリクス向けの将来的な補完ツールとして適している |

**ステータス:** Accepted - [#4407](https://gitlab.com/gitlab-org/quality/quality-engineering/team-tasks/-/work_items/4407)を参照

**マイルストーン 2 (タスク 2.1) で対応すべき実装上のギャップ:**

- `performance.yaml` から k6 シナリオへの変換機能を CPT にネイティブ実装する
- スキーマ検証の配置場所（CPT 内に置くか別リポジトリにするか） - パイロットチームの導入を通じて具体的な再利用シナリオが見えてくるまで保留
- CI の合否ゲーティングと構造化レポート - マイルストーン 4（タスク 4.2a/4.2b）へ延期。MVP では MR コメントでのフィードバックで十分

---

### 決定: スキーマ検証のアプローチ {#decision-schema-validation-approach}

**コンテキスト:** 構造上および意味上のエラーを早期に検出するため、負荷テストを実行する前にコントラクトを検証する必要があります。

**決定:** (1) `check-jsonschema` による JSON スキーマ構造検証と、(2) セマンティックチェック（p99 ≥ p95、ルートの重複がないこと、SLI 参照が有効であること、リソース上限 ≥ リクエスト値であること）の 2 段階検証を行います。

**根拠:** 構造検証とセマンティック検証を分離することで、エラー原因の特定が容易になり、それぞれの検証ロジックを独立して保守できるようになります。

**ステータス:** Accepted（POC で実装済み）

## AI 統合の決定事項 {#ai-integration-decisions}

### 決定: GitLab Skills リポジトリにパフォーマンスコントラクトのスキルを公開する {#decision-publish-a-performance-contract-skill-to-the-gitlab-skills-repo}

**コンテキスト:** AI コーディングアシスタントがコントラクトに準拠したコードを生成したり、コントラクトテストの結果を分析したりするには、パフォーマンスコントラクトの仕様を把握している必要があります。

**決定:** コントラクトのフォーマット、スキーマ、テスト実行方法、および機能コントラクトテストへのリンクを網羅したスキルを作成し、[GitLab Skills リポジトリ](https://gitlab.com/gitlab-org/ai/skills)に公開します。

**根拠:** 共有リポジトリにスキルを配置すれば、すべてのモジュラー機能リポジトリのエージェントから参照でき、コントラクトシステムの進化に伴う更新も 1 か所で完結します。

**ステータス:** マイルストーン 4 で予定（マイルストーン 1 完了時にスキーマが固まり次第、着手可能）

**未決事項:** 実行後分析を行う際、AI エージェントはオブザーバビリティスタックへどのようにアクセスするのか？どのようなデータをどの形式で取得できるのか？

## 未決事項 {#open-questions}

現在検討中の未決事項は [&387](https://gitlab.com/groups/gitlab-org/quality/-/work_items/387) で追跡しています。設計上の主な未解決の論点は以下のとおりです。

1. **スキーマ変更のガバナンス** - コントラクトツールのリポジトリ内で正式なテンプレートや検証ルールを更新する際、導入済みの全サービスに影響する変更はどのようなプロセスでレビュー・周知するのか？破壊的変更と非破壊的変更はそれぞれ誰が承認するのか？
2. **新規サービスの初期目標値** - 本番データが存在しない新規サービスにおいて、初期の p95/p99 目標値をどのように決めるか？
3. **SLO との関係** - コントラクトのしきい値を SLO から導き出すべきか、それともコントラクトから SLO を導き出すべきか？
4. **複数コントラクト vs 環境別セクション** - テスト環境（CI、staging、local）ごとに別々のコントラクトファイルを用意すべきか、1 つのファイル内に環境別のセクションを設けるべきか？
5. **データベースセクションの強制方法** - `max_queries_per_request` はどのように強制するか？Database チームの explain ジョブと連携させるか？

## 参考資料 {#references}

- **エピック**: [&387 Performance contracts for Modular Features](https://gitlab.com/groups/gitlab-org/quality/-/work_items/387)
- **ハンドブックページ**: [Performance Contracts](/handbook/engineering/testing/performance-contracts/)
- **POC リポジトリ**: [perf-contract-poc](https://gitlab.com/gl-dx/performance-enablement/demos/perf-contract-poc)
- **POC ウォークスルー**: [動画ウォークスルー](https://drive.google.com/file/d/1bz2IwUE80H0MspLT0-TiFj3poWaEa9Cc/view?usp=drive_link)
- **関連する設計ドキュメント**: [Component Performance Testing](../component_performance_testing/)
- **関連する設計ドキュメント**: [Shift Left/Right Performance Testing](../shift_left_right_performance/)

### 注記: コントラクトの種類と SiteSpeed フロントエンドバジェット {#note-contract-types-and-sitespeed-frontend-budgets}

本設計ドキュメントでは、CPT を中心としたコントラクトモデルとアーキテクチャ上の決定事項について説明しています。具体的な利用パターンや設定例については、ハンドブックページの [Performance Testing for Modular Features](/handbook/engineering/testing/performance-contracts/)に「コントラクトの種類」セクションとフロントエンド向けの SiteSpeed サブセクションを追加しています。

フロントエンドパイロットの概要:

- SiteSpeed を用いた、開発者中心のフロントエンドパフォーマンスバジェットのワークフローをパイロット運用しています。開発者が 1 つの PR でバジェットと URL リストをまとめて更新できるよう、両者を `sitespeed-measurement-setup` リポジトリの `performance/` 配下に並べて配置しています。
- バジェットファイルは、ベースラインのデフォルト（`performance/budgets/default.json`）、環境別のオーバーライド（`performance/budgets/environments/*.json`）、および任意のチーム別オーバーライド（`performance/budgets/teams/*.json`）の 3 階層で構成されます。いずれも SiteSpeed ネイティブのネスト形式を使用します。CI 実行時には環境バジェットとチーム別オーバーライドがマージされ、各セクション内ではメトリクス単位でチーム設定が環境設定を上書きし、URL / エイリアス単位のオーバーライドはセクション全体のデフォルト設定とは独立してマージされます。
- MR 単位での実行は参考扱い（advisory）とし、レビューアプリの URL に対して `--budget.configPath` を指定してローカルで SiteSpeed を実行します。初期パイロットでは、データの無秩序な肥大化を防ぐため中央の sitespeed-runway サーバーへ MR 実行結果を送信しない構成としており、スケジュール実行や保護ブランチでの実行は後から段階的に昇格させる想定です。
- `sitespeed-measurement-setup` リポジトリの `performance/` 配下には、設定例、JSON スキーマ、およびヘルパースクリプト（`validate_budget.js`、`merge_budgets.js`）が含まれています。

`performance.yml` のフロントエンド設定例（名前空間化）:

```yaml
frontend:
  enabled: true            # optional: presence implies enabled; set false to opt-out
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

マージルールに関する補足: 環境バジェットと任意のチームバジェットは、SiteSpeed ネイティブのネスト形式のまま実行時にマージされます。各セクション内ではメトリクス単位でチーム設定が環境設定を上書きし、URL / エイリアス単位のオーバーライドはセクション全体のデフォルト設定とは独立してマージされます。

SiteSpeed の設定例や CI スニペットについてはハンドブックページを参照してください。本設計ドキュメントはアーキテクチャ上の決定事項と CPT のロードマップに焦点を当てています。
