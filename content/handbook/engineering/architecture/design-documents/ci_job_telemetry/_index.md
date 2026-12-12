---
title: CI ジョブのテレメトリレポート
status: proposed
creation-date: "2026-01-20"
authors: [ "@pedropombeiro" ]
coaches: [ "@fabiopitino" ]
dris: [ "@rutshah", "@golnazs" ]
owning-stage: "~devops::verify"
participating-stages: [ ~"devops::developer experience", ~"devops::analytics" ]
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/ci_job_telemetry/
upstream_sha: 268c06e14ae370d36a0ee4cc36d9feec84b6b906
translated_at: "2026-12-12T09:40:50+09:00"
translator: claude
stale: false
lastmod: "2026-12-12T04:55:53+05:30"
---

{{< engineering/design-document-header >}}

## サマリー {#summary}

この設計ドキュメントは、**サービスに依存しない GitLab 向けの OTLP テレメトリバックエンド** を提案し、その **最初のプロダクト機能として CI Job テレメトリ** を提供します。
CI Job テレメトリは、DevOps エンジニアに、OpenTelemetry (OTLP) 標準を使用して、CI Functions (ステップ)、リソース使用量、エラー診断などの CI ジョブ実行パフォーマンスへの可視性を提供します。

MVC は Grafana ダッシュボードを通じて内部チーム (DevExp を Customer 0 として) に提供しますが、長期的な目標は、GitLab.com、Self-Managed、Dedicated 上のすべての GitLab 顧客が利用できる **プロダクト機能** です。ユーザーはパイプライン動作を分析し、最適化の機会を特定し、AI を活用してパイプラインを改善できるようになります。
MVC のショートカット (たとえば、OIDC 認証、Grafana のみの可視化) は、長期的なプロダクトパスと互換性があるため、具体的に選択されています。

テレメトリバックエンドは、**サービスに依存しない OTLP トレースストア** 上に構築されています:
トレースは、[OTEL Collector の ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter) によって自動作成される汎用 [`otel_traces`](#clickhouse-schema) テーブルに格納されます。
一方、ドメイン固有の [マテリアライズドビュー](#clickhouse-schema) は、`ServiceName` でフィルタリングされた特定の用途のテーブルにデータをルーティングします。
このアーキテクチャにより、任意の GitLab コンポーネントが標準の OTLP トレースを送信でき、同じ取り込みパイプライン、ストレージ、クエリインフラの恩恵を受けることができます。

### CI ジョブテレメトリ — 最初の利用者 {#ci-job-telemetry--first-consumer}

大規模で複雑な CI/CD パイプラインを運用する際、チームには Docker イメージプル時間、Git 操作時間、キャッシュヒット/ミス率、アーティファクトアップロード/ダウンロード時間などのシステムレベルメトリクスへの可視性が必要です。
現在堅牢なソリューションは存在しません — 既存のアドホックな計装はジョブから実行され、メンテナンスが脆く、`after_script` ブロック後に発生する操作をキャプチャできません。

複数のソースが同じ CI ジョブのスパンに貢献します:

1. **Rails**: ジョブライフサイクルスパン (`job_lifecycle`、`job_pending`、`job_running`)
1. **Environment Service**：環境の配置、受け入れ判定、ライフサイクル、Run の追跡
1. **Runner**: 実行レベルメトリクス (CI Functions、リソース操作)

各コンポーネントは、標準の OTEL エクスポーターでテレメトリをバックエンドに直接プッシュします。認証には OIDC／ワークロードアイデンティティ（MVC）、長期的にはトークンベースのゲートウェイを利用します。
サービス統合の詳細は [Environment Service のテレメトリ](#workstream-job-router-telemetry)を参照してください。
CI Functions は、ジョブ内で所要時間を測るすべての操作を統一的に扱う抽象化です。次のものを含みます。

- 従来のジョブセクション (`prepare`、`script`、`after_script`)
- 組み込み操作 (image pull、cache restore、artifact upload)
- プラットフォームが新しい宣言型モデルを採用するにつれて、[CI Functions](https://docs.gitlab.com/ci/steps/)

このテレメトリシステムは、任意の CI Function タイプのタイミングとメタデータをキャプチャし、ジョブがどのように定義されているかに関係なく、包括的な CI/CD 可観測性の基盤を提供します。

## 主要な依存関係 {#key-dependencies}

このセクションでは、CI Job テレメトリに必要なコンポーネントとその現在のステータスを要約します。

### コンポーネントの利用可能性 {#component-availability}

| コンポーネント | オーナー | ステータス | タイムライン | 注 |
|-----------|-------|--------|----------|-------|
| OTEL Collector | Observability | 本番準備完了 | 利用可能 | [ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter) を持つ標準 OTEL Collector — `otel_traces` に書き込む。大規模ではトレース ID ベースのルーティングのために [負荷分散エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/loadbalancingexporter) を使用。単一のデプロイがすべてのテレメトリを処理。別個のエクスポーターパイプラインが異なる CH インスタンスに書き込む ([設計上の決定](#design-decisions) を参照)。 |
| ClickHouse インスタンス (Observability) | Observability | 有効 | [フェーズ 1](#phase-1-mvc-gitlabcom-hosted-runners) | 運用ダッシュボードとクロスサービストレース相関のための内部専用 ClickHouse インスタンス ([MR](https://gitlab.com/gitlab-com/gl-infra/observability/clickhouse-cloud/-/merge_requests/102)、2026-02-12 にマージ)。エンドユーザーに公開されない。 |
| 機能のネゴシエーションとトレースコンテキスト | CI Platform | `ci_job_telemetry` の背後で実装済み（ポーリング） | [フェーズ 1](#phase-1-mvc-gitlabcom-hosted-runners) | Rails が[サンプリング対象のポーリングジョブに `features.tracing` を追加](https://gitlab.com/gitlab-org/gitlab/-/blob/60d63b281b641ebcf59bc7ac7fed55f7fac88351/ee/app/models/ee/ci/build.rb#L194-203)します。サービス経由での作成時にコンテキストを渡す作業はフェーズ 2 に残っています。 |
| Runner の計装 | Runner Core | [進行中](https://gitlab.com/groups/gitlab-org/-/epics/20633) | [フェーズ 1](#phase-1-mvc-gitlabcom-hosted-runners)：約 3 週間（基本の計装が約 1 週間、CI Functions のスパンが約 2 週間） | テレメトリスパンを収集して OTEL Collector にプッシュします。Rails のポーリング時のトレースコンテキストは利用可能です。エンドツーエンドのロールアウトとエンドポイントの認証は引き続き検証が必要です。 |
| CI テレメトリ Materialized View | CI Platform | 未開始 | [フェーズ 3](#phase-3-insights-layer) | 自動作成された `otel_traces` テーブル上の `ci_job_telemetry_traces` MV ([スキーマ](#clickhouse-schema))。クエリパターンが確立されるまで延期。 |
| Rails ライフサイクルスパン | CI Platform / Pipeline Execution | `ci_job_telemetry` の背後で実装済み（ポーリング） | [フェーズ 1](#phase-1-mvc-gitlabcom-hosted-runners) | Rails が[ライフサイクルスパンを出力](https://gitlab.com/gitlab-org/gitlab/-/blob/60d63b281b641ebcf59bc7ac7fed55f7fac88351/ee/app/models/ee/ci/build.rb#L205-216)します。対象範囲の制約と、サービス経由の処理に対する変更案は [Rails 統合](#workstream-rails-integration)を参照してください。 |
| Environment Service のテレメトリ | Runner Core | 未着手 | [フェーズ 2](#phase-2-complete-telemetry-pipeline) | 環境の配置、ライフサイクル、Run のスパン（[Environment Service のテレメトリ](#workstream-job-router-telemetry)） |
| 認証ゲートウェイ | TBD | 未開始 | [フェーズ 2](#phase-2-complete-telemetry-pipeline) (Beyond GitLab.com ワークストリーム) | すべての runner の長期標準認証。MVC の OIDC ショートカットを置き換える |

### MVC タイムラインの制約 {#mvc-timeline-constraints}

- **ターゲット**: GitLab 内部 runner が `gitlab-org` プロジェクトのみをビルドする (Customer 0 ユースケース)。
  検証後、すべての GitLab.com Hosted Runner に拡張 (同じ信頼モデルとネットワークアクセス、より高いボリューム)。
- **当初の工数見積もり**：全工程で約 4〜5 週間。残作業の見積もりではありません。
  - Rails のポーリング時の `features.tracing` ペイロード：`ci_job_telemetry` の背後で実装済み（当初の見積もりは約 1 週間）
  - Runner の基本的な計装：`features.tracing` の読み取り、最初の `job_execution` スパン、組み込みステージのスパン（約 1 週間、着手済み）。Rails のポーリング時のコンテキストは利用可能
  - Runner の CI Functions スパン：約 2 週間（余裕を見た見積もり）→ 基本的な計装が終わった後に着手
- **ブロックの依存関係**:
  - ~~CI テレメトリ用 ClickHouse インスタンスの有効化~~ (完了 — [MR](https://gitlab.com/gitlab-com/gl-infra/observability/clickhouse-cloud/-/merge_requests/102) が 2026-02-12 にマージ)
  - OTEL Collector のデプロイ (標準コンポーネント、Observability が管理。すべてのテレメトリソース用の単一の既知のエンドポイント)

詳細な内訳は[チーム間の依存関係](#cross-team-dependencies)を参照してください。MVC 後のロードマップ（Environment Service のテレメトリ、顧客所有の Runner、Self-Managed／Dedicated）は[フェーズ 2](#phase-2-complete-telemetry-pipeline)と[フェーズ 3](#phase-3-insights-layer)を参照してください。

## 動機 {#motivation}

大規模で複雑な CI/CD パイプラインを運用する際、チームには **エンドツーエンドの CI ジョブ実行パフォーマンス** への包括的な可視性が必要です — パイプラインとジョブの実行時間だけでなく、ジョブが通過する各ステージの詳細な内訳が必要です:

- **スケジューリングとルーティング**: キュー時間、ルーティング決定、runner 割り当て遅延
- **環境準備**: Docker イメージプル時間、エグゼキュータセットアップ時間
- **ソースコード操作**: クローン/フェッチ時間、操作タイプ、使用パラメータ
- **キャッシュ**: ヒット/ミス率、キャッシュキーごとのダウンロード/アップロード時間
- **アーティファクト**: アップロード/ダウンロード時間とサイズ
- **スクリプト実行**: ユーザー定義のスクリプト実行 (`script`、`before_script`、`after_script` ブロック)
- **CI Functions**: ジョブが宣言型モデルに移行する個別の機能

この可視性は、**エグゼキュータタイプやジョブが steps/CI Functions モデルを使用するかに関係なく** 価値があります。すべての CI ジョブはすでに準備、git、cache、artifact、script ステージを通過します — Runner はすでにこれらを [ビルドセクション](https://docs.gitlab.com/runner/development/#log-a-build-section) として追跡しています。
CI Functions モデルはより細かい粒度を追加しますが、基礎的なテレメトリはすべてのジョブに適用されます。

これらのメトリクスは、別個のジョブログに手動でダイブすることなく、問題を早期に特定し、影響を評価するのに役立ちます。

### 顧客の声 {#customer-verbatim}

1. 「特定のジョブを分析するには、パイプラインに加えてジョブのより詳細な情報が必要です。次のパラメータがここで役立ちます: 期間 (ボトルネックを特定するためにログのセクションに分割される、カスタム折りたたみセクションを使用して、分析するためにジョブを別個のステップに分割することが可能)」 - [Epic #11835](https://gitlab.com/groups/gitlab-org/-/epics/11835#note_1631621923)

1. ユーザーは、ジョブログを通じてアプリケーション層で何が起こっているかしか見ることができません。
   根本原因を特定するには、ユーザーは GitLab のジョブレベルのデータを、同じ瞬間における runner とインフラレベルの情報と相関させる必要があります。

### 目標 {#goals}

- **プロダクト目標**: DevOps エンジニアが、GitLab.com、Self-Managed、Dedicated 上で、CI/CD パイプラインのパフォーマンスを分析し、ボトルネックを特定し、AI を活用してパイプラインを最適化できるようにする
- **MVC 目標**: DevExp チーム (Customer 0 として) に、すべての顧客に公開する前にテレメトリパイプラインを検証するための Grafana ダッシュボードを構築するためのデータを提供する
- 任意の GitLab コンポーネントがトレースを送信できる、サービスに依存しない OTLP テレメトリバックエンドを提供する
- GitLab Runner が、ジョブ中に実行された各ステージと CI Function の構造化テレメトリデータを報告できるようにする
- すべてのエグゼキュータタイプ、現在のジョブステージ、CI Functions モデルをサポートする柔軟なスキーマを設計する
- 効率的なクエリとトレンド分析のために、ClickHouse にテレメトリを格納する
- メトリクスがベースラインから逸脱したり、劣化トレンドを示したりした場合 (たとえば、キャッシュヒット率の低下、アーティファクトアップロード時間の増加) の自動アラートを有効にする
- ユーザーと AI エージェントが最適化の機会を特定できるようにする:
  - パイプラインのボトルネックとホットスポット
  - 並列化の機会
  - ジョブ待ち時間の削減
  - キャッシュヒット率の改善
  - ジョブ実行コストの削減 (CI 分、クラウドコスト)
  - 全体的なパイプライン期間の削減

### 非目標 {#non-goals}

- **ユーザーレベルのテレメトリ**: 任意のユーザースクリプトからのカスタムメトリクス (テストカバレッジ、カスタムタイミング) はスコープ外で、既存の [`metrics_reports` 機能](https://docs.gitlab.com/ci/testing/metrics_reports/) によって部分的に対処されています。
  これは、step-runner が提供する構造化 API を使用する CI Function テレメトリとは別個です。
- **MVC でのプロダクト内可視化**: MVC はデータ収集と Grafana ダッシュボードに焦点を当てます。
  GitLab でのプロダクト内 UI 可視化は [フェーズ 3](#phase-3-insights-layer) で計画されています

## 主要な定義 {#key-definitions}

このドキュメントを通じて以下の用語が使用されています。実装の詳細 (どの ID がどの OTEL 概念にマップされるかなど) はここで一度定義され、将来の変更に対してドキュメントの残りの部分を回復力のあるものにします。

| 用語 | 定義 |
|------|-----------|
| **OTLP** | [OpenTelemetry Protocol](https://opentelemetry.io/docs/specs/otel/protocol/)。すべてのコンポーネント（Runner、Rails、Environment Service）が HTTP または gRPC で OTEL Collector にスパンをエクスポートするときに使用する通信フォーマットです。 |
| **スパン** | トレース内で時間を測定する一つの操作です。通常は SDK がランダムに生成する 64 ビットの**スパン ID** で識別します。Rails のライフサイクルスパンでは[事前に確定した ID](#coordinating-span-ids-across-rails-request-boundaries)も使用できます。子スパンは `parent_span_id` で親を参照し、ツリーを形成します。 |
| **CI Function** | CI ジョブ内の個別の時間計測された操作 — 組み込みステージ (`pull_image`、`restore_cache`、`upload_artifacts`、`step_script`)、および将来の宣言型 [ステップ](https://docs.gitlab.com/ci/steps/)。各 CI Function は、ジョブの親スパンの下のスパンとして表されます。 |
| **Pipeline trace** | CI パイプライン階層の実行を表す、同じ Trace ID を共有するすべてのスパン。明示的なパイプラインルートスパンは存在しません — ジョブは共有 Trace ID によってグループ化されたトップレベルのスパンです。OTEL「trace」リソースと混同しないでください — これは単に同じ Trace ID を共有するスパンのコレクションです。 |
| **Trace ID** | パイプライン階層のすべてのスパンをグループ化する 128 ビット識別子。**root** パイプライン ID から決定論的に派生されます ([トレースコンテキストの初期化](#multi-source-trace-coordination) を参照)。親および子パイプライン全体のすべてのジョブがこの値を共有します。 |
| **Job span** | 単一のジョブの実行ライフサイクルを表すスパン。root パイプラインでは、ジョブスパンはルートレベルのスパン (親なし) です。子パイプラインでは、ジョブスパンはトリガー (bridge) ジョブのスパンの子です。Rails の `job_lifecycle` スパンはジョブスパンとして機能し、その下に Runner の `job_execution` スパンがネストされます。 |
| **Parent span ID** | Runner にジョブペイロード (`span_parent_id`) で渡されるスパン ID で、それが `job_execution` スパンを正しい Rails スパンの下に親付けできるようにします。`job_running` スパンの ID を含みます (ジョブ ID から決定論的に派生)。子パイプラインジョブの場合、`job_lifecycle` スパン自体はトリガー (bridge) ジョブのスパンの子です。 |
| **`features.tracing`** | ポーリング時の `/api/v4/jobs/request` レスポンスに含まれ、機能のネゴシエーション、トレースコンテキスト、エンドポイント設定をまとめたオブジェクトです。存在すればテレメトリは有効です。`trace_id`（パイプライン）、`span_parent_id`（Rails の `job_running` スパン ID）、`otel_endpoints`（URL と任意の認証設定を持つエンドポイントオブジェクト）を含みます。提案中の Environment Service 経由の処理では、実行設定はジョブ開始時のレスポンスで届きます。環境作成をトレースするには[それより早い段階での伝播](#environment-service-trace-propagation-phase-2)が必要です。[ジョブペイロードの変更](#job-payload-changes)を参照してください。 |
| **`ServiceName`** | 出力元コンポーネントを識別する OTEL のリソース属性 [`service.name`](https://opentelemetry.io/docs/specs/semconv/resource/#service) から導出する ClickHouse の列です（例：`gitlab-ci-runner`、`gitlab-environment-service`、`gitlab-ci-rails`）。スパンを絞り込み、ドメイン別のマテリアライズドビューへ振り分けるために使用します。この値は、認証された送信元に使用が許可されたものでなければなりません。 |
| **リソース属性** | テレメトリを生成する主体を記述する OTLP リソースレベルのキーと値のペアです。`otel_traces.ResourceAttributes` に格納し、同じ `TracerProvider` では一定です。Runner の例では、`ci.job.id` などの CI 識別子を持つジョブごとのプロバイダーを使用します。共有プロバイダーにジョブ固有のリソース属性を設定してはいけません。 |
| **スパン属性** | 特定の操作を記述する OTLP スパンレベルのキーと値のペアです（例：キャッシュキー、アーティファクト名、転送バイト数、環境 ID、Run ID）。`otel_traces.SpanAttributes` に格納し、必要に応じて `ci_job_telemetry_traces` の型付き列に非正規化します。 |
| **`traversal_path`** | 挿入時に ClickHouse の辞書ルックアップを介して計算される非正規化された名前空間階層キー (たとえば、`0/…/group_id/project_id/`)。組織/グループ/プロジェクトレベルの集約クエリを効率的にします。 |
| **OTEL Collector** | スパンを受け取り、処理し、ClickHouse にエクスポートする [OpenTelemetry Collector](https://opentelemetry.io/docs/collector/) インスタンス。単一のデプロイがすべてのテレメトリソースを処理し、ClickHouse インスタンスごとに別個のエクスポーターパイプラインがあります ([設計上の決定](#design-decisions) を参照)。Observability チームによって管理されます。 |
| **`otel_traces`** | OTEL Collector が生のスパンを書き込むサービスに依存しない ClickHouse テーブル。標準の OTEL スキーマに従い、すべての計装されたサービス間で共有されます。 |
| **`ci_job_telemetry_traces`** | ([フェーズ 3](#phase-3-insights-layer)) `otel_traces` から CI 固有の列をクエリ最適化されたスキーマに投影する ClickHouse [マテリアライズドビュー](https://clickhouse.com/docs/en/sql-reference/statements/create/view#materialized-view)。`otel_traces` への挿入時にトリガーされ、`ServiceName` でフィルタリングされます。これは、[クエリレイヤー](https://gitlab.com/gitlab-org/gitlab/-/issues/590589) によってクエリされる主要なテーブルです。 |
| **Environment Service** | 環境の配置とライフサイクルを管理し、Run とその結果を永続的に記録・追跡する[サービス](https://gitlab.com/gitlab-org/cluster-integration/gitlab-agent/-/blob/master/doc/specs/environment/README.md)です。Environment Scheduler は配置を担うコンポーネントです。[フェーズ 2](#phase-2-complete-telemetry-pipeline)で提案する計装は、[Environment Service のテレメトリ](#workstream-job-router-telemetry)を参照してください。 |
| **ケイパビリティフィンガープリント** | タグ、Runner のスコープ、保護、アクセスなどの互換性要件が等しいジョブと Runner をグループ化するためのハッシュ案です。テレメトリ集計に使用する想定ですが、生成方法とジョブペイロードで利用できるかは、まだ確認が必要です。現行の [Environment Service の設計](https://gitlab.com/gitlab-org/cluster-integration/gitlab-agent/-/blob/master/doc/specs/environment/README.md)ではこのハッシュを定義していません。 |

## 提案 {#proposal}

**OpenTelemetry Protocol (OTLP)** を使用してテレメトリ送信エンドポイントを実装します。
各 CI Function は [ジョブスパン](#key-definitions) の下のスパンとして表されます。
スパンはニアリアルタイムバッチで送信されます (OTEL SDK はデフォルトで 5 秒ごとにバッチ処理)。これにより以下が可能になります:

- **ニアリアルタイム可視性**: 状態変化の数秒以内にジョブの進捗を表示し、完了後だけでない
- **長時間実行ジョブのサポート**: パフォーマンスを分析するためにジョブ完了を待つ必要なし
- **複数ソースのテレメトリ**：Environment Service、Runner、Rails がそれぞれ独立にスパンをテレメトリバックエンドにプッシュします。

**専用エンドポイントの理由** (vs. トレースログのパース):

1. **シンプルさ**: 専用エンドポイントは実装と維持が簡単
1. **パフォーマンス**: 大きなジョブログのパースの計算コストを回避
1. **信頼性**: 構造化データはログテキストよりパースエラーが少ない
1. **柔軟性**: Runner がログにない指標 (たとえば、内部タイミングデータ) を報告できる
1. **標準サポート**: ログストリームに埋め込むことが非現実的な業界標準プロトコル (OTLP) の使用が可能

**OTLP の理由** (vs. カスタム JSON):

1. **業界標準**: OpenTelemetry は可観測性データの広く採用されている標準
1. **スパン階層**: CI Functions が自然にジョブ親スパンの下の子スパンにマップ
1. **ライブラリサポート**: Go は Runner のための成熟した OTLP サポートを持つ。標準 OTEL Collector がサーバー側の取り込みを処理
1. **将来の統合**: GitLab Observability (SigNoz) や外部プラットフォームとの統合の可能性を有効に
1. **セマンティック規約**: CI/CD テレメトリのための豊富で標準化された属性

**バックエンド非依存設計**:

テレメトリバックエンドは、CI 固有のパイプラインではなく、**汎用 OTEL traces ストア** として設計されています。
すべてのテレメトリは [ClickStack traces スキーマ](https://clickhouse.com/docs/use-cases/observability/clickstack/ingesting-data/schemas#traces) に従う標準 `otel_traces` テーブルに格納されます。
CI 固有のビュー (たとえば、`ci_job_telemetry_spans`) は `service_name` でフィルタされた Materialized Views を介して取り込まれます。
このアプローチは:

1. **再利用を可能に**: 他の GitLab コンポーネントもスキーマ変更なしで同じバックエンドにトレースを送信できる
1. **標準に従う**: `otel_traces` スキーマは業界標準の OTEL ストレージパターンに整合
1. **取り込みをシンプルに**: 取り込みパスにカスタム変換ロジック不要 - 標準 OTEL Collector が直接 ClickHouse に書き込む
1. **関心を分離**: CI 固有の非正規化とクエリ最適化は、取り込みレイヤーではなく MV レイヤーで発生

### 高レベルアーキテクチャ {#high-level-architecture}

テレメトリパイプラインは、[ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter) を持つ標準 OTEL Collector を使用し、PostgreSQL ステージングをバイパスして OTLP データを直接 ClickHouse に書き込みます。

#### MVC（GitLab.com のホスト型 Runner） {#mvc-gitlabcom-hosted-runners}

```mermaid
sequenceDiagram
    box rgba(255, 180, 130, 0.5) Telemetry Sources
        participant Runner as GitLab Runner
        participant ES as Environment Service
        participant Rails as Rails
    end
    box rgba(130, 200, 200, 0.5) Telemetry Backend
        participant Collector as OTEL Collector
    end
    box rgba(130, 180, 255, 0.5) Storage
        participant CH as ClickHouse
    end

    Note over Runner,Collector: Runner pushes directly (MVC)
    Runner->>Runner: Start job_execution span locally
    Note over Runner,Collector: Every OTLP request carries an OIDC token, validated by the Collector
    Runner->>Collector: OTLP: prepare_executor span
    Runner->>Collector: OTLP: pull_image span
    Runner->>Collector: OTLP: get_sources span
    Runner->>Collector: OTLP: ... more spans
    Runner->>Collector: OTLP + OIDC token: completed job_execution span

    Note over Rails,Collector: Rails pushes directly (MVC, Rails workstream)
    Rails->>Collector: OTLP + workload identity: job_lifecycle, job_pending, job_running spans

    Note over ES,Collector: Environment Service pushes directly (Phase 2)
    ES->>Collector: OTLP + workload identity: environment placement, lifecycle, and Run spans

    Collector->>CH: Insert into otel_traces
```

GitLab.com では、すべてのコンポーネントが標準のメカニズムを使用して OTEL Collector に直接認証します — カスタム認証ゲートウェイは必要ありません:

- **Runner** は、Collector の [`oidcauth` 拡張](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/extension/oidcauthextension) によって検証される [OIDC トークン](https://opentelemetry.io/docs/collector/configuration/#authentication) を使用
- **Environment Service** と **Rails** は GitLab が管理するインフラストラクチャで稼働する内部コンポーネントとして、[ワークロードアイデンティティ](https://cloud.google.com/kubernetes-engine/docs/concepts/workload-identity)を使用します。
- ワークロード ID が利用可能な場合、[Identity-Aware Proxy (IAP)](https://cloud.google.com/iap/docs/concepts-overview) によってアクセス制御がさらに簡素化されます

#### MVC 後（Self-Managed／Dedicated） {#post-mvc-self-managed--dedicated}

```mermaid
sequenceDiagram
    box rgba(255, 180, 130, 0.5) Telemetry Sources
        participant Runner as GitLab Runner
        participant ES as Environment Service
        participant Rails as Rails
    end
    box rgba(180, 220, 180, 0.5) Authentication
        participant GW as Auth Gateway
    end
    box rgba(130, 200, 200, 0.5) Telemetry Backend
        participant Collector as OTEL Collector
    end
    box rgba(130, 180, 255, 0.5) Storage
        participant CH as ClickHouse
    end

    Note over Runner,GW: Runner pushes via Auth Gateway
    Runner->>GW: OTLP + runner/job tokens
    GW->>GW: Validate tokens (Rails API)
    GW->>Collector: Forward OTLP
    Runner->>GW: OTLP: prepare_executor, pull_image, ...
    GW->>Collector: Forward OTLP

    Note over ES,Collector: Environment Service uses deployment-specific service credentials
    ES->>Collector: OTLP: environment placement, lifecycle, and Run spans

    Note over Rails,Collector: Rails pushes directly (trusted infra)
    Rails->>Collector: OTLP: job_lifecycle, job_pending, job_running spans
    Collector->>CH: Insert into otel_traces
```

Self-Managed 環境では、また長期的にはすべての Runner の標準として、軽量なトークンベースの認証ゲートウェイを使用します。[Rails エンドポイント](#token-based-authentication-gateway)で Runner とジョブのトークンを検証してから OTLP リクエストを転送します。
上の Runner の経路は、ポーリングの場合のようにジョブの認証情報がすでに存在することを前提としています。環境の準備が整う前のエクスポート認証は、引き続き[サービス統合](#environment-service-integration)で扱います。

#### 共通アーキテクチャ {#common-architecture}

**直接プッシュするアーキテクチャ**：各コンポーネントは標準の OTEL エクスポーターを使い、既知の単一の [OTEL Collector](#key-definitions) エンドポイントにテレメトリを直接プッシュします。共通の[トレース ID](#key-definitions) によりコンポーネント間でスパンを関連付けます。ポーリングでは、Rails が [`features.tracing`](#job-payload-changes) ジョブペイロードの `otel_endpoints`（URL と認証情報を含むエンドポイントオブジェクトの配列）で Runner にエンドポイント設定を渡すため、ジョブテレメトリ専用の静的な Runner 設定は不要です。サービス経由での環境作成には、別途[フェーズ 2 の伝播契約](#environment-service-trace-propagation-phase-2)が必要です。

- **Runner** (MVC): CI Function スパン (prepare、pull_image、get_sources など) をプッシュ
- **Rails**（MVC、[Rails 統合](#workstream-rails-integration)ワークストリーム）：`ci_job_telemetry` の背後でジョブのライフサイクルスパン（`job_lifecycle`、`job_pending`、`job_running`）を出力します。ブリッジジョブを含む対象範囲の拡大は今後の作業です。
- **Environment Service**（フェーズ 2、[Environment Service のテレメトリ](#workstream-job-router-telemetry)ワークストリーム）：環境の配置、ライフサイクル、Run のテレメトリ

**直接プッシュする理由**（単一のアプリケーションプロキシを経由する場合との比較）：

- **標準 OTEL エクスポーター**: 各コンポーネントは標準 OTEL SDK を使用 — カスタムストリーミングプロトコル不要
- **単一障害点なし**: コンポーネントは独立してプッシュ。1 つのコンポーネントの障害が他に影響しない
- **シンプルなアーキテクチャ**: 維持する中間プロキシ不要、コンポーネント間の `FollowSpan()` チャネル不要
- **デカップルされたデプロイ**: 各コンポーネントのテレメトリは独立して有効化/無効化可能
- **レイテンシ**: OTEL SDK は短い間隔 (デフォルトで 5 秒、または最大スパン数) でバッチを作成。これは私たちのユースケースに対して事実上ニアリアルタイム

**サービスに依存しないテレメトリバックエンド**:

`otel_traces` テーブルは任意のサービスからのすべての OTLP トレースを格納し、OTEL Collector ClickHouse エクスポーターによって自動作成されます。取り込みパスは意図的にシンプルです — 標準の **OTEL Collector が ClickHouse に直接書き込み**、中間キューレイヤーなし。これにより、Observability チームの [分散トレーシングインフラストラクチャ](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/1517) が成熟するにつれて簡単に統合できます。
MVC では、DevExp が Grafana を介して `otel_traces` を直接クエリします。[フェーズ 3](#phase-3-insights-layer) では、Materialized View が `ServiceName` でフィルタリングし、CI 固有の属性を `ci_job_telemetry_traces` に非正規化します ([ClickHouse スキーマ](#clickhouse-schema) を参照)。

## スコープとフェーズ {#scope-and-phases}

### フェーズ 1：MVC（GitLab.com のホスト型 Runner） {#phase-1-mvc-gitlabcom-hosted-runners}

MVC は、GitLab.com 用のコアテレメトリパイプラインの確立に焦点を当てます:

1. **Runner テレメトリ収集**: GitLab Runner を計装して、組み込みビルドステージ (`prepare_executor`、`pull_image`、`get_sources`、`restore_cache`、`step_script`、`after_script`、`archive_cache`、`upload_artifacts`) のタイミングとメタデータを収集
1. **Rails ジョブライフサイクルスパン**: Rails は完全なジョブステートマシン (`created` → `pending` → `running` → `finished`) をカバーする `job_lifecycle`、`job_pending`、`job_running` スパンを送信。これにより、Runner からは見えない Sidekiq/`PipelineProcessWorker` 遅延を含むエンドツーエンドの可視性が提供されます。[Rails 統合ワークストリーム](#workstream-rails-integration) を参照してください。
1. **テレメトリバックエンド**: すべてのテレメトリソース用の単一の既知のエンドポイントで OTEL Collector をデプロイ。
   スケールでは、[負荷分散エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/loadbalancingexporter) がトレース ID でスパンをバックエンドコレクターにルーティングし、ジョブのすべてのスパンが同じインスタンスに到達することを保証。
1. **ClickHouse スキーマ**: `otel_traces` テーブルは、Observability チームの ClickHouse インスタンスで OTEL Collector によって [自動作成されます](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter) — MVC のための ClickHouse マイグレーションは不要。`ci_job_telemetry_traces` Materialized View は [フェーズ 3](#phase-3-insights-layer) に延期。
1. **内部ダッシュボード**: DevExp チーム (Customer 0) が `otel_traces` を直接クエリ (`ServiceName = 'gitlab-ci-runner'` でフィルタリング) して、GitLab.com の CI/CD パフォーマンス用の Grafana ダッシュボードを構築できるようにする

内部 runner で検証されたら、テレメトリはすべての GitLab.com Hosted Runner (顧客プロジェクト) に拡張されます。これはアーキテクチャの変更を必要としません — 同じ信頼モデル (OIDC)、ネットワークアクセス、Collector インフラストラクチャが適用されます。唯一の違いは取り込みボリュームです。

**MVC では明示的に除外** (すべて Phase 2、Phase 3、または将来の作業に延期):

- `ci_job_telemetry_traces` Materialized View ([フェーズ 3](#phase-3-insights-layer) — クエリパターンが確立されるまで延期)
- BYO OTLP エンドポイント (顧客設定の OTLP 宛先) — [将来の作業](#future-work-byo-otlp-endpoints)
- Environment Service のテレメトリ
- GitLab.com に報告するセルフマネージド runner
- Self-Managed および Dedicated インスタンスのデプロイ
- プロダクト内 UI 可視化
- 自動アラート
- リソース使用量メトリクス (CPU、メモリ、ディスク I/O)
- CI Functions DAG テレメトリ (ネストされた関数呼び出し)

### フェーズ 2：完全なテレメトリパイプライン {#phase-2-complete-telemetry-pipeline}

MVC のリリース後、複数のワークストリームを **並行して** 進めて、すべてのコンポーネントとデプロイメントターゲット間でテレメトリパイプラインを完成させることができます:

1. **ワークストリーム：[Environment Service のテレメトリ](#workstream-job-router-telemetry)**：環境の配置、ライフサイクル、Run のテレメトリを追加します。
1. **ワークストリーム: [GitLab.com hosted runners を超えて](#workstream-beyond-gitlabcom-hosted-runners)**: テレメトリを GitLab.com 上のセルフホスト runner (tier b — トークンベースの認証ゲートウェイが必要) および Self-Managed/Dedicated (tier c — OTEL Collector の出荷が必要; Dedicated は GET/Instrumentor 経由、Self-Managed は [OAK](/handbook/engineering/architecture/design-documents/selfmanaged_segmentation/) に依存) に拡張
1. **ワークストリーム: [CI Functions の DAG](#workstream-ci-functions-dag)**: 他の関数を呼び出す CI Functions のネストされたスパンをサポート

### フェーズ 3：インサイト層 {#phase-3-insights-layer}

MVC の **Rails 統合** ワークストリームでゲートされており、これは意味のあるユーザー向け機能に必要な完全なジョブライフサイクルデータ (キュー時間、ジョブ期間、bridge ジョブの可視性) を提供します。このフェーズ内で複数のワークストリームを **並行して** 進めることができます:

1. **ワークストリーム: [ユーザーが消費可能なデータ](#workstream-data-consumable-by-users)**: 集約メトリクス (p50/p95 期間、キャッシュヒット率の MV)、GraphQL API、GLQL 統合、Duo AI/DAP
1. **ワークストリーム: [アラート](#workstream-alerting)**: メトリクスの逸脱に基づくベースラインアラート (集約メトリクスに依存)
1. **ワークストリーム: [プロダクト内可視化](#workstream-in-product-visualization)**: パイプラインパフォーマンスインサイトのための GitLab UI ダッシュボードを構築 (GraphQL API に依存)

## クロスチームの依存関係 {#cross-team-dependencies}

このイニシアチブには、複数のチーム間の調整が必要です。MVC の作業項目は、設計が承認されると並行して進めることができます:

| チーム/ドメイン                      | 責任                                                                                                                                                          | ブロッキング     | ステータス                   |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ------------------------ |
| **Runner Core** (Verify)         | 標準の OTEL エクスポーターを使用して [テレメトリスパンを収集してプッシュするように Runner を計装](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3022842795) | はい (MVC)    | 設計フェーズ             |
| **TBD**                          | [認証ゲートウェイ](#token-based-authentication-gateway) (トークン検証、OTEL 転送) — すべての runner の標準認証 (Phase 2、Beyond GitLab.com ワークストリーム); MVC は OIDC を暫定的なショートカットとして使用 | いいえ (Phase 2) | 未開始              |
| **CI Platform** (Verify)         | [Rails 認証エンドポイント](#token-based-authentication-gateway) (`POST /api/v4/internal/ci/telemetry/auth`)                                                                    | MVC 後     | 未開始 (~1 週間)    |
| **Observability**                | [Observability ClickHouse インスタンス](https://gitlab.com/gitlab-com/gl-infra/observability/clickhouse-cloud/-/merge_requests/102) 上で `otel_traces` をホストする ClickHouse インスタンス (OTEL Collector によって自動作成) | はい (MVC)    | 調整が必要      |
| **CI Platform** (Verify)         | `ci_job_telemetry_traces` Materialized View ([スキーマ](#clickhouse-schema)) | [フェーズ 3](#phase-3-insights-layer) | 未開始              |
| **Pipeline Execution**（Verify） | [Rails ジョブライフサイクルのテレメトリ](#workstream-rails-integration) | はい（MVC） | `ci_job_telemetry` の背後で実装済み（ポーリング） |
| **Runner Core**（Verify） | [Environment Service のテレメトリ統合](#workstream-job-router-telemetry) | いいえ（フェーズ 2） | 今後の予定 |
| **Observability**                | OTEL Collector のデプロイと管理 ([連携の進め方](#relationship-to-gitlab-observability)); GitLab Observability トレーシングインフラストラクチャとの統合の可能性 | はい (MVC)    | 調整が必要      |
| **Distribution**                 | [Self-Managed/Dedicated パッケージング](#self-managed-and-dedicated-instances)                                                                                                | いいえ (Phase 2) | 将来                   |

**注**:

- **取り込みパイプライン**: [ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter) を持つ標準 [OTEL Collector](https://opentelemetry.io/docs/collector/) が、自動作成された `otel_traces` テーブルに OTLP データを直接書き込みます。[フェーズ 3](#phase-3-insights-layer) では、Materialized View が CI 固有の属性を `ci_job_telemetry_traces` に非正規化します。詳細については [ClickHouse スキーマ](#clickhouse-schema) を参照してください。
- **ClickHouse インスタンス**: GitLab.com では、2 つの ClickHouse インスタンスが異なる目的を果たします:
  - **Observability CH** (MVC): [Observability チームのインスタンス](https://gitlab.com/gitlab-com/gl-infra/observability/clickhouse-cloud/-/merge_requests/102) は、内部/運用用途 (Grafana ダッシュボード、クロスサービストレース相関) のために `otel_traces` をホストします。このインスタンスは **エンドユーザーに公開されません**。
  - **Production CH** (MVC 後): メイン本番 ClickHouse インスタンスは、顧客向け機能 (GraphQL、GLQL、Duo) のためにフィルタ/サンプリングされた `ci_job_telemetry_traces` のサブセットを受信します。Rails は `ClickHouse::Client` を介してこのインスタンスをクエリします。異なる保持とサンプリングポリシーが適用されます。

  OTEL Collector はインスタンスごとに別個のエクスポーターパイプラインを使用します ([設計上の決定](#design-decisions) を参照)。
- **Observability コラボレーション**: Observability チームはすべての GitLab サービス用の分散トレーシングインフラストラクチャを構築しています ([epic 1517](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/1517) を参照)。彼らは OTEL Collector のデプロイと ClickHouse ホスティングを彼らの `tenant-observability-stack` の一部として提供する可能性があります。[GitLab Observability との関係](#relationship-to-gitlab-observability) を参照してください。
- MVC (GitLab.com) では、runner は OTEL Collector に直接 OIDC/ワークロード ID で認証し、カスタム認証プロキシの必要を避けます。
  セルフマネージド (MVC 後) では、[トークンベースの認証ゲートウェイ](#token-based-authentication-gateway) が runner と job のトークンを検証します。

**MVC の重要な調整ポイント**:

- OTEL Collector のデプロイと ClickHouse インスタンスのホスティングのための Observability チームとの調整
- テレメトリ計装の実装のための Runner Core チームとの調整

## コスト見積もり (GitLab.com) {#cost-estimation-gitlabcom}

### 前提 {#assumptions}

| パラメータ | 値 | 注 |
|-----------|-------|-------|
| 1 日あたりのジョブ | 7,200,000 | GitLab.com の見積もり |
| ジョブあたりのスパン | 8 | 平均 (すべてのジョブにすべてのステージがあるわけではない) |
| スパンあたりのバイト (非圧縮) | ~500 | 固定列 + 可変メタデータ |
| 圧縮率 | ~3x | LZ4 圧縮 |
| スパンあたりのバイト (圧縮) | ~170 | 圧縮後 |
| 保持期間 | 30 日 (MVC 後) | MVC は 3 日間の保持 (現在の Observability CH に合わせる); MVC 後に少なくとも 30 日に拡張 |

### ストレージ計算 {#storage-calculation}

| メトリクス | 計算 | 結果 |
|--------|-------------|--------|
| 1 日あたりのスパン | 7.2M ジョブ × 8 スパン | 57.6M スパン/日 |
| 1 日あたりのストレージ | 57.6M × 170 バイト | ~9.8 GB/日 |
| 合計ストレージ | 9.8 GB × 30 日 | **~294 GB** |

### コスト内訳 {#cost-breakdown}

| コンポーネント | 見積もり | 注 |
|-----------|----------|-------|
| ClickHouse ストレージ | ~$7/月 | 294 GB を $22/TB/月で |
| 取り込みコンピュート | 共有 | OTEL Collector (オートスケール) |
| クエリコンピュート | 共有 | 既存の ClickHouse インスタンス |
| データ受信 | 無料 | Runner、OTEL Collector、ClickHouse すべて GCP 上 |
| データ送信 | ~$1/月 | リージョン間 30 GB を $0.036/GB (ダッシュボードクエリ) |

コストは、CI テレメトリが [Observability チームの ClickHouse インスタンス](https://gitlab.com/gitlab-com/gl-infra/observability/clickhouse-cloud/-/merge_requests/102) を共有することを想定しているため、増分コストはストレージと送信のみです。
詳細な仮定については [価格計算機](https://clickhouse.com/pricing?plan=enterprise&provider=gcp&region=gcp-us-east1&useCase=observability&hours=24&computeMinSize=8&computeMaxSize=8&replicas=3&storage=300GB&storageCompressed=true&backupFrequency=24&backupRetention=30&estimateBackup=true&fullBackup=300GB&incrementalBackup=10GB&transfers[0][type]=inter-region&transfers[0][value]=30GB&transfers[0][region]=gcp-us-central1) (ClickHouse Cloud Enterprise、GCP) を参照してください。

## 設計と実装の詳細 {#design-and-implementation-details}

### テレメトリ取り込みエンドポイント {#telemetry-ingestion-endpoint}

各テレメトリソースは標準の OTEL エクスポーターで OTEL Collector のエンドポイントにスパンをプッシュします。MVC（GitLab.com）では Runner が OIDC で Collector に直接認証するため、独自の認証ゲートウェイは不要です。MVC の対象は Runner のテレメトリと Rails のジョブライフサイクルスパンです。Environment Service のテレメトリはフェーズ 2 のワークストリームです。

Runner は OpenTelemetry Go SDK（`go.opentelemetry.io/otel`）を使用してスパンを生成し、OTLP/HTTP または OTLP/gRPC でエクスポートします。OTEL SDK がバッチ処理を担います。デフォルトでは 5 秒経過した時点とスパン数の上限に達した時点のうち、早い方で送信します。

**エクスポートの利点**：

- 標準の OTEL SDK がバッチ処理、再試行、バックプレッシャーを処理します。
- 独自のプロトコルやクライアント実装が不要です。
- 各コンポーネントは独立しており、単一障害点がありません。
- 異なるソースのスパンを共通の `trace_id` で結合します。

**認証方式**
（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3072920006)、
[OIDC の提案](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3078583475)）：

GitLab.com の Runner は私たちが管理するインフラストラクチャで稼働するため、OTel Collector 組み込みの[認証拡張](https://opentelemetry.io/docs/collector/configuration/#authentication)を通じて標準のクラウドネイティブな ID の仕組みを利用します。

- **OIDC トークン**：Runner は GitLab インスタンスが発行する短命の OIDC トークンで認証し、Collector の [`oidcauth` 拡張](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/extension/oidcauthextension)が検証します。
- **ワークロードアイデンティティ**：GCP では Runner が [Workload Identity Federation](https://cloud.google.com/iam/docs/workload-identity-federation) を使うことで、シークレットを管理せずに認証できます。
- **Identity-Aware Proxy（IAP）**：必要な ACL の粒度によっては、GCP の [IAP](https://cloud.google.com/iap) で Collector の手前にネットワークレベルのアクセス制御を追加できます。

**認証フロー**：

1. Runner が GitLab インスタンスから OIDC トークンを取得します（またはワークロードアイデンティティの認証情報を使用します）。
1. Runner が OTLP リクエストヘッダーにトークンを含めます（`Authorization: Bearer <token>`）。
1. OTel Collector の `oidcauth` 拡張が GitLab の OIDC プロバイダーに照らしてトークンを検証します。
1. 成功した場合、Collector がスパンを処理して ClickHouse にエクスポートします。
1. 失敗した場合、Collector は `401 Unauthorized` を返します。

この方式は独自の認証プロキシを必要とせず、実績のある OTel エコシステムのコンポーネントを利用し、ゼロトラストの原則に沿っています。信頼された内部コンポーネント（Environment Service、Rails）では、ジョブごとのトークン検証を行わなくても、サービス単位のワークロードアイデンティティで十分です（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3075176238)）。

**Self-Managed** と Dedicated 環境向けに、またすべての Runner の長期的な標準として、[フェーズ 2（GitLab.com 以外への拡張ワークストリーム）](#workstream-beyond-gitlabcom-hosted-runners)では、MVC での暫定的な OIDC に代わる[トークンベースの認証ゲートウェイ](#token-based-authentication-gateway)を計画しています。

注：
GitLab.com のホスト型 Runner で MVC に採用する認証方式は OIDC／ワークロードアイデンティティです。
Self-Managed と Dedicated の Runner 向けには、フェーズ 2 で[トークンベースの認証ゲートウェイ](#token-based-authentication-gateway)を予定しています。Self-Managed の認証方式が固まったら、ゲートウェイに置き換える代わりに OIDC を推奨標準として維持できるかを改めて検討します（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3128555041)）。

**経路別の認証の責任分担**：

| 経路 | 認証の担当 | バックエンドとの結合 | 備考 |
|------|--------------|------------------|-------|
| Runner → OTEL Collector（GitLab.com） | OIDC／ワークロードアイデンティティ | なし | 標準の OTEL 認証拡張を使用し、独自のプロキシは不要 |
| Runner → 認証ゲートウェイ → バックエンド（Self-Managed） | トークンベースのゲートウェイ | なし | ゲートウェイが Runner／ジョブのトークンを検証し、信頼されたソースとしてバックエンドへ転送 |
| Environment Service → バックエンド（GitLab 管理） | サービス単位のワークロードアイデンティティ | なし | 他のインストール形態では、その環境固有のサービス認証情報が必要 |
| Rails → バックエンド | 内部の信頼（ワークロードアイデンティティ） | なし | Rails は GitLab のインフラストラクチャ内で稼働 |

この設計により、テレメトリバックエンドと CI/CD ドメインの独立性を保てます。GitLab.com ではワークロードアイデンティティにより、独自のコンポーネントを追加せずにゼロトラスト認証を実現します。Self-Managed ではトークンベースのゲートウェイが検証し、バックエンドに転送します。

**HTTP ステータスコード**（OTLP/HTTP）：

- `200 OK`：処理対象としてスパンを受け付けました。
- `400 Bad Request`：スパンが不正な形式か、スキーマの検証に失敗しました。
- `401 Unauthorized`：ジョブまたは Runner のトークンが無効か、ありません。
- `403 Forbidden`：Runner がこのジョブに割り当てられていません。
- `429 Too Many Requests`：レート制限を超えました。
- `503 Service Unavailable`：バックエンドが一時的に利用できません。

**エラー処理**：検証失敗時は HTTP エラーを返します。テレメトリは必須ではないため、Runner はエラーを記録しますがジョブを失敗にはしません。一時的なエラー（例：`503`）は、OTEL SDK がバックオフを伴って再試行します。認証にはジョブトークンの有効性ではなく Runner のトークンとジョブの関連付けを使うため、ジョブ完了後も猶予期間（例：60 秒）内であればバッファー内のスパンを送信できます。

#### スパンの形式 {#span-format}

ストリーミングする各スパンは [OTLP 仕様](https://opentelemetry.io/docs/specs/otlp/)に従います。各 CI Function が一つのスパンとなり、次の情報を持ちます。

- **スパン名**：関数名（例：`pull_image`、`restore_cache`）
- **トレース ID**：パイプラインの[トレース ID](#key-definitions)。パイプライン内のすべてのジョブで共有します。
- **スパン ID**：[OpenTelemetry SDK](https://opentelemetry.io/docs/specs/otel/trace/sdk/#id-generators) がランダムに生成する 8 バイトの ID です。これにより、複数の `download_artifact` など、同名の並列スパンも一意に識別できます。Rails のライフサイクルスパンでは必要に応じて [ID を事前に確定する仕組み](#coordinating-span-ids-across-rails-request-boundaries)を使います。
- **親スパン ID**：親スパンの ID です。たとえば CI Function のスパンは、親として `job_execution` を参照します。
- **タイムスタンプ**：`start_time` と `end_time` を OTLP タイムスタンプとして記録します（[設計上の決定：クロックの同期](#design-decisions)を参照）。
- **ステータス**：OTLP 標準の `StatusCode`（`STATUS_CODE_OK`、`STATUS_CODE_ERROR`、`STATUS_CODE_UNSET`）と `StatusMessage`（操作失敗時のエラーの詳細）を使用します。
- **属性**：
  - リソース：`ci.resource.type`、`ci.resource.key`、`ci.resource.operation`、`ci.resource.hit`
  - ネットワーク：`ci.network.rx_bytes`、`ci.network.tx_bytes`
  - 操作：`ci.operation.retry_count`
  - ジョブ：`ci.job.status`（CI ジョブの結果である `success`、`failed`、`canceled`、`skipped`。完了時に Runner が `job_execution` スパンに設定し、一度も実行されなかったジョブでは Rails が `job_lifecycle` スパンに設定）
  - 拡張：関数に固有の属性（[関数タイプ別のメタデータ属性](#metadata-attributes-by-function-type)を参照）

注：`ci.resource.*` 属性は **CI Function の対象リソース**（キャッシュ、アーティファクト、イメージ、リポジトリ）を記述します。OTLP の[リソース](https://opentelemetry.io/docs/concepts/resources/)は*テレメトリを生成する主体*を記述する概念であり、`ResourceAttributes`（例：`ci.project.id`、`ci.runner.id`）に記録されます。

ルートパイプライン ID が `12345` のジョブ `67890` でキャッシュを復元する際の OTLP スパンの例（JSON 表現）：

```json
{
  "name": "restore_cache",
  "kind": 1,
  "traceId": "00000000000000000000000000003039",
  "spanId": "EEE19B7EC3C1B174",
  "parentSpanId": "DDD19B7EC3C1B173",
  "startTimeUnixNano": "1736690408900000000",
  "endTimeUnixNano": "1736690412100000000",
  "status": { "code": 1 },
  "attributes": [
    { "key": "ci.operation.retry_count", "value": { "intValue": "0" } },
    { "key": "ci.resource.type", "value": { "stringValue": "cache" } },
    { "key": "ci.resource.key", "value": { "stringValue": "ruby-gems-a1b2c3d4e5f6" } },
    { "key": "ci.resource.operation", "value": { "stringValue": "restore" } },
    { "key": "ci.resource.hit", "value": { "boolValue": true } },
    { "key": "ci.network.rx_bytes", "value": { "intValue": "52428800" } }
  ]
}
```

注：`parentSpanId` は、このジョブにおける Runner のルートスパンである `job_execution` スパン（`DDD19B7EC3C1B173`）を参照します。

ジョブ全体のスパン例（主要な属性だけを示した簡略版）：

| スパン名 | リソースの種類 | リソースキー | 操作 | ヒット |
| ------------------ | ------------- | ----------------------------------------- | --------- | ------- |
| `pull_image`       | `image`       | `registry.gitlab.com/.../ci-image:v2.3.1` | `pull`    | `false` |
| `get_sources`      | `repository`  | `https://gitlab.com/.../project.git`      | `fetch`   | -       |
| `restore_cache`    | `cache`       | `ruby-gems-a1b2c3d4e5f6`                  | `restore` | `true`  |
| `step_script`      | -             | -                                         | -         | -       |
| `upload_artifacts` | `artifact`    | `junit-report`                            | `upload`  | -       |
| `upload_artifacts` | `artifact`    | `coverage-html`                           | `upload`  | -       |

注：アーティファクトが複数あれば `upload_artifacts` スパンも複数生成され、それぞれの所要時間とリソースキーを持ちます。

#### CI Function の種類 {#ci-function-types}

テレメトリシステムは CI Functions の所要時間とメタデータを記録します。初期段階では既存の Runner ジョブステージに対応しますが、スキーマは CI Functions のアーキテクチャの進化とユーザー定義関数にも対応できるように設計しています。

| 関数 | 説明 | リソースの種類 | リソースの操作 | リソースキーの例 |
| -------------------- | --------------------------- | ------------- | --------------------------- | --------------------------------------- |
| `pull_image`         | Docker イメージのプル | `image`       | `pull`                      | `registry.gitlab.com/group/project:tag` |
| `prepare_executor`   | Executor の準備 | -             | -                           | -                                       |
| `prepare_script`     | スクリプトの準備 | -             | -                           | -                                       |
| `get_sources`        | ソースリポジトリの取得 | `repository`  | `fetch`, `clone`、または `none` | `https://gitlab.com/group/project.git`  |
| `restore_cache`      | キャッシュのダウンロード | `cache`       | `restore`                   | `ruby-gems-a1b2c3d4`                    |
| `download_artifacts` | アーティファクトのダウンロード | `artifact`    | `download`                  | `rspec-junit-report`                    |
| `step_script`        | メインスクリプトの実行 | -             | -                           | -                                       |
| `after_script`       | after_script の実行 | -             | -                           | -                                       |
| `archive_cache`      | キャッシュのアップロード | `cache`       | `archive`                   | `ruby-gems-a1b2c3d4`                    |
| `upload_artifacts`   | アーティファクトのアップロード | `artifact`    | `upload`                    | `rspec-junit-report`                    |

CI Functions の導入が進むにつれて、`step_run` や `step_action` などの種類と、それぞれに対応する属性を追加します。

CI Functions は有向非巡回グラフ（DAG）として実行されます。step-runner は各関数を個別の OTLP スパンとして表します。関数が他の関数を呼び出すと、その呼び出しはトレース階層の子スパンになります。

関数の作成者がカスタムメトリクスを出力したい場合のために、step-runner に組み込みの仕組みを用意します（任意のユーザースクリプトのメトリクスは引き続き[対象外](#non-goals)です）。この仕組みがテレメトリコンテキストを自動的に伝播するため、作成者が関数間でテレメトリデータを手動で渡す必要はありません。

#### 関数の種類別のメタデータ属性 {#metadata-attributes-by-function-type}

関数は基本の列に加えて拡張属性も報告します。拡張属性は `metadata` JSON フィールドに格納します。

| 関数 | 転送量の列 | メタデータ属性 |
| -------------------- | --------------------------- | -------------------------------------------------- |
| `pull_image`         | `rx_bytes` = イメージのサイズ     | -                                                  |
| `get_sources`        | `rx_bytes` = プルしたデータのサイズ    | `ci.git.depth`, `ci.git.filter`, `ci.git.strategy` |
| `restore_cache`      | `rx_bytes` = キャッシュのサイズ     | -                                                  |
| `archive_cache`      | `tx_bytes` = キャッシュのサイズ     | -                                                  |
| `download_artifacts` | `rx_bytes` = アーティファクトのサイズ  | `ci.artifact.type`                                 |
| `upload_artifacts`   | `tx_bytes` = アーティファクトのサイズ  | `ci.artifact.type`                                 |

各属性の説明：

- `ci.network.rx_bytes`：操作中に受信（ダウンロード）したバイト数。`rx_bytes` 列に格納します。
- `ci.network.tx_bytes`：操作中に送信（アップロード）したバイト数。`tx_bytes` 列に格納します。
- `ci.git.depth`：クローン／フェッチの深さ（例：シャロークローンの場合は `50`）
- `ci.git.filter`：部分クローンのフィルター（例：`blob:none`）
- `ci.git.strategy`：使用する Git 戦略（`fetch`、`clone`、`none`）
- `ci.artifact.type`：アーティファクトのレポート種別（`junit`、`coverage`、`archive` など）
- 操作失敗時のエラーの詳細は、標準の OTLP `StatusMessage` フィールドに記録します（`StatusCode` が `STATUS_CODE_ERROR` の場合に設定）。

#### リソースの抽象化 {#resource-abstraction}

多くの CI Functions は外部リソース（キャッシュ、アーティファクト、イメージ、リポジトリ）を操作します。JSON を解析せずに関数の種類をまたいで効率的に集計できるように、リソースに共通するパターンを専用の列に抽出します。

| 列 | 型 | 説明 |
| -------------------- | ------------------------ | --------------------------------------------------------------------------------------- |
| `resource_type` | `LowCardinality(String)` | カテゴリー：`cache`、`artifact`、`image`、`repository` |
| `resource_key` | `String` | 識別子：キャッシュキー、アーティファクト名、イメージ URI、リポジトリ URL |
| `resource_operation` | `LowCardinality(String)` | 操作：`pull`、`fetch`、`clone`、`none`、`restore`、`archive`、`upload`、`download` |
| `resource_hit` | `LowCardinality(String)` | リソースが見つかった／キャッシュされていた（`'true'`）、見つからなかった／プルした（`'false'`）、該当しない（`''`）のいずれか |

これにより、たとえば次のようなクエリが可能になります。

- 「すべてのプロジェクトの平均キャッシュヒット率」：`resource_type = 'cache'` で絞り込み、`resource_hit` を集計
- 「最も頻繁にアクセスされたアーティファクト」：`resource_type = 'artifact'` で絞り込み、`resource_key` でグループ化
- 「レジストリ別のイメージのプル頻度」：`resource_type = 'image'` で絞り込み、`resource_key` からレジストリを抽出

リソースを扱わない関数（例：`prepare_executor`、`step_script`）では、これらの列を空にします。

**複数のリソース**：関数が複数のリソースを扱う場合（例：複数のアーティファクトのアップロード）、Runner は個々のリソースを、それぞれの処理時間を持つ別々の関数エントリとして報告します。これによりリソース単位でパフォーマンスを分析でき、スキーマも単純に保てます（1 行＝1 リソースの操作）。

### ClickHouse スキーマ {#clickhouse-schema}

テレメトリストレージは**二つのテーブル**で構成します。サービスに依存しない `otel_traces` テーブルと、マテリアライズドビューがデータを投入する CI 固有の `ci_job_telemetry_traces` テーブルです。

#### `otel_traces` — サービスに依存しない取り込みテーブル {#otel_traces--service-agnostic-ingestion-table}

[ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter)は、テーブルが存在しなければ**自動的に作成します**。この[スキーマ](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/exporter/clickhouseexporter/internal/sqltemplates/traces_table.sql)は [ClickStack の `otel_traces` スキーマ](https://clickhouse.com/docs/use-cases/observability/clickstack/ingesting-data/schemas#traces)と機能的に互換性があります（主要な列、型、並び順は同一で、コーデックのパラメーターと ClickStack 固有のインデックスにわずかな違いがあります）。

```sql
CREATE TABLE IF NOT EXISTS otel_traces
(
    Timestamp DateTime64(9) CODEC(Delta, ZSTD(1)),
    TraceId String CODEC(ZSTD(1)),
    SpanId String CODEC(ZSTD(1)),
    ParentSpanId String CODEC(ZSTD(1)),
    TraceState String CODEC(ZSTD(1)),
    SpanName LowCardinality(String) CODEC(ZSTD(1)),
    SpanKind LowCardinality(String) CODEC(ZSTD(1)),
    ServiceName LowCardinality(String) CODEC(ZSTD(1)),
    ResourceAttributes Map(LowCardinality(String), String) CODEC(ZSTD(1)),
    ScopeName String CODEC(ZSTD(1)),
    ScopeVersion String CODEC(ZSTD(1)),
    SpanAttributes Map(LowCardinality(String), String) CODEC(ZSTD(1)),
    Duration UInt64 CODEC(ZSTD(1)),
    StatusCode LowCardinality(String) CODEC(ZSTD(1)),
    StatusMessage String CODEC(ZSTD(1)),
    -- Span Events: timestamped annotations within a span (e.g. exceptions, retries).
    Events Nested (
        Timestamp DateTime64(9),
        Name LowCardinality(String),
        Attributes Map(LowCardinality(String), String)
    ) CODEC(ZSTD(1)),
    -- Span Links: causal references to spans in other traces (e.g. upstream/downstream pipelines).
    Links Nested (
        TraceId String,
        SpanId String,
        TraceState String,
        Attributes Map(LowCardinality(String), String)
    ) CODEC(ZSTD(1)),
    INDEX idx_trace_id TraceId TYPE bloom_filter(0.001) GRANULARITY 1,
    INDEX idx_res_attr_key mapKeys(ResourceAttributes) TYPE bloom_filter(0.01) GRANULARITY 1,
    INDEX idx_res_attr_value mapValues(ResourceAttributes) TYPE bloom_filter(0.01) GRANULARITY 1,
    INDEX idx_span_attr_key mapKeys(SpanAttributes) TYPE bloom_filter(0.01) GRANULARITY 1,
    INDEX idx_span_attr_value mapValues(SpanAttributes) TYPE bloom_filter(0.01) GRANULARITY 1,
    INDEX idx_duration Duration TYPE minmax GRANULARITY 1
) ENGINE = MergeTree
PARTITION BY toDate(Timestamp)
ORDER BY (ServiceName, SpanName, toDateTime(Timestamp))
TTL toDate(Timestamp) + toIntervalDay(3)
SETTINGS index_granularity = 8192, ttl_only_drop_parts = 1;
```

注：

- これは [OTEL Collector の ClickHouse エクスポーターが自動作成するスキーマ](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/exporter/clickhouseexporter/internal/sqltemplates/traces_table.sql)です。ClickStack の `otel_traces` スキーマと[機能的に互換性があります](https://clickhouse.com/docs/use-cases/observability/clickstack/ingesting-data/schemas#traces)（主要な列、型、並び順は同一です。Events／Links の表現で `Nested` と `Array` の構文が異なり、ClickStack 固有のインデックスがないという軽微な違いがあります）。**MVC で ClickHouse のマイグレーションは不要です。** 最初のスパンを取り込むときに OTEL Collector がテーブルを自動作成します。後述の `ci_job_telemetry_traces` マテリアライズドビューによる最適化は [**フェーズ 3**](#phase-3-insights-layer) で行います。
- `ServiceName` は最上位の識別子です。この例では CI テレメトリのソースが `gitlab-ci-runner`、`gitlab-environment-service`、`gitlab-ci-rails` のいずれかを設定します。他の GitLab サービスは独自のサービス名を使用できます。
- `ResourceAttributes` と `SpanAttributes` は `Map(LowCardinality(String), String)` を使用し、ブルームフィルターインデックスで任意の属性を効率的に検索できます。
- `Duration` の単位は OTLP の慣例に従いナノ秒（UInt64）です。
- TTL は現行の Observability の ClickHouse の保持期間に合わせて 3 日とし、MVC 後に延長します。
- ORDER BY の最初を `ServiceName` にすることで、サービス別に効率よく絞り込めます。これは、マテリアライズドビューが CI 関連のスパンだけを効率よく処理するうえで重要です。

#### `ci_job_telemetry_traces` — CI 固有のマテリアライズドビューの出力先 {#ci_job_telemetry_traces--ci-specific-materialized-view-target}

マテリアライズドビューは `otel_traces` を CI のサービス名で絞り込み、OTLP 属性を CI 固有のクエリ向けに最適化した型付き列に非正規化します。

```sql
CREATE TABLE ci_job_telemetry_traces
(
    pipeline_id UInt64 DEFAULT 0 CODEC(DoubleDelta, LZ4),
    pipeline_source LowCardinality(String) DEFAULT '',
    build_id UInt64 DEFAULT 0 CODEC(DoubleDelta, LZ4),
    project_id UInt64 DEFAULT 0 CODEC(DoubleDelta, LZ4),
    runner_id UInt64 DEFAULT 0 CODEC(DoubleDelta, LZ4),
    runner_manager_system_xid String DEFAULT '' CODEC(ZSTD(1)),
    trace_id String DEFAULT '' CODEC(ZSTD(1)),
    span_id String DEFAULT '' CODEC(ZSTD(1)),
    parent_span_id String DEFAULT '' CODEC(ZSTD(1)),
    traversal_path String DEFAULT '0/' CODEC(ZSTD(3)),
    span_name LowCardinality(String) DEFAULT '',
    service_name LowCardinality(String) DEFAULT '',
    dispatch_path LowCardinality(String) DEFAULT '',
    job_status LowCardinality(String) DEFAULT '',
    status_code LowCardinality(String) DEFAULT '',
    status_message String DEFAULT '' CODEC(ZSTD(1)),
    start_time DateTime64(9, 'UTC') DEFAULT 0 CODEC(Delta, ZSTD(1)),
    duration_ns UInt64 DEFAULT 0 CODEC(ZSTD(1)),
    retry_count UInt8 DEFAULT 0,
    resource_type LowCardinality(String) DEFAULT '',
    resource_operation LowCardinality(String) DEFAULT '',
    resource_key String DEFAULT '' CODEC(ZSTD(1)),
    resource_hit LowCardinality(String) DEFAULT '',
    rx_bytes Int64 DEFAULT -1,
    tx_bytes Int64 DEFAULT -1,
    metadata String DEFAULT '' CODEC(ZSTD(3))
)
ENGINE = MergeTree
PARTITION BY toDate(start_time)
ORDER BY (traversal_path, build_id, span_name, start_time)
TTL toDate(start_time) + toIntervalDay(3)
SETTINGS index_granularity = 8192, ttl_only_drop_parts = 1;
```

```sql
CREATE MATERIALIZED VIEW ci_job_telemetry_traces_mv
TO ci_job_telemetry_traces
AS
-- Merge per key: a span attribute overrides the same resource attribute, even if empty.
WITH mapUpdate(ResourceAttributes, SpanAttributes) AS ci_attributes
SELECT
    -- Extract CI context into typed columns for efficient querying.
    -- Map values are strings; toUInt64OrZero/toUInt8OrZero coerce to native types.
    toUInt64OrZero(ci_attributes['ci.pipeline.id']) AS pipeline_id,
    ci_attributes['ci.pipeline.source'] AS pipeline_source,
    toUInt64OrZero(ci_attributes['ci.job.id']) AS build_id,
    toUInt64OrZero(ci_attributes['ci.project.id']) AS project_id,
    toUInt64OrZero(ci_attributes['ci.runner.id']) AS runner_id,
    ci_attributes['ci.runner_manager.system_xid'] AS runner_manager_system_xid,
    TraceId AS trace_id,
    SpanId AS span_id,
    ParentSpanId AS parent_span_id,
    -- Resolve namespace hierarchy from project_id via ClickHouse dictionary.
    -- Enables org/group/project-level aggregation queries (Siphon pattern).
    -- Falls back to '0/' when project_id is missing or zero.
    multiIf(
      toUInt64OrZero(ci_attributes['ci.project.id']) != 0,
      dictGetOrDefault('project_traversal_paths_dict', 'traversal_path',
        toUInt64OrZero(ci_attributes['ci.project.id']), '0/'),
      '0/'
    ) AS traversal_path,
    SpanName AS span_name,
    -- Denormalized from otel_traces to avoid joins when filtering by source component.
    ServiceName AS service_name,
    ci_attributes['ci.job.dispatch_path'] AS dispatch_path,
    -- CI job outcome (success/failed/canceled/skipped); set on job_execution or job_lifecycle spans.
    SpanAttributes['ci.job.status'] AS job_status,
    -- Standard OTLP status fields for span-level outcome.
    StatusCode AS status_code,
    StatusMessage AS status_message,
    Timestamp AS start_time,
    -- Duration is in nanoseconds (UInt64), matching the OTLP wire format.
    Duration AS duration_ns,
    toUInt8OrZero(SpanAttributes['ci.operation.retry_count']) AS retry_count,
    -- Resource abstraction columns: enable efficient aggregation (e.g. cache hit ratios)
    -- without Map extraction at query time. See "Resource abstraction" section.
    SpanAttributes['ci.resource.type'] AS resource_type,
    SpanAttributes['ci.resource.operation'] AS resource_operation,
    SpanAttributes['ci.resource.key'] AS resource_key,
    SpanAttributes['ci.resource.hit'] AS resource_hit,
    -- Default -1 distinguishes "not reported" from "reported as 0 bytes".
    toInt64OrDefault(SpanAttributes['ci.network.rx_bytes'], toInt64(-1)) AS rx_bytes,
    toInt64OrDefault(SpanAttributes['ci.network.tx_bytes'], toInt64(-1)) AS tx_bytes,
    SpanAttributes['ci.metadata'] AS metadata
FROM otel_traces
-- Uncorrelated spans, including creation spans without CI IDs, remain in otel_traces.
WHERE ServiceName IN ('gitlab-ci-runner', 'gitlab-ci-rails')
  AND toUInt64OrZero(ci_attributes['ci.job.id']) != 0
  AND toUInt64OrZero(ci_attributes['ci.project.id']) != 0;
```

注：

- MV は `otel_traces` に挿入するたびに実行され、`ci_job_telemetry_traces` に自動でデータを格納します。OTEL Collector が `otel_traces` に書き込み、ClickHouse が変換を担うため、独自のエクスポーターコンポーネントは不要です。
- `ci_attributes` はサービス名にかかわらず、リソース属性とスパン属性をキー単位で結合します。両方のマップにキーがあればスパン属性が優先され、その値が空でもリソース属性の値に切り替わることはありません。結合したマップを使って、型付き CI 列を埋め、プロジェクト階層を検索します。
- このビューに入るのは、有効かつ 0 以外の CI ジョブ ID とプロジェクト ID を持つ Runner および Rails のスパンだけです。Manager の環境作成スパンは、トレースコンテキストと環境 ID を持っていても CI の ID を持たない場合があります。これらは Environment Service のスパンと同様に `otel_traces` に残ります。この CI ビューに含めるには [CI の関連付けの契約](#environment-service-integration)が必要です。
- マップの優先順位やサービス名による絞り込みは認可の仕組みではありません。信頼されていない送信元からのデータは取り込み前に[送信元と CI アイデンティティの検証](#t2b-untrusted-self-hosted-runner-data)を通過する必要があります。Runner の認証情報で許可されるのは `service.name = gitlab-ci-runner` のみで、Rails や Environment Service を出力元とすることはできません。
- `trace_id`、`span_id`、`parent_span_id` は OTLP トレースコンテキストを 16 進文字列として保存します。ある関数が別の関数を呼び出す CI Functions の DAG 実行において、これらの値からスパン階層を再構築できます。
- `service_name` は `otel_traces.ServiceName` を非正規化した値です。`otel_traces` との再結合なしで各スパンの出力元（このビューでは Runner または Rails）を区別できます。
- `dispatch_path` は [Rails 統合](#workstream-rails-integration)で説明するように、Rails のジョブスパンに実行経路を記録します。値が空であれば経路は不明であり、ポーリングを表すものではありません。
- `job_status` は CI ジョブの結果（`success`、`failed`、`canceled`、`skipped`）を `job_execution`（Runner）または `job_lifecycle`（Rails）のスパン属性として記録し、失敗したジョブやスキップされたジョブを絞り込めるようにします。ジョブレベルのスパンだけに設定し、個々の CI Function のスパンには設定しません。
- `status_code` は OTLP スパンの結果を、エクスポーターが使用する文字列 `Ok`、`Error`、`Unset` のいずれかとして保存します。ジョブレベルと CI Function レベルのすべてのスパンに存在します。これを使って、ジョブ全体が成功していても `restore_cache` が失敗した場合など、個々の操作の失敗を特定できます。
- `retry_count` は再試行に対応する操作（キャッシュ、アーティファクトの操作）の再試行回数を記録します。
- `runner_id` と `runner_manager_system_xid` により、`ci_finished_builds` と結合せずに Runner 別のパフォーマンスを分析できます。
- `traversal_path` は [Siphon に似た階層の非正規化](https://docs.gitlab.com/development/database/clickhouse/clickhouse_table_design_with_siphon/#create-a-hierarchy-lookup-optimized-table)により、組織、グループ、プロジェクト単位のレポートを可能にします。挿入時に MV がディクショナリを参照して値を算出します。
- `resource_type`、`resource_key`、`resource_operation`、`resource_hit` により、Map から値を取り出すことなく、キャッシュヒット率などを効率よく集計できます。[リソースの抽象化](#resource-abstraction)を参照してください。
- `rx_bytes` と `tx_bytes` はネットワーク操作中の受信バイト数と送信バイト数を記録し、転送レートの分析（ダウンロード速度なら `rx_bytes / duration_ns`）や関数をまたぐ集計を可能にします。値を設定する列は関数の種類で決まります。ダウンロード（`pull_image`、`get_sources`、`restore_cache`、`download_artifacts`）では `rx_bytes`、アップロード（`archive_cache`、`upload_artifacts`）では `tx_bytes` を設定します。デフォルト値は `-1`（未報告／取得不可）で、`0`（0 バイトとして報告）と区別します。`WHERE rx_bytes >= 0` を使用すると、メトリクスを報告したスパンだけに絞り込めます。
- `metadata` はクエリの頻度が低い追加のスパン属性を JSON 文字列として保存します。最もよく使うクエリパターンには `resource_*` 列を使います。
- `start_time` には `DateTime64(9)`（ナノ秒精度）、`duration_ns` には `UInt64`（ナノ秒）を使用します。どちらも `otel_traces` で採用している OTLP の慣例に従います。
- **スパンの順序**：スパンは順不同で到着します。子スパンは `parent_span_id` を使って親を参照します。クエリ時に `trace_id` と `span_id = parent_span_id` の両方で結合して、階層を再構築します。これは分散トレーシングにおける OTLP の標準的な動作に従っています。`job_execution` などの親スパンは、子スパンの後、自身が完了した時点でストリーミングします。
- サービスをまたぐトレース全体の再構築には、このフィルター済みビューだけでなく `otel_traces` を使用します。親スパンが Environment Service の操作や CI テーブルの対象外のスパンである場合があるためです。トレース ID を共有しても、他のプロジェクトのスパンへのアクセス権は付与されません。クエリの認可は引き続き必要です。
- `traversal_path` を ORDER BY の先頭に置き、プロジェクトやネームスペース階層で絞り込むクエリを最適化します。
- 終了時刻は必要なときに `start_time + duration_ns` で算出できます。`start_time` だけを保存することでストレージを節約します。
- タイムスタンプから計算せずに効率よく絞り込みや集計ができるよう、`duration_ns` は実体化します。
- 初期の保持期間は、現在の Observability の ClickHouse に合わせて 3 日間とします（[コスト見積もり](#cost-estimation-gitlabcom)を参照）。
- `ci_job_telemetry_traces` の圧縮コーデックは[予備調査](https://gitlab.com/gitlab-org/analytics-section/siphon/-/issues/172)に基づいています。テーブルを作成する前に代表的なデータを使って検証する必要があります。

#### スパン階層 {#span-hierarchy}

次の図は [CI 移行の提案（!21917）](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/21917)におけるタイミングを示したもので、実装済みの動作ではありません。スパンの名前と所要時間は例です。セクションは出力元のコンポーネントと操作をまとめるためのもので、最終的な親子関係を表しません。

```mermaid
%%{init: {'gantt': {'leftPadding': 240}}}%%
gantt
    title CI Job Telemetry - Proposed Environment Service Timing
    dateFormat HH:mm:ss
    axisFormat %H:%M:%S

    section Rails lifecycle
    job_lifecycle (root)           :crit, rails, 00:00:00, 175s

    section Rails states
    job_pending                    :rp, 00:00:00, 26s
    job_running                    :rrun, 00:00:26, 149s

    section Environment Service
    environment_placement          :active, placement, 00:00:00, 8s
    environment_creation           :active, creation, 00:00:08, 17s
    run_tracking                   :active, run, 00:00:25, 149s

    section Placement admission checks
    admission_check (Provider A)   :admit1, 00:00:03, 1s
    admission_check (Provider B)   :admit2, 00:00:05, 2s

    section Runner environment creation
    prepare_executor               :prep, 00:00:08, 4s
    pull_image                     :pull, after prep, 13s

    section Runner CI execution
    job_execution                  :exec, 00:00:26, 147s

    section CI execution operations
    input_preparation              :inputs, 00:00:26, 2s
    get_sources                    :git, after inputs, 10s
    restore_cache                  :cache, after git, 7s
    step_script                    :script, after cache, 108s
    archive_cache                  :archive, after script, 8s
    upload_artifacts (junit)       :up1, after archive, 7s
    upload_artifacts (coverage)    :up2, after up1, 5s
```

Rails の `job_lifecycle` は各ジョブのルートスパンで、[Rails のジョブステートマシン](https://gitlab.com/gitlab-org/gitlab/-/blob/master/app/models/concerns/ci/has_status.rb)に対応する `job_pending` と `job_running` を子に持ちます。キューでの待ち時間（created → pending）は専用のスパンを用意する代わりに ClickHouse のタイムスタンプから算出できます。これにより、未実行の手動ジョブや条件を満たさない `when: on_failure` ジョブなど、一度も有効にならないジョブにキュースパンを作らずに済みます。

!21917 の案では、環境の準備が整った後で Rails がジョブの開始を許可するまで、CI は pending のままです。そのため、配置と作成の処理は `job_pending` の下でトレースできます。配置スパンには待機、マッチング、受け入れ判定の繰り返し、割り当てが含まれます。各コントローラーの判定には、提案された Provider、コントローラー、その判断を特定する子スパンがあります。この例では Provider A を却下し、Provider B を承認します。待機の理由の変化はイベントとして記録し、固定されたスケジューリングの各段階を一度ずつ通ると仮定しません。

この例では Run を送信する前に環境を作成します。Run の追跡は開始から 25 秒の時点で始まり、その後の 26 秒時点で Rails が CI の実行を許可します。Runner は 173 秒で終了し、Environment Service が 174 秒で Run の結果を保存し、Rails が 175 秒でジョブの結果を記録します。そのため、実行終了後もしばらくは CI が running のままです。Run は pending と running の境界をまたぐため、`job_running` と同一視せず、この関係を親子関係またはスパンリンクで表す必要があります。

Runner の `job_execution` は、開始を許可された後の入力準備と CI ステージを含みます。環境作成中の Executor の準備やイメージのプルはその場で測定し、CI 実行時に重ねて計上しません。それ以前の操作のトレースには[フェーズ 2 の伝播契約](#environment-service-trace-propagation-phase-2)が必要です。図は pending から始まり、その前の created 状態での待機と、後の環境のクリーンアップは省略しています。Run の最終的な親子関係と準備ステージの境界は引き続き[統合作業](#workstream-job-router-telemetry)の対象です。

階層の深さは拡張できます。CI Functions の成熟に伴い、`step_run` が `step_action` を呼び出すような関数の入れ子呼び出しによって、トレースの階層はさらに深くなります。

### テレメトリーの取り込みパイプライン {#telemetry-ingestion-pipeline}

取り込み経路では、標準の OTEL Collector と [ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter)を使って `otel_traces` に直接書き込みます。中間のメッセージキュー（NATS、PubSub）やカスタムエクスポーターは使いません。CI 固有の非正規化は、挿入時に[マテリアライズドビュー](#clickhouse-schema)が処理します。

**エンドポイント設定とスケーリング**：すべてのテレメトリー送信元（Runner、Environment Service、Rails）が、共通の既知の OTEL Collector エンドポイントにプッシュします。ポーリング方式の Runner は、Rails からジョブペイロードの [`features.tracing`](#job-payload-changes) でエンドポイント URL を受け取ります。提案中のサービス経路で環境を作成するには、[それより前の段階での設定](#environment-service-trace-propagation-phase-2)が必要です。Rails と Environment Service では、エンドポイントはアプリケーションまたはインフラストラクチャの設定です。規模が大きくなると、OTEL Collector の [loadbalancing エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/loadbalancingexporter)がコンシステントハッシュを使い、`traceID` に基づいてスパンをルーティングします。これにより、同じジョブのスパンはすべて同じバックエンド Collector に届きます。アプリケーションにルーティングロジックを追加せずに水平スケーリングでき、下流の利用側ではトレース単位の処理が可能です。取り込み前に失われたスパンの復元や、トレースの完全性の保証はできません。loadbalancing エクスポーターは DNS と Kubernetes のサービスディスカバリに対応し、バックエンドを自動で解決します。

取り込み層は標準の OTLP データを書き込みます。CI 固有の意味付けには関与しません。次の変換はマテリアライズドビューが担当します。

- CI ジョブ ID とプロジェクト ID がともにゼロ以外の Runner と Rails のスパンを選択します。それ以外のスパンは `otel_traces` に残ります。
- `ResourceAttributes` と `SpanAttributes` のマップから非正規化した列を取り出します。
- ClickHouse の辞書を参照し、`project_id` から `traversal_path` を算出します。

**この方式の利点**：

- **サービスに依存しない**：取り込み層はどのような OTLP データでも扱えるため、GitLab の他のサービスも
  パイプラインを変更せずにトレースを送信できます。
- **カスタムエクスポーターが不要**：CI 固有の変換は ClickHouse のマテリアライズドビューで行うため、アプリケーションコードに実装する必要がありません。
- **PostgreSQL での一時保存が不要**：データは ClickHouse に直接流れます。
- **ドメインの分離**：テレメトリーバックエンドは CI/CD の知識を必要としません。ドメインロジックはマテリアライズドビューの定義に置きます。
- **ClickStack との整合性**：ストレージ層は [ClickStack のトレーススキーマ](https://clickhouse.com/docs/use-cases/observability/clickstack/ingesting-data/schemas#traces)と機能上互換であり、その上にドメイン固有のマテリアライズドビューを重ねます。

#### データ変換の例 {#data-transformation-example}

次の例では、複数の CI Functions を含むジョブがパイプラインを通る過程でどのように変換されるかを示します。取り込みに成功したスパンごとに、ClickHouse に 1 行が作成されます。

**トレース ID とスパン ID のエンコード**：

- **トレース ID**：パイプライン ID をゼロ埋めした 32 桁の 16 進文字列にエンコードします（`fmt.Sprintf("%032x", pipelineID)`）。パイプライン ID が `1975306` の場合は `000000000000000000000000001e240a` になります。同じパイプライン内の全ジョブがこの[トレース ID](#key-definitions)を共有します。
- **スパン ID**：Runner のスパンには SDK が生成したランダムな ID を使います。スパン作成前に ID を確定する必要がある Rails のライフサイクルスパンには、[事前に ID を確定する仕組み](#coordinating-span-ids-across-rails-request-boundaries)を使います。
- **親スパン ID**：以下の CI Function のスパンは Runner の `job_execution` スパンを参照します。その親は Rails の `job_running` スパンです。

**1. Runner が OTLP スパンをストリーミングする（説明のためバッチとして表示）：**

Collector はリソース属性 `service.name` から `ServiceName` を導出します。[OTLP の JSON エンコーディング](https://opentelemetry.io/docs/specs/otlp/#json-protobuf-encoding)では列挙値を整数で表します。`kind: 1` は内部スパン、ステータスコード `1` と `2` はそれぞれ OK と ERROR です。以下の SQL の例では、ClickHouse エクスポーターが文字列表現の `Internal`、`Ok`、`Error` を格納します。

```json
{
  "resourceSpans": [{
    "resource": {
      "attributes": [
        { "key": "service.name", "value": { "stringValue": "gitlab-ci-runner" } },
        { "key": "ci.pipeline.id", "value": { "intValue": "12345" } },
        { "key": "ci.pipeline.source", "value": { "stringValue": "push" } },
        { "key": "ci.job.id", "value": { "intValue": "67890" } },
        { "key": "ci.project.id", "value": { "intValue": "11111" } },
        { "key": "ci.runner.id", "value": { "intValue": "1001" } },
        { "key": "ci.runner_manager.system_xid", "value": { "stringValue": "r_vMRp4ZzJkLy2" } }
      ]
    },
    "scopeSpans": [{
      "spans": [
        {
          "name": "restore_cache",
          "kind": 1,
          "traceId": "00000000000000000000000000003039",
          "spanId": "EEE19B7EC3C1B174",
          "parentSpanId": "DDD19B7EC3C1B173",
          "startTimeUnixNano": "1736690408900000000",
          "endTimeUnixNano": "1736690412100000000",
          "status": { "code": 1 },
          "attributes": [
            { "key": "ci.resource.type", "value": { "stringValue": "cache" } },
            { "key": "ci.resource.key", "value": { "stringValue": "ruby-gems-a1b2c3d4" } },
            { "key": "ci.resource.operation", "value": { "stringValue": "restore" } },
            { "key": "ci.resource.hit", "value": { "boolValue": true } },
            { "key": "ci.network.rx_bytes", "value": { "intValue": "52428800" } }
          ]
        },
        {
          "name": "step_script",
          "kind": 1,
          "traceId": "00000000000000000000000000003039",
          "spanId": "FFF19B7EC3C1B175",
          "parentSpanId": "DDD19B7EC3C1B173",
          "startTimeUnixNano": "1736690412100000000",
          "endTimeUnixNano": "1736690532100000000",
          "status": { "code": 1 },
          "attributes": []
        },
        {
          "name": "upload_artifacts",
          "kind": 1,
          "traceId": "00000000000000000000000000003039",
          "spanId": "AAA19B7EC3C1B176",
          "parentSpanId": "DDD19B7EC3C1B173",
          "startTimeUnixNano": "1736690532100000000",
          "endTimeUnixNano": "1736690535600000000",
          "status": { "code": 1 },
          "attributes": [
            { "key": "ci.resource.type", "value": { "stringValue": "artifact" } },
            { "key": "ci.resource.key", "value": { "stringValue": "junit-report" } },
            { "key": "ci.resource.operation", "value": { "stringValue": "upload" } }
          ]
        },
        {
          "name": "upload_artifacts",
          "kind": 1,
          "traceId": "00000000000000000000000000003039",
          "spanId": "BBB19B7EC3C1B177",
          "parentSpanId": "DDD19B7EC3C1B173",
          "startTimeUnixNano": "1736690535600000000",
          "endTimeUnixNano": "1736690538200000000",
          "status": { "code": 2, "message": "Upload retries exhausted" },
          "attributes": [
            { "key": "ci.resource.type", "value": { "stringValue": "artifact" } },
            { "key": "ci.resource.key", "value": { "stringValue": "coverage-html" } },
            { "key": "ci.operation.retry_count", "value": { "intValue": "2" } },
            { "key": "ci.resource.operation", "value": { "stringValue": "upload" } }
          ]
        }
      ]
    }]
  }]
}
```

**2. OTEL Collector がサービスに依存しない `otel_traces` テーブルに挿入する：**

取り込み層は、CI 固有のロジックを使わず、OTLP から ClickHouse への標準マッピングを実行します。OTLP スパンは `otel_traces` の行と 1 対 1 に対応し、すべての属性を `Map` 列に保持します。

```sql
INSERT INTO otel_traces
  (Timestamp, TraceId, SpanId, ParentSpanId, SpanName, SpanKind,
   ServiceName, ResourceAttributes, ScopeName, SpanAttributes,
   Duration, StatusCode, StatusMessage)
VALUES
  ('2025-01-12 14:00:08.900000000',
   '00000000000000000000000000003039', 'EEE19B7EC3C1B174', 'DDD19B7EC3C1B173',
   'restore_cache', 'Internal',
    'gitlab-ci-runner',
     {'service.name': 'gitlab-ci-runner', 'ci.pipeline.id': '12345', 'ci.pipeline.source': 'push', 'ci.job.id': '67890', 'ci.project.id': '11111', 'ci.runner.id': '1001', 'ci.runner_manager.system_xid': 'r_vMRp4ZzJkLy2'},
   'gitlab-runner', {'ci.resource.type': 'cache', 'ci.resource.key': 'ruby-gems-a1b2c3d4', 'ci.resource.operation': 'restore', 'ci.resource.hit': 'true', 'ci.network.rx_bytes': '52428800'},
    3200000000, 'Ok', '');
-- Additional spans follow the same pattern.
```

**3. マテリアライズドビューが自動で `ci_job_telemetry_traces` にデータを格納する：**

挿入時に、マテリアライズドビュー [`ci_job_telemetry_traces_mv`](#clickhouse-schema) が、CI ジョブ ID とプロジェクト ID がともにゼロ以外の Runner と Rails のスパンを選択します。これらの ID を持たないスパンと Environment Service のスパンは、CI との関連付けの仕様が決まるまで `otel_traces` に残ります。ビューは、選択したスパンの `Map` 属性から非正規化した列を抽出します。上記のスパンからは次の行が得られます。

| `build_id` | `span_name`        | `status_code`     | `duration_ns`  | `retry_count` | `resource_type` | `resource_key`       | `resource_hit` |
| ---------- | ------------------ | ------------ | -------------- | ------------- | --------------- | -------------------- | -------------- |
| 67890      | `restore_cache`    | `Ok`               | 3200000000     | 0             | `cache`         | `ruby-gems-a1b2c3d4` | `true`         |
| 67890      | `step_script`      | `Ok`               | 120000000000   | 0             |                 |                      |                |
| 67890      | `upload_artifacts` | `Ok`               | 3500000000     | 0             | `artifact`      | `junit-report`       |                |
| 67890      | `upload_artifacts` | `Error`            | 2600000000     | 2             | `artifact`      | `coverage-html`      |                |

MV が全フィールドを抽出します（完全なマッピングは [`SELECT` の定義](#clickhouse-schema)を参照してください）。`traversal_path` 列は、マテリアライズドビューの `SELECT` 式が `project_traversal_paths_dict` からプロジェクトのネームスペース階層を引いて算出します。

### 複数の送信元にまたがるトレースの連携 {#multi-source-trace-coordination}

ポーリング方式の MVC では、Rails と Runner が同じパイプラインにスパンを送信します。フェーズ 2 では Environment Service も加わる予定です。ポーリング経路のトレースは次のように連携します。

1. **Rails がトレースコンテキストを初期化する**：Rails はトレースコンテキストをジョブのライフサイクルに関連付け、ディスパッチ時に pending と running の親 ID を取得できるようにします。
   - `trace_id`：**ルートパイプライン**の ID から導出します（32 桁の 16 進表記）。パイプライン階層内の全ジョブが、
     親、子、孫のどのパイプラインに属するかにかかわらず、この値を共有します。
   - `span_id`：このジョブの[ジョブスパン](#key-definitions)用に生成します。

1. **トレースコンテキストを Runner に渡す**：トレースコンテキストをジョブリクエストのペイロード
   （`/api/v4/jobs/request` のレスポンス）に含めることで、Runner は自身のスパンを適切なジョブスパンの配下に配置できます。

1. **全ジョブが同じトレース ID を共有する**：パイプライン階層全体で計装した全ジョブが、ルートパイプラインから導出した同じ
   [トレース ID](#key-definitions) を共有します。これにより、オブザーバビリティプラットフォームはパイプライン階層を一つのトレースとして表示できます。ルートパイプラインのジョブは最上位のスパンとなり、子パイプラインのジョブはトリガージョブの配下にネストします。

1. **子パイプラインのネスト**：子パイプラインはルートパイプラインのトレース ID を継承します。子パイプラインのジョブに対応する Rails の
   `job_lifecycle` スパンは、トリガー（ブリッジ）ジョブのスパンの子として作成します。したがってトレースツリーでは、子パイプラインのスパンがトリガージョブの配下に表示されます。これは多階層のパイプライン（子の子）にも再帰的に適用されます。`features.tracing` の `span_parent_id` が常に参照するのは Rails の `job_running` のスパン ID であり、トリガージョブのスパン ID ではありません。結果として `job_lifecycle` → `job_running` → `job_execution` という階層になります。

```mermaid
sequenceDiagram
    participant Rails as GitLab Rails
    participant Runner as GitLab Runner
    participant Collector as OTEL Collector

    Note over Rails: Job becomes pending
    Rails->>Rails: Initialize trace context<br/>(trace_id from root pipeline_id, job span_id)

    Runner->>Rails: Request job
    Rails->>Rails: Set job status to running
    Rails-->>Runner: Job payload + features.tracing<br/>(trace_id, span_parent_id pointing at the job_running span)

    Note over Runner: Runner executes job, streams spans as they complete
    Runner->>Collector: Stream prepare_executor span
    Runner->>Collector: Stream pull_image span
    Runner->>Collector: Stream get_sources span
    Runner->>Collector: Stream step_script span
    Runner->>Collector: Stream upload_artifacts span
    Runner->>Collector: Stream root job_execution span

    Runner->>Rails: Update job status (success/failed)
```

注：スパンをストリーミングするのは**完了時**で、その全所要時間を含めます。開始時と終了時の 2 回に分けて送信するわけではありません。この図は MVC の構成（Runner のテレメトリーと Rails のライフサイクルスパン）を示しています。フェーズ 2 では次を追加します。

- **フェーズ 2、Environment Service の作業**：環境の配置、ライフサイクル、Run のスパンを追加します。最終的な名称と CI への関連付けは未定です。

#### Environment Service におけるトレースの伝播（フェーズ 2） {#environment-service-trace-propagation-phase-2}

[CI 移行案（!21917）](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/21917)では、環境の準備が整った後、Runner が受け取るジョブ開始レスポンスにジョブペイロードを移します。提案中の実行設定 `features.tracing` はそこで返されますが、環境作成をトレースするには間に合いません。フェーズ 2 には以下が必要です。

1. Rails はディスパッチ前にパイプラインのサンプリングを決定します。ポンプ、AutoFlow ワークフロー、リモートモジュールが、環境の作成と各 Run に汎用のトレースコンテキストを伝播させます。形式としては、サンプリングのフラグを含む W3C の `traceparent` と `tracestate` を提案します。CI 識別子とエクスポーター設定は別に扱います。環境作成には pending 操作のコンテキストを使用します。Run は CI の状態境界をまたぐことがあるため、独自のコンテキストが必要です。
1. Environment Service は、受理した操作と保留中のマネージャーコマンドに対応するコンテキストを保存します。その後のスケジューラー処理、受付可否のチェック、別のレプリカを経由した配信、復旧でもこの関連付けを保持する必要があります。再試行では受理済みのコンテキストとサンプリングの決定を再利用します。リクエスト終了後も処理は続くため、リクエストのメタデータだけでは不十分です。
1. マネージャーは、エグゼキューターの準備やイメージのプルに先立ち、環境作成のコンテキストと信頼できるエクスポーター設定を受け取ります。その後のジョブ開始レスポンスで、`job_running` を親とする CI 実行コンテキストを提供します。作成時のエクスポーター設定を安全に配信する方法は[未定](#environment-service-integration)です。汎用 Environment API では、まだこの伝播の仕様を定めていません。
1. Environment Service とマネージャーは、CI に関連付けた処理について独自にサンプリングし直さず、親をサンプリングしなかった場合も含めて Rails の決定に従います。共有プロバイダーには、このコンテキストに対する親ベースのサンプリングが必要です。CI 以外の処理には別のポリシーを使用できます。

トレースコンテキストは、実行を新たに開始することなく、永続ワークフローの待機や配信の再試行をまたいで伝播する必要があります。そのために、再起動をまたいで進行中のスパンをメモリに保持する必要はありません。長時間の待機と復旧を、範囲を限定したスパンとリンクでどう表すかは[未定](#environment-service-integration)です。テレメトリーの欠落やエクスポーターの失敗が、配置、実行、キャンセル、クリーンアップを妨げてはいけません。この要件によって、ベストエフォートのスパンエクスポートの永続性が保証されるわけではありません。

#### Rails のリクエスト境界をまたぐスパン ID の調整 {#coordinating-span-ids-across-rails-request-boundaries}

ペイロードの構築と Rails の状態遷移のどちらが先でも、`job_running` のスパン ID は両者で一致する必要があります。Rails がスパン作成前に ID を確定しなければならない場合は、後で OTel SDK がまったく同じ ID を出力する必要があります。SDK の `start_span` API はスパン ID を引数に取らないため、カスタムの [`IdGenerator`](https://github.com/open-telemetry/opentelemetry-ruby/blob/opentelemetry-sdk%2Fv1.11.0/sdk/lib/opentelemetry/sdk/trace/tracer_provider.rb#L145) が、サポートされる唯一の ID 注入箇所です。

CI テレメトリーの `TracerProvider` には、スレッドローカルで一度だけ使える事前設定 API を公開する `DeterministicIdGenerator` を組み込みます。このパターンは CI 以外でも再利用できます。「確定済み」の ID は保存しません。`POST /api/v4/jobs/request` ハンドラー（`features.tracing.span_parent_id` に格納）と `pending → running` の状態遷移（スパンを作成する際に使用）の両方が参照できるジョブ識別子から決定論的に導出します。提案中のサービス経路でも、ジョブ開始ハンドラーで同じ導出方法を使う必要があります。両経路は状態を共有せず、同じ値を独立に算出します。

```ruby
id_generator.with_span_id(committed_hex_id) do
  tracer.start_span("job_running") { ... }   # emits a span whose ID == committed_hex_id
end
```

事前設定した値はスレッドごとに保持し、そのスレッドの次のスパンが消費します。それ以外はすべてランダムなままです。ID は保存せずに導出するため、ジョブが放棄されても DB への書き込みやクリーンアップのコストは発生しません。

### ジョブペイロードの変更 {#job-payload-changes}

ポーリングでは、`/api/v4/jobs/request` のレスポンスに CI ジョブテレメトリー用の統一オブジェクト `features.tracing` を含めます。!21917 では、これらの実行設定はジョブ開始レスポンスで受け取る形になります。環境の作成には、別途[フェーズ 2 の伝播仕様](#environment-service-trace-propagation-phase-2)が必要です。ポーリングのペイロードを示します。

```json
// Top-level pipeline job on GitLab.com hosted runner (GCE OIDC auth):
{
  "features": {
    "tracing": {
      "trace_id": "000000000000000000000000001e240a",
      "span_parent_id": "a1b2c3d4e5f60718",
      "otel_endpoints": [
        {
          "url": "https://otel-collector.gitlab.example.com:4318",
          "auth": {
            "type": "http_bearer_gcp_oidc",
            "http_bearer_gcp_oidc": {
              "audience": "ci-runner-traces"
            }
          }
        }
      ]
    }
  }
}

// Child pipeline job (the job_lifecycle span is nested under the bridge job's span):
{
  "features": {
    "tracing": {
      "trace_id": "000000000000000000000000001e240a",
      "span_parent_id": "b2c3d4e5f6071829",
      "otel_endpoints": [
        {
          "url": "https://otel-collector.gitlab.example.com:4318",
          "auth": {
            "type": "http_bearer_gcp_oidc",
            "http_bearer_gcp_oidc": {
              "audience": "ci-runner-traces"
            }
          }
        }
      ]
    }
  }
}

```

| フィールド | 型 | 説明 |
|-------|------|-------------|
| `trace_id` | 文字列（32 桁の 16 進数） | **ルート**パイプライン ID から導出する[トレース ID](#key-definitions)。パイプライン階層（親・子パイプライン）の全ジョブがこの値を共有します。 |
| `span_parent_id` | 文字列（16 桁の 16 進数） | このジョブの Rails `job_running` スパンの ID。Runner はこれを使って `job_execution` スパンの親を `job_running` に設定し、`job_lifecycle` → `job_running` → `job_execution` の階層を作ります。子パイプラインのジョブでは、`job_lifecycle` スパン自体がトリガー（ブリッジ）ジョブのスパンの子です。 |
| `otel_endpoints` | オブジェクトの配列 | OTEL Collector エンドポイントの設定。各オブジェクトには `url`（エンドポイント URL。スキームでトランスポートプロトコルを決定し、`https://` は OTLP/HTTP、`grpcs://` は OTLP/gRPC）と、省略可能な `auth` オブジェクトが入ります。MVC では 1 エントリのみで、Rails アプリケーション設定にある GitLab の Collector を指定します。Runner は各エントリにつき OTLP エクスポーターを一つ構成し、URL スキームに基づいて HTTP または gRPC を選択します。`auth` がない場合は認証なしでエクスポートします。各フィールドの詳細は[エンドポイント認証スキーマ](#endpoint-auth-schema)を参照してください。[将来の拡張](#future-work-byo-otlp-endpoints)では、顧客が構成した持ち込みの OTLP 送信先を 2 件目として追加する可能性があります。 |

**ポーリングペイロードの意味：**

- **`features.tracing` が存在する**場合、そのジョブのパイプラインでテレメトリーが有効であり、**サンプリング対象に選ばれた**ことを示します。
  指定がなければ、Runner はポーリングで取得したジョブのテレメトリーをスキップします。このルールによって、別途設定したマネージャーや Environment Service のトレースが無効になることはありません。
- **有効化**するかどうかは、プロジェクト単位のフィーチャーフラグ、OTEL Collector エンドポイントの設定（Rails アプリケーション設定）、
  そしてグローバルなサンプリング率をルートパイプライン ID ごとに決定論的に適用した[サンプリングの決定](#sampling-strategy)で制御します。三つの条件をすべて満たすと `features.tracing` を含めます。Rails がすでに判断しているため、このオブジェクト自体はサンプリング設定を持ちません。

#### エンドポイント認証スキーマ {#endpoint-auth-schema}

`otel_endpoints` の各エントリは以下のフィールドを持つオブジェクトです。

| フィールド | 型 | 説明 |
|-------|------|-------------|
| `url` | 文字列（URL） | OTLP エンドポイント URL。必須です。URL スキームによってトランスポートプロトコルが決まります。OTLP/HTTP には `https://` または `http://`、OTLP/gRPC には `grpcs://` または `grpc://` を使います。GitLab の Collector は OTLP/HTTP を使用します。 |
| `auth` | オブジェクト、省略可能 | 認証の設定です。指定がない場合、Runner は認証なしでエクスポートします。型を識別する `type` と、その型と同じ名前を持つ型固有のサブオブジェクトを含みます。 |
| `auth.type` | 文字列 | 認証の種類。設定を含むサブオブジェクトを決めます。Runner は認識できない `auth.type` のエンドポイントエントリを無視します。 |

**サポートする認証の種類：**

| `type` の値 | サブオブジェクト | 説明 |
|-------------|------------|-------------|
| `http_bearer_gcp_oidc` | `auth.http_bearer_gcp_oidc` | Runner はローカルのメタデータサーバーから [GCE インスタンス ID トークン](https://cloud.google.com/compute/docs/instances/verifying-instance-identity#request_signature)を取得し、OTLP リクエストに `Authorization: Bearer <token>` として付与します。GCE VM（GitLab.com のホスト型 Runner）でのみ動作します。 |

将来の認証の種類（未実装）：

- `http_bearer_aws_oidc` — EC2 上の Runner 用の AWS IMDS ID トークン（AWS 上の Dedicated/Self-Managed）
- `http_bearer_azure_oidc` — Azure VM 上の Runner 用の Azure IMDS ID トークン
- `mtls` — クライアント証明書による認証（Self-Managed の顧客向け）

認証の種類は、設計上**プラットフォーム固有**です。Runner は種類ごとにトークン取得方法を固定します（たとえば `http_bearer_gcp_oidc` では常に GCE メタデータサーバーから取得）。Rails が渡すのは `audience` など必要最小限のパラメーターだけです。任意の URL からトークンを取得できる汎用方式では、侵害された Rails インスタンスが Runner を使って認証情報を流出させるおそれがあります。取得方法を固定することで、攻撃対象領域を限定します。（[議論](https://gitlab.com/gitlab-org/gitlab-runner/-/work_items/39231#note_3181758475)）

**`http_bearer_gcp_oidc` のフィールド：**

| フィールド | 型 | 説明 |
|-------|------|-------------|
| `audience` | 文字列 | [GCE メタデータサーバー](https://cloud.google.com/compute/docs/instances/verifying-instance-identity#request_signature)から ID トークンを取得するときに要求する `audience` クレーム。OTEL Collector の [`oidcauth` 拡張](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/extension/oidcauthextension)が、この値と想定する audience が一致することを検証します。 |

Runner は取得したトークンをキャッシュし、期限切れになる前に更新します。トークンの取得に失敗した場合は警告をログに記録し、認証なしでエクスポートを続けます（ベストエフォートのテレメトリー）。

### GitLab Runner の変更 {#gitlab-runner-changes}

Runner は各 CI Function の完了時に、テレメトリーのスパンをほぼリアルタイムでストリーミングします。各コンポーネントは、標準 OTEL SDK をラップする GitLab の Go 用オブザーバビリティライブラリ [LabKit](https://gitlab.com/gitlab-org/labkit) を使って、OTEL Collector にスパンをプッシュします。実装上の要点は次のとおりです。

1. **LabKit 経由の OTEL SDK エクスポーター**：[LabKit のトレーシング](https://gitlab.com/gitlab-org/labkit/-/blob/master/tracing/initialization_options.go)を使い、CI Functions の完了時に OTEL Collector のエンドポイントへスパンをプッシュします。ポーリングで取得するジョブでは、Rails が `features.tracing.otel_endpoints` にエンドポイント設定を含めるため、Runner 側の静的な設定は不要です。環境作成時の設定は、別途[フェーズ 2 の仕様](#environment-service-trace-propagation-phase-2)に従います。Runner は URL スキームと指定された[認証](#endpoint-auth-schema)を使用し、エンドポイントごとにエクスポーターを設定します。SDK のバッチ処理は LabKit が提供します。呼び出し側は Rails の決定に従うようサンプリングを設定する必要があります。
1. **時間の収集**：Runner はすでにトレースログ出力用に各セクションの開始と終了を追跡しています。これを拡張し、構造化されたスパンデータをストリーミングします。トレースコンテキスト（`trace_id`、`span_id`）により、将来的に [CI ジョブログとの関連付け](#ci-job-log-correlation)が可能になります。
1. **メタデータの拡充**：ジョブ設定から、イメージ名、キャッシュキー、Git のパラメーターなど関連する情報を加えます。CI の識別属性は、認証済みのジョブ設定から Runner が設定します。関数が出力した属性がこれらを上書きしてはいけません。
1. **障害時の継続動作**：テレメトリーはベストエフォートであり、ジョブの結果には影響しません。詳細は[障害処理](#failure-handling)を参照してください。
1. **機能のネゴシエーション**：ポーリング経路では、Runner はジョブペイロードのレスポンスに [`features.tracing`](#key-definitions) があるか確認します（フィールドの意味は[ジョブペイロードの変更](#job-payload-changes)を参照）。存在すれば、各エンドポイントのエクスポーターを設定してジョブを計装します。存在しなければ CI ジョブテレメトリーをスキップします。MVC の[サンプリングの決定](#sampling-strategy)は Rails が行い、Collector でのサンプリングは後段で追加します。環境の作成は別途[フェーズ 2 の伝播仕様](#environment-service-trace-propagation-phase-2)に従います。
1. **CI Functions のサポート**：Runner で CI Functions を採用すると、各関数がストリーミングされる一つのスパンになります。
1. **エクスポーターのライフサイクル**：ポーリング方式のジョブごとのプロバイダーは `job_execution` の完了後にフラッシュして終了します。マネージャー全体で共有するプロバイダーは他の環境や操作で使い続けるため、一つのジョブの完了で終了してはいけません。

注：Runner の実装の詳細は[エピック &20633](https://gitlab.com/groups/gitlab-org/-/epics/20633) で追跡します。

現在 Runner が出力するのは `service.name = runner` です。[Runner のフォローアップ #40766](https://gitlab.com/gitlab-org/gitlab-runner/-/work_items/40766) では、CI テレメトリーで使用する名前を `gitlab-ci-runner` に揃え、リソース属性をテストし、ゲートウェイの厳格な検証を有効にする前にロールアウトを調整する作業を追跡しています。この変更が入るまで、既存のエクスポートは CI ビューで提案しているサービス名フィルターに一致しません。

#### 障害処理 {#failure-handling}

テレメトリーは徹底してベストエフォートとし、失敗や遅延、動作の変更をジョブに引き起こしてはいけません。OTEL SDK が LabKit を通じて標準の耐障害性を提供し、Runner がさらに次の対策を加えます。

| 状況 | Runner の動作 |
|----------|----------------|
| **Collector に接続できない** | OTLP エクスポーターが、一時的なエラーに対し[指数バックオフとジッター](https://opentelemetry.io/docs/specs/otel/protocol/exporter/#retry)を使って再試行します。回復できないエクスポートエラーは[グローバルな `otel.ErrorHandler` に通知](https://opentelemetry.io/docs/specs/otel/error-handling/#configuring-error-handlers)し、Runner がそれを使って Prometheus のカウンターを増やします。ジョブは通常どおり実行します。 |
| **障害が長引く** | スパンを [`BatchSpanProcessor`](https://opentelemetry.io/docs/specs/otel/trace/sdk/#batching-processor) のキューにバッファリングします（上限は [`MaxQueueSize`](https://pkg.go.dev/go.opentelemetry.io/otel/sdk/trace#BatchSpanProcessorOptions)、デフォルトは 2048）。キューが満杯になると、最も古いスパンではなく、追加しようとした**新しい**スパンを破棄します。Runner は [`otel.ErrorHandler`](https://opentelemetry.io/docs/specs/otel/error-handling/#configuring-error-handlers) で破棄を検出し、Prometheus メトリクス `ci_telemetry_spans_dropped_total` を増やします。 |
| **ジョブ完了後のフラッシュがタイムアウト** | ポーリング方式のジョブごとのプロバイダーは、期限（デフォルトは 30 秒）を指定して [`TracerProvider.Shutdown(ctx)`](https://opentelemetry.io/docs/specs/otel/trace/sdk/#shutdown) を呼び出します。マネージャーの共有プロバイダーは終了せず、必要に応じて時間を制限してフラッシュします。未配信のスパンを警告とともに破棄することがあります。クリーンアップはエクスポートの成功を待ちません。 |
| **スパンの形式が不正、または受理を拒否** | Collector は `400 Bad Request` を返します（[OTLP 仕様](https://opentelemetry.io/docs/specs/otlp/#failures-1)では一時的ではないエラー）。OTLP エクスポーターは再試行せず、エラーを [`otel.ErrorHandler`](https://opentelemetry.io/docs/specs/otel/error-handling/#configuring-error-handlers) に通知します。 |
| **認証失敗（401/403）** | Runner はエラーをログに記録し、そのジョブの残りの実行期間中はテレメトリーのエクスポートを無効にします。ジョブは通常どおり続行します。 |

**設計原則**：

- **ジョブへの影響なし**：ジョブからテレメトリーの障害は見えず、終了コード、アーティファクト、ログにも影響しません。
- **スパンを永続化しない**：スパンのペイロードはメモリ内にのみバッファリングするため、Runner がクラッシュすると失われる可能性があります。これは、永続化される Environment Service の操作とともに小さなトレースコンテキストを保存することとは異なります。テレメトリーの欠落もエクスポーターの失敗も、操作の結果を変えません。
- **テレメトリー自体の可観測性**：Runner はテレメトリーの健全性を示す Prometheus メトリクス（`ci_telemetry_spans_exported_total`、`ci_telemetry_spans_dropped_total`、`ci_telemetry_export_errors_total`）を公開します。運用者は、テレメトリーパイプラインの健全性をジョブとは独立に監視できます。

#### Step-runner へのテレメトリー統合 {#step-runner-telemetry-integration}

ジョブ実行パイプラインの各コンポーネントは、標準 OTEL エクスポーターを使ってテレメトリーバックエンドにスパンをプッシュします。

```mermaid
sequenceDiagram
    box rgba(255, 180, 130, 0.5) Job Execution
        participant Step as CI Function (Step)
        participant SR as Step Runner
        participant Runner as GitLab Runner
    end
    box rgba(130, 200, 200, 0.5) Telemetry Path
        participant Collector as OTEL Collector
    end

    Note over Step,SR: Step emits spans during execution
    Step->>SR: Emit span (through SDK)
    SR->>SR: Apply "span filter" (enrich with resource metrics)
    SR->>Runner: Forward spans
    Runner->>Collector: OTLP export (with OIDC token)
    Collector->>Collector: Insert into ClickHouse
```

**アーキテクチャの要点**：

1. **LabKit を通じた標準 OTEL エクスポート**：Runner は [LabKit](https://gitlab.com/gitlab-org/labkit) を使って OTEL Collector にスパンを
   プッシュします（GitLab.com では OIDC を使って直接、Self-Managed の Runner では認証ゲートウェイを経由）。LabKit は標準 OTEL SDK をラップし、GitLab のすべての Go サービスで一貫したトレーシング設定を提供します。

1. **Step-runner のスパン収集**：Step-runner は CI Functions のスパンを収集し、Runner に転送します。
   Runner チームは[ジョブ環境からシークレットや認証情報の除去を進めている](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3073751707)ため、Step-runner からテレメトリーバックエンドに直接プッシュすることはありません。Runner がすべてのスパンを集約し、適切に認証したうえでエクスポートします。

1. **「スパンフィルター」（Platform Services）**：Step-runner は Runner に転送する前に「スパンフィルター」を適用し、スパンに追加のコンテキストを付与できます。
   フィルターは [Platform Services](https://gitlab.com/gitlab-org/gitlab-runner/-/work_items/39216) として読み込みます（CI Functions と同じ仕組みでプルする OCI イメージです）。次のような用途があります。
   - 実行環境のリソース消費メトリクス（CPU、メモリ）の追加
   - コンテナのメタデータ（イメージダイジェスト、バージョン）によるスパンの拡充
   - 環境に応じた計装（Kubernetes Pod のメトリクス、VM の統計）

1. **リソースメトリクスの収集**：CPU、RAM、ディスク I/O などのリソース使用量は、
   Step-runner に組み込む代わりに、環境固有のプラグインで収集します。これにより次の方法を使用できます。
   - Docker エグゼキューター：Docker API によるコンテナ統計の取得
   - Kubernetes エグゼキューター：Metrics Server または非同期メトリクスチャネルの利用（リソースメトリクスは Pod の外にあります）
   - Shell エグゼキューター：`/proc` の解析または cgroup メトリクスの利用

   **リソースコストの配賦**：Kubernetes ベースの Runner では、Pod のリソース**要求量**（`cpu_request`、`memory_request`）をスパン属性として出力することで、コストの推移を再構成できます。クラスターのオートスケーラーは Pod の要求量の合計に基づいてノードをプロビジョニングするため、コストは要求リソース量と時間の積に比例します。これを使い、インフラコストのチームやプロジェクトへの配賦や、リソースを過剰に確保しているジョブの特定による効率改善ができます。将来的には Kubernetes エグゼキューターに VPA（Vertical Pod Autoscaler）を統合し、OTEL パイプラインの過去の利用データに基づいてリソース要求量を自動調整できる可能性があります（[議論](https://gitlab.com/gitlab-com/request-for-help/-/work_items/4186#note_3133074265)）。

   このようにサンプリングから得たコストは参考値です。Environment Service の永続的な計量記録や、保存状態に対するストレージ使用量の計算に代わるものではありません。

1. **関数の診断情報**：OTLP スパンの属性には、CI Function の診断情報のうち選定した機密性のないものを記録できます。Environment Service が永続化する Run の結果に取って代わるものではなく、キャンセルやクリーンアップの完了を証明するものでもありません。スパンには次のようなメタデータを含められます。
   - 許可リストにある機密性のない入力メタデータ。認証情報や解決済みのシークレットは一切含めません。
   - 関数の出力と戻りコード
   - デバッグとバージョン固定に使うコンテナのバージョンとイメージハッシュ

このアーキテクチャは [Runner の技術ビジョン](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/18194)と整合しています。Step-runner を特定の実行環境に結合させず、テレメトリーの収集方法を拡張できます。

### レート制限とセキュリティ {#rate-limiting-and-security}

- **GitLab.com**：Runner は [OIDC](https://opentelemetry.io/docs/collector/configuration/#authentication)
  または[ワークロード ID](https://cloud.google.com/iam/docs/workload-identity-federation) で認証し、OTel Collector 組み込みの認証拡張を利用します。GitLab.com の Runner は私たちが管理するインフラで動作するため、標準のクラウドネイティブな ID の仕組み（OIDC トークン、証明書）で、カスタムプロキシなしに強力な認証を実現できます。必要な ACL の粒度によっては、[Identity-Aware Proxy（IAP）](https://cloud.google.com/iap) も選択肢になります。
- **Self-Managed/Dedicated（フェーズ 2、GitLab.com 以外への展開を扱う作業）**：認証ゲートウェイを通じたトークンベースの認証にフォールバックし、
  Runner トークンとジョブトークンを両方検証します（二重認証）。
  - Runner トークンで、その Runner に権限があることを検証します（長期間有効なトークン）。
  - ジョブトークン（JWT）で、そのジョブが最近この Runner によって実行されたことを `Ci::JobAuthFinder` を使って検証します。
    期限切れトークンにも猶予期間を設け、ジョブの完了後にバッファリングしていたスパンをフラッシュできるようにします。
- Runner ごとに、1 ジョブが毎秒送信できるスパン数に上限を設けます（テレメトリーの暴走対策）。
- 個別のスパンのサイズは 4 KB に制限します（メタデータには十分で、悪用を防止できます）。
- ジョブごとにエクスポートできるスパンは最大 1000 個です。上限はテレメトリーにのみ適用し、CI Function の実行を制限しません。余分なスパンは破棄し、処理を続けます。

### サンプリング戦略 {#sampling-strategy}

サンプリングには**段階的なアプローチ**を取り、最初は Rails 側で制御し、運用の確度が高まるにつれて Collector 側の高度な仕組みを追加します（[最初の議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3109467086)、[補足説明](https://gitlab.com/gitlab-org/gitlab-runner/-/work_items/39231#note_3164573891)）。

#### 第 1 段階：Rails 側の決定論的ヘッドサンプリング（MVC） {#stage-1-rails-side-deterministic-head-sampling-mvc}

Rails はジョブペイロードに `features.tracing` を含める**前に**、サンプリングの対象を決定します。対象のパイプラインだけがテレメトリーのトラフィックを発生させ、破棄するデータのために Collector が過負荷になることを防げるので、オーバーヘッドを最小化できます。

この決定に使う制御は二つです。

1. **フィーチャーフラグ**（`ci_job_telemetry`、Project アクター）：テレメトリーを有効にするプロジェクトを制御します。
   標準の `ops` フラグで、Project に対してアクターの割合を指定します。
1. **グローバルなアプリケーション設定**（`ci_job_telemetry_sampling_rate`、浮動小数点数 0.0〜1.0）：有効化したプロジェクト内で、
   どの割合のパイプラインを計装するかを制御します。

有効化した各プロジェクトについて、Rails は**ルートパイプライン ID** のハッシュを使って決定論的にサンプリング率を適用します。したがって、同じパイプライン階層内の対象ジョブには同じ判断を適用します。プロジェクト単位の有効化により、複数のプロジェクトにまたがる子パイプラインでは対象外になるジョブもあります。また、ベストエフォートのエクスポートではスパンが失われることがあります。トレース ID を共有してサンプリングしても、完全なトレースが得られる保証はありません。

ポーリング方式の MVC 経路では、**Runner は SDK のサンプリング方式 `AlwaysOn` を使います**。ジョブペイロードに `features.tracing` があれば、すべてを計装して全スパンをエクスポートし、なければテレメトリーをすべてスキップします。ポーリングで取得したジョブでは、サンプリングするかどうかを再判定しません。マネージャーや Environment Service の共有プロバイダーは、[フェーズ 2 の仕様](#environment-service-trace-propagation-phase-2)を通じて伝播した親の決定に従います。

注：ポーリング方式のジョブごとのプロバイダーでは、Runner が [LabKit](https://gitlab.com/gitlab-org/labkit/-/merge_requests/280) 経由で統合した OTEL SDK に、バッチ処理のデフォルト設定があります。ただし、サンプリングの決定は Rails が担うため、**Runner は LabKit のデフォルトサンプラーを上書きする必要があります**。`TraceIDRatioBased(0.01)`（クライアント側で 1% をサンプリング）を `AlwaysOn`（`Config{SampleRate: 1.0}`）に変更します。

**ロールアウト計画：**

1. まず低いサンプリング率（たとえば 10%）でパイプライン全体の動作を検証します。
1. ストレージとクエリの性能が許容範囲であることを確認しながら、段階的に割合を上げます。
1. パイプラインの動作を実証したら、Customer0 の対象範囲についてはより高い割合（最大 100%）を目指します。
   CI トラフィック全体に占める割合が小さいためです。

#### 第 2 段階：Collector 側の確率的サンプリング（対象を広げたロールアウト） {#stage-2-collector-side-probabilistic-sampling-broader-rollout}

テレメトリーの対象を Customer0 以外にも拡大したら、OTEL Collector は標準の[確率的サンプラープロセッサー](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/processor/probabilisticsamplerprocessor)を使い、Rails 側の判断に**追加して**サンプリングできます。Rails や Runner の変更なしに、もう一段階の制御が可能になります。

1. エクスポーターのパイプラインごとに異なるサンプリング率を適用できます（たとえば Observability の CH インスタンスはストリーム全体を受信し、
   本番の CH インスタンスは絞り込んだ部分だけを受信します）。
1. Rails を再デプロイせず、サンプリング率を一元的に調整できます。
1. CI Functions は一般的なジョブトレースよりも詳細なスパン階層を生成するため、
   より高いサンプリング率を維持する選択肢があります。

#### 第 3 段階：テールサンプリング（将来） {#stage-3-tail-sampling-future}

長期的に理想とする戦略は[テールサンプリング](https://opentelemetry.io/docs/concepts/sampling/#tail-sampling)です。Collector がトレースの**完了後に保持するものを選ぶ**ため、結果に基づく柔軟なフィルタリングが可能です。

1. 全実行からベースラインとなるサンプル（1〜10%）を収集し、全般的な状況を把握します。
1. セットアップ中に失敗したジョブや、開始までに異常に時間がかかったジョブのトレースは**常に保持**します。
1. エラーのスパン（アーティファクトのアップロード失敗、クリティカルパス上のキャッシュミス）を含むトレースは**常に保持**します。
1. **パイプラインの起動元に基づくサンプリング**：`ci.pipeline.source` をサンプリングの軸とします。たとえば、
   有用な情報が多い `merge_request_event` パイプラインのトレースをすべて保持し、`schedule` でトリガーされたパイプラインは低い割合でサンプリングします。
1. ベースラインのサンプルを超える分については、正常な定常処理のトレースを破棄し、ストレージコストを管理します。

テールサンプリングで保持できるのは、Collector に届いたスパンのみです。失敗をすべて記録するには、対象範囲の上流で行うヘッドサンプリングをなくすか変更する必要があります。Rails がそもそも有効にしなかったトレースは復元できません。

テールサンプリングには[テールサンプリングプロセッサー](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/processor/tailsamplingprocessor)が必要です。[loadbalancing エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/loadbalancingexporter)が同じトレースの全スパンを一つの Collector インスタンスに送る仕組み（すでに[アーキテクチャ](#telemetry-ingestion-pipeline)に含まれます）が、この方式に役立ちます。

## 脅威モデル {#threat-model}

このセクションでは、テレメトリーエンドポイントのセキュリティ上の考慮事項を分析します。

### 資産 {#assets}

| 資産 | 説明 | 機密性 |
| --------------- | -------------------------------------------------------- | ------------------------------------- |
| テレメトリーデータ | CI Functions の処理時間とメタデータ | 低：運用メトリクスであり、シークレットを含みません |
| 認証情報 | OIDC トークン（GitLab.com）または Runner トークンとジョブトークン（Self-Managed） | 高：テレメトリーを送信する権限を付与します |
| ClickHouse のデータ | 複数プロジェクトにまたがるテレメトリーの集計 | 中：利用パターンが分かる可能性があります |

### 脅威の主体 {#threat-actors}

| 主体 | 可能な操作 | 動機 |
| ------------------------- | ----------------------------------- | ---------------------------------- |
| 悪意のある Runner 運用者 | Runner インフラを制御 | データの流出、リソースの悪用 |
| 侵害されたジョブ | ジョブコンテナ内でコードを実行 | 他のシステムへの横展開、データの注入 |
| 外部の攻撃者 | ネットワーク経由で GitLab API にアクセス | サービス拒否、データの改ざん |

### 脅威と緩和策 {#threats-and-mitigations}

#### T1：無許可のテレメトリー送信 {#t1-unauthorized-telemetry-submission}

**脅威**：攻撃者が、管理権限を持たないジョブについて偽のテレメトリーデータを送信します。

**緩和策**：

- **GitLab.com**：OTel Collector 組み込みの
  [認証拡張](https://opentelemetry.io/docs/collector/configuration/#authentication)を使った OIDC またはワークロード ID による認証で、信頼できる Runner のみにトレースの送信を許可します。IAP を使うと、ネットワークレベルのアクセス制御も追加できます。
- **Self-Managed（フェーズ 2、GitLab.com 以外への展開を扱う作業）**：ジョブトークンと Runner トークンの両方を使う二重認証を必須とします。
  ジョブトークンは当該ジョブの ID と照合し、Runner トークンはそのジョブに割り当てられた Runner（`Ci::Build#runner_id`）と照合します。

#### T2：テレメトリーデータの注入 {#t2-telemetry-data-injection}

**脅威**：悪意のあるメタデータ値が、下流システム（ClickHouse、Grafana）への攻撃に使われます。

**緩和策**：

- すべての入力フィールドに厳密なスキーマ検証を適用します。
- スパン名を既知の関数の種類（Runner 組み込みの関数と登録済みの CI Functions）と照合します。
- メタデータのフィールドを検証します（型のチェック、長さの制限）。
- バッチ挿入時の型変換とエスケープを ClickHouse エクスポーターが処理します。

#### T2b：信頼できないセルフホスト型 Runner のデータ {#t2b-untrusted-self-hosted-runner-data}

**脅威**：セルフホスト型 Runner は信頼できないデータソースです。運用者がスパンを捏造したり破損させたりすると、他のパイプラインやテナントのテレメトリーデータまで汚染される可能性があります。

**設計要件**：認証ゲートウェイはトレースコンテキストと CI の識別情報の両方を検証します。認証済みのジョブについて、Rails が想定するトレース、ジョブ、プロジェクト、パイプライン、Runner の識別情報を返します。ゲートウェイはリソース属性とスパン属性のそれぞれで、識別キーの重複や識別情報の値の矛盾を検出した場合に拒否します。実際に使うジョブ ID とプロジェクト ID は認証済みジョブと一致する必要があり、SQL でマップをマージする際にスパン属性の上書きでこのチェックを回避できてはいけません。トレース ID の検証だけでは、プロジェクト別のクエリを保護できません。

Runner の認証情報を使う経路では、送信元の識別情報も認証に結び付けます。すべてのリソースには、値が `gitlab-ci-runner` の文字列 `service.name` がちょうど一つ必要です。ゲートウェイは、リソース側で値が欠落、重複、文字列以外、または想定値と異なる場合と、スパン側の `service.name` の値が重複または矛盾している場合に拒否します。Runner の認証情報は `gitlab-ci-rails` や `gitlab-environment-service` の送信を認可できません。これらの送信元には別途認可されたサービス認証情報が必要です。

ゲートウェイは `span_parent_id` の関係を**検証しません**。スパンはほぼリアルタイムで順次到着するため、子スパンが親スパンより先に届くことがあり、ゲートウェイからスパンツリー全体は見えないためです。`span_parent_id` の正しさは Runner 運用者の責任であり、影響するのはその運用者自身のデータ品質だけです。

**緩和策**：

- ゲートウェイは転送前に、各スパンのトレース ID と CI の識別属性を Rails の認証済みコンテキストと照合します。
- ゲートウェイは認証した送信元と `service.name` を結び付け、Runner の認証情報では `gitlab-ci-runner` だけを許可します。
- テナント分離には、両方の属性マップで検証済みのジョブとプロジェクトの識別情報、およびプロジェクトを範囲とするクエリ認可を使います。トレース ID による範囲指定には依存しません。
- 信頼の水準にかかわらず、厳密なスキーマ検証とスパンのサイズ・件数制限（T2、T3 を参照）を適用します。

**検討のうえ採用しなかった代替案**（Rails を介したスパン生成）：Runner が生の JSON を Rails に送信し、Rails が検証して OTLP スパンを生成します。不採用の理由は、（a）規模が拡大したとき Rails の負荷が許容できないこと、（b）Rails が単一障害点となり、停止すればスパンが失われ、ほぼリアルタイムで取り込むという目標を達成できなくなることです。

#### T3：過剰なストリーミングによるサービス拒否 {#t3-denial-of-service-through-excessive-streaming}

**脅威**：攻撃者が過剰なスパンをストリーミングし、リソースを枯渇させます。

**緩和策**：

- 個々のスパンのサイズ上限を 4 KB にします。
- ジョブあたりのスパン数を最大 1000 個にします。
- レート制限として、ストリームあたり毎秒のスパン数に上限を設けます。
- 認証ゲートウェイが転送前にレート制限を適用します。
- ジョブを完了またはキャンセルした場合は、猶予期間の経過後にテレメトリーを拒否します。

#### T4：メタデータを通じた情報開示 {#t4-information-disclosure-through-metadata}

**脅威**：メタデータフィールドを通じて機密情報が漏えいします（例：トークンを含むイメージ名）。

**緩和策**：

- メタデータフィールドはあらかじめ定義し、それぞれの意味を明確にします（例：許可するテキストフィールドは `resource_key` のみ）。
- CI Function ごとに保存できるメタデータフィールドは最大 10 個です。
- CI/CD Function のメタデータにシークレットを埋め込まないようドキュメントで注意を促します。
- 将来：管理者が生成済みのテレメトリーメタデータを確認できるように、
  CI Functions の内部情報を調べる仕組みを検討します。
- 将来：トークンや認証情報に似たパターンの除去を検討します。

#### T5：処理時間に基づく情報開示 {#t5-timing-based-information-disclosure}

**脅威**：テレメトリーの処理時間データから、権限のないユーザーにジョブの内部情報が明らかになります。

**緩和策**：

- テレメトリーデータはプロジェクトの可視性に関する権限を継承します。
- ClickHouse のクエリは、プロジェクトへのアクセス権に基づいて結果を絞り込みます。
- 明示的な許可がない場合は、プロジェクトをまたいだ集計を行いません。

### セキュリティ対策のまとめ {#security-controls-summary}

| 対策 | 実装 |
| ---------------- | ---------------------------------------- |
| 認証 | OIDC またはワークロード ID（MVC）。認証ゲートウェイ経由の CI ジョブトークンと Runner トークン（MVC 以降） |
| 認可 | Runner とジョブの割り当てを検証 |
| 入力検証 | スキーマ検証、許可リスト |
| レート制限 | ストリームあたりのレート制限、ジョブあたりの最大スパン数 |
| サイズ制限 | スパンあたり 4 KB、ジョブあたり最大 1000 個のスパン |
| データ分離 | ClickHouse でプロジェクトごとに範囲を限定したクエリを使用 |

## GitLab Observability との関係 {#relationship-to-gitlab-observability}

[GitLab Observability](https://docs.gitlab.com/operations/observability/) は、アプリケーションとインフラストラクチャを監視する包括的なオブザーバビリティプラットフォームを構築しています。CI ジョブテレメトリーの取り組みは、これと競合するのではなく**補完する関係**にあります。

### 両者の関係 {#how-they-relate}

| 観点 | GitLab Observability | CI ジョブテレメトリー |
| ------------------- | --------------------------------------------- | -------------------------------------------------- |
| **対象** | パイプラインとジョブのトレース・メトリクス | ジョブのライフサイクル全体のテレメトリー |
| **データソース** | Rails（完了後にエクスポート） | 複数の送信元：Runner、Environment Service、Rails |
| **計装** | 変数 `GITLAB_OBSERVABILITY_EXPORT` を使ってオプトイン | 自動（GitLab コンポーネントに組み込み） |
| **粒度** | Rails から見たジョブ単位の処理時間 | ジョブ内のスパン（キャッシュ、アーティファクト、Git、スクリプト） |
| **データへのアクセス** | SigNoz UI（埋め込み iframe） | ClickHouse への直接クエリ、GitLab API |

### それぞれが補い合う点 {#complementary-value}

GitLab Observability はパイプラインの完了時に、Rails からパイプラインとジョブのスパン（ジョブ名、所要時間、ステータス、Runner 情報）をエクスポートします。CI ジョブテレメトリーは次の点を補完します。

1. **ジョブ内の粒度**：イメージのプル、キャッシュ操作、Git フェッチなど、Rails からは観測できない Runner 内部のテレメトリーを提供します。
2. **ほぼリアルタイムのテレメトリー**：完了時だけでなくジョブ実行中にもデータが流れます。
3. **複数の送信元からのスパン**：Runner、Environment Service、Rails のテレメトリーを組み合わせ、処理全体を可視化します。
4. **関連付けの可能性**：どちらも OTLP 形式を使うため、将来的にシステム間でトレースを関連付けられます。

### アーキテクチャの違い {#architecture-differences}

GitLab Observability は [SigNoz](https://signoz.io/) を iframe に埋め込み、SigNoz が独自の ClickHouse インスタンスを管理してトレースとメトリクスを保存します。この提案では、標準 OTEL Collector が共有の ClickHouse テーブル `otel_traces` に書き込み、CI 固有のデータはマテリアライズドビューを通じて抽出します。Observability チームは GitLab の全サービスを対象とする[分散トレーシングソリューション](https://gitlab.com/groups/gitlab-org/-/epics/1517)を開発しており、トレースのデータストアとして ClickHouse を検討しています。長期的には、Observability チームが `tenant-observability-stack` の一部として OTEL Collector インフラを管理し、各ドメインのチームが自身のマテリアライズドビューに責任を持つことを目指しています。

### Observability チームとの協働 {#collaboration-with-observability-team}

Observability チームは、GitLab の共有トレーシングインフラの長期的なオーナーに適しています。同チームの[分散トレーシングの取り組み](https://gitlab.com/groups/gitlab-org/-/epics/1517)は、GitLab のすべてのサービスに全社共通の OTEL プラットフォームを提供することを目指しています。この提案は、競合を避け、将来その取り組みに合流できる設計です。

1. **標準 OTEL スタック**：標準 OTEL Collector から ClickStack の `otel_traces` スキーマに書き込むことで、
   独自実装を避けます。Observability チームの `tenant-observability-stack` が整えば、ClickHouse のスキーマとマテリアライズドビューはそのままに、最小限の変更で CI テレメトリーパイプラインを同チームの管理する Collector に移せます。
2. **共有スキーマ**：サービスに依存しない `otel_traces` テーブルは、複数のサービスが利用できる設計です。他のチームも
   同じテーブルにトレースを送信し、ドメイン固有のクエリには自身のマテリアライズドビューを使えます。
3. **Rails のトレーシング**：CI の[ポーリングトレーサー](https://gitlab.com/gitlab-org/gitlab/-/blob/60d63b281b641ebcf59bc7ac7fed55f7fac88351/ee/lib/gitlab/ci/job_telemetry/tracer.rb#L54-64)は、`service.name = gitlab-ci-rails` を設定した独立の Ruby OTEL プロバイダーをすでに使っています。Observability チームの [LabKit と OTEL の統合](https://gitlab.com/gitlab-org/ruby/gems/labkit-ruby/-/merge_requests/228)と連携し、インフラを再利用して計装の重複を避けます。
   これまでの Rails トレーシングの試みは、データ量と計装のオーバーヘッドが障害になっており、慎重にサンプリングを設定することが不可欠です。
4. **可視化を重複させない**：MVC では、Grafana ダッシュボードから
   ClickHouse に直接クエリを実行して CI テレメトリーを利用します。トレースを探索する専用 UI の構築は Observability チームの担当領域なので、私たちが別途用意することはありません。
5. **定期的な情報共有**：二つの取り組みが進展しても方針が揃うように、
   Verify チームと Observability チームの間で連絡を取り続けます。

CI ジョブテレメトリーは、ジョブ内部のパフォーマンスデータを必要とする当面の課題に対応します。Observability チームのインフラが本番運用に対応した段階で管理を移せるよう、アーキテクチャは意図的に標準の OTEL スタックに近く保っています（[ファンアウトに関する設計判断](#design-decisions)を参照）。

## 代替ソリューション {#alternative-solutions}

### 代替案 1：トレースログからテレメトリーを解析する {#alternative-1-parse-telemetry-from-trace-logs}

**方式**：ジョブのトレースログに埋め込んだ構造化テレメトリーデータを解析します。

**利点**：

- 新しいエンドポイントが不要です。
- Runner の変更は最小限で済みます（主にログの書式）。

**欠点**：

- 巨大になる可能性のあるログファイルを解析する必要があります。
- GitLab 側の計算コストが高くなります。
- ログの書式変更で解析できなくなるなど、変更に弱くなります。
- トレースを閉じた後に実行した操作のデータは取得できません。

**決定**：シンプルさと信頼性を重視して専用エンドポイントを選び、この案は採用しませんでした。

### 代替案 2：カスタム JSON 形式 {#alternative-2-custom-json-format}

**方式**：テレメトリーデータに OTLP の代わりにカスタム JSON スキーマを使います。

**利点**：

- 初期実装が簡単です。
- プレーンな JSON のためデバッグしやすくなります。
- OpenTelemetry ライブラリに依存しません。

**欠点**：

- カスタムスキーマのバージョン管理と拡張を手動で行う必要があります。
- 関数のフラットなリストになり、スパンの階層がありません。
- 後からオブザーバビリティプラットフォームと連携するには変換層が必要です。
- 業界標準に合わせる機会を逃します。

**決定**：不採用としました。初期実装は簡単ですが、スパン階層を持たず将来の連携にも制約があるため、OTLP より魅力が劣ります。特に、Rails と Go の両方ですでに OpenTelemetry ライブラリを利用できます。

<details>
<summary>カスタム JSON ペイロードの例（参考）</summary>

```json
{
  "schema_version": "1.0",
  "reported_at": "2025-01-12T14:32:45.123Z",
  "functions": [
    {
      "name": "pull_image",
      "start_time": "2025-01-12T14:29:58.150Z",
      "duration_ms": 1850,
      "metadata": {
        "resource_type": "image",
        "resource_key": "registry.gitlab.com/mygroup/myproject/ci-image:v2.3.1",
        "resource_operation": "pull",
        "resource_hit": false
      }
    },
    {
      "name": "get_sources",
      "start_time": "2025-01-12T14:30:02.400Z",
      "duration_ms": 6500,
      "metadata": {
        "resource_type": "repository",
        "resource_key": "https://gitlab.com/mygroup/myproject.git",
        "resource_operation": "fetch",
        "git_depth": 50,
        "git_filter": "blob:none"
      }
    },
    {
      "name": "restore_cache",
      "start_time": "2025-01-12T14:30:08.900Z",
      "duration_ms": 3200,
      "metadata": {
        "resource_type": "cache",
        "resource_key": "ruby-gems-a1b2c3d4e5f6",
        "resource_operation": "restore",
        "resource_hit": true
      }
    },
    {
      "name": "step_script",
      "start_time": "2025-01-12T14:30:14.600Z",
      "duration_ms": 135400
    },
    {
      "name": "upload_artifacts",
      "start_time": "2025-01-12T14:32:35.500Z",
      "duration_ms": 9500,
      "metadata": {
        "resource_type": "artifact",
        "resource_key": "rspec-junit-report",
        "resource_operation": "upload",
        "artifact_type": "junit"
      }
    }
  ]
}
```

</details>

### 代替案 3：HTTP バッチエンドポイント {#alternative-3-http-batch-endpoint}

**方式**：完了したスパンを定期的なバッチでエクスポートする代わりに、ジョブ完了時に全スパンを一つのリクエストで送信します。

**利点**：

- 初期実装が簡単です。
- ペイロードが JSON のためデバッグしやすくなります。
- Runner から GitLab への既存の HTTP 通信方式と整合します。

**欠点**：

- 実行中のジョブをほぼリアルタイムで観測できません。
- 長時間のジョブではメモリにデータが蓄積します。
- ジョブ完了時の報告になるため、Environment Service の動作との関連付けが遅れます。
- 一括送信なので、ジョブをキャンセルするとテレメトリー全体が失われます。

**決定**：MVC では不採用としました。ほぼリアルタイムでエクスポートすれば実行中のテレメトリーを利用でき、Environment Service の動作と関連付けられます。ただし OTLP/HTTP の検討については、以下の代替案 4 を参照してください。

### 代替案 4：gRPC の代わりに OTLP/HTTP を使う {#alternative-4-otlphttp-instead-of-grpc}

**方式**：OTLP/gRPC のエクスポートリクエストに代えて、OTLP/HTTP（本文に protobuf を含む POST）を使用します。

**利点**：

- HTTP/1.1 で利用でき、企業のプロキシや Cloudflare を経由できます。
- サブパスへのインストールでも、WebSocket によるカプセル化なしで動作します。
- HTTP/2 に依存しません。
- トランスポート層をシンプルにできます。
- gRPC との互換性確保のために WebSocket サポートの追加が必要になった [Duo Workflow にも同じ教訓があります](/handbook/engineering/architecture/design-documents/duo_workflow/decisions/002_add_websocket_support/)。

**欠点**：

- プロキシのリクエストサイズとタイムアウトの制限は引き続き適用されます。
- HTTP でも gRPC でも、エクスポートの遅延とバッファリングは SDK のバッチプロセッサーに依存します。どちらのトランスポートも、完了前のスパンは送信しません。

**決定**：現行の設計では、gRPC と HTTP の両方に対応する標準 OTEL エクスポーターを使います。Environment Service の API のトランスポートがテレメトリーのトランスポートを決めるわけではありません。OTLP/HTTP は WebSocket によるカプセル化をせずにプロキシや Cloudflare を経由できます。gRPC と HTTP のどちらにするかは、OTEL エクスポーター設定の実装上の詳細です。

### 代替案 5：既製の OTEL バックエンド（OTEL Collector、Jaeger、Tempo）— **採用** {#alternative-5-off-the-shelf-otel-backends-otel-collector-jaeger-tempo}

**方式**：カスタムコンポーネントの代わりに、標準の [OTEL Collector](https://opentelemetry.io/docs/collector/) とその [ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter)を使います。

**利点**：

- 本番運用に耐えうる実績のあるインフラです。
- 独自に構築するインフラが最小限で済みます。
- コミュニティとエコシステムが活発です。
- GitLab 自身が進めていたオブザーバビリティのトレーシングの取り組み（現在は事業譲渡済み）でも、このパターンを検証しました。

**欠点**：

- **スキーマの制御**：OTEL Collector の ClickHouse エクスポーターは汎用スキーマを使います。CI 固有のクエリを高速化するには、
  非正規化した列（`job_id`、`project_id`、`cache_key` など）が必要です。そのためには、以下のいずれかが必要になります。
  - Collector パイプラインにカスタムプロセッサーを用意する。
  - ClickHouse 内に CI 属性を抽出するマテリアライズドビューを用意する。
- **運用責任**：本番で誰が OTEL Collector を運用するかという課題があり、Infrastructure チームの人員を確保する必要があります。
- **Self-Managed との互換性**：さまざまな顧客環境で Collector のバージョンが動作することを確認する必要があります。
- **認証統合**：Collector は GitLab のジョブトークン認証と標準では統合されません。

**決定**：**この方式を採用します。** 現行の設計では、標準 OTEL Collector と [ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter)を使い、サービスに依存しない `otel_traces` テーブルに書き込みます。CI 固有の非正規化は ClickHouse のマテリアライズドビューがすべて担当するため、Collector のカスタムプロセッサーは不要です。欠点には次のように対応します。

- **スキーマの制御**：マテリアライズドビューで CI 固有の非正規化を行い、Collector のカスタムプロセッサーを不要にします。
- **運用責任**：Observability チームは、`tenant-observability-stack` の一部として
  マネージド OTEL Collector インフラの提供を目指しています。
- **認証統合**：GitLab.com では [OIDC またはワークロード ID](#telemetry-ingestion-endpoint)（MVC）を使用し、
  Self-Managed では[トークンベースの認証ゲートウェイ](#token-based-authentication-gateway)（MVC 以降）を使用します。

[ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter)は、主要な列が [ClickStack のスキーマ](https://clickhouse.com/docs/use-cases/observability/clickstack/ingesting-data/schemas#traces)とほぼ一致する `otel_traces` テーブルを自動作成します（`Nested` と `Array` の構文、コーデックのパラメーター、ClickStack 固有のインデックスに小さな違いがあります）。移行経路は[代替案 6](#alternative-6-clickstack)を参照してください。

### 代替案 6：ClickStack {#alternative-6-clickstack}

**方式**：ClickHouse の OpenTelemetry ネイティブなオブザーバビリティスタックである [ClickStack](https://clickhouse.com/docs/use-cases/observability/clickstack/overview) を使います。

**利点**：

- 特別な設定をせずに OTLP を直接取り込めます。
- マネージド（ClickHouse Cloud）とオープンソースのどちらも利用できます。

**スキーマの比較**：エクスポーターと ClickStack のスキーマは機能上互換です（`Nested` と `Array` の構文、コーデックのパラメーター、ClickStack 固有のインデックスに小さな違いがあります）。詳細は [ClickHouse スキーマに関する注記](#otel_traces--service-agnostic-ingestion-table)を参照してください。

将来の選択肢として **ClickHouse の JSON 型**（v25.3 以降）があります。[JSON 型](https://clickhouse.com/docs/sql-reference/data-types/newjson)は、[よく使うパスをネイティブのサブカラムとして保存します](https://clickhouse.com/docs/sql-reference/data-types/newjson#handling-paths-with-shared-data-structure)（上限は `max_dynamic_paths`、デフォルトは 1024）。[型ヒント](https://clickhouse.com/docs/sql-reference/data-types/newjson#type-hints)を使うと、指定したパスが必ずサブカラムになります。これによって MV 方式の必要性が**低下する**可能性はありますが、型ヒントは実質的にはスキーマの事前宣言（非正規化の一種）です。期待するクエリパターンで評価し、MV 方式に比べて実質的な利点があるかを確かめる必要があります。[本番環境に対応するのは **ClickHouse v25.3** 以降です](https://clickhouse.com/docs/sql-reference/data-types/newjson)。

**欠点**：

- **認証機能の不足**：OTEL Collector に GitLab のジョブトークンを検証する標準機能はありません。
  テレメトリー認証ゲートウェイがこれに対応しますが、設計と管理責任を確定する必要があります。
- **運用責任**：本番で誰が ClickStack インスタンスの運用と保守を担うかという課題があります。
- **ClickStack スキーマの安定性**：`ci_job_telemetry_traces` MV は、アップグレード後も ClickStack の
  [`otel_traces` スキーマ](https://clickhouse.com/docs/use-cases/observability/clickstack/ingesting-data/schemas#traces)が安定していることに依存します。
- **JSON 型の利用可能性**：JSON による最適化には CH 25.3 以降が必要です。MV の例では JSON 型を使いませんが、サポート対象の ClickHouse 各バージョンでの検証は必要です。

**決定**：最初の方式としては不採用ですが、将来の有力な発展先です。現時点では[代替案 5](#alternative-5-off-the-shelf-otel-backends-otel-collector-jaeger-tempo)を採用しました。[OTEL Collector エクスポーターの `otel_traces` スキーマ](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/exporter/clickhouseexporter/internal/sqltemplates/traces_table.sql)は [ClickStack のスキーマ](https://clickhouse.com/docs/use-cases/observability/clickstack/ingesting-data/schemas#traces)とよく整合しています（主要な列、その型と順序は同じで、コーデックのパラメーターや ClickStack 固有のインデックスにわずかな違いがあります）。そのため、後で ClickStack プラットフォーム全体に移行するかは、アーキテクチャよりも運用上の判断（マネージド ClickStack かスタンドアロン OTEL Collector か）になります。今後の移行を左右する主な要素は、運用の成熟度、スキーマの安定性の保証、そして ClickHouse Cloud のマネージド ClickStack が自社運用の OTEL Collector に比べて十分な価値をもたらすかどうかです。時期の詳細は [ClickHouse の JSON カラムに関する未解決の質問](#open-questions)を参照してください。

## 今後の検討事項 {#future-considerations}

このセクションでは、MVC での Rails 統合と、その後のフェーズ 2・3 の作業を含め、[対象範囲とフェーズ](#scope-and-phases)に示した各作業を詳しく説明します。顧客が設定する OTLP の送信先については、[今後の作業：独自の OTLP エンドポイント](#future-work-byo-otlp-endpoints)を参照してください。

### 作業項目：Rails 統合 {#workstream-rails-integration}

Rails は、サンプリングと設定済みエンドポイントを使い、`ci_job_telemetry` の下で[ポーリングのトレースコンテキストとライフサイクルの出力を実装しています](https://gitlab.com/gitlab-org/gitlab/-/blob/60d63b281b641ebcf59bc7ac7fed55f7fac88351/ee/app/models/ee/ci/build.rb#L194-216)。`job_lifecycle` スパンが[ジョブスパン](#key-definitions)で、Runner のスパンはその子孫です。これはコード上で利用できるという意味で、本番へのロールアウトを確認したものではありません。フェーズ 2 では引き続き、環境の作成前にコンテキストを渡すことと、Environment Service の操作と CI の関連付けが必要です。

[現在のコールバック](https://gitlab.com/gitlab-org/gitlab/-/blob/60d63b281b641ebcf59bc7ac7fed55f7fac88351/ee/app/models/ee/ci/build.rb#L66-88)では、`pending` から `running` への遷移時に待機スパンを出力し、成功、失敗、キャンセル時に実行スパンとライフサイクルスパンを出力します。開始されなかったジョブの待機スパンと、スキップされたジョブのライフサイクルをどこまで記録できるかは確認が必要です。[ブリッジジョブはまだ独自のスパンを出力しません](https://gitlab.com/gitlab-org/gitlab/-/blob/60d63b281b641ebcf59bc7ac7fed55f7fac88351/ee/lib/gitlab/ci/job_telemetry/span_emitter.rb#L140-145)。以下の定義は目標とする記録範囲であり、すべてのジョブの種類への対応が完了したわけではありません。

**Rails のスパン**：

- `job_lifecycle`：`created` から終端状態（`success`、`failed`、`canceled`、`skipped` のいずれか）までのジョブ全体の所要時間です。これが[ジョブスパン](#key-definitions)で、`job_pending` と `job_running` はその直接の子になります。一度も実行されなかったジョブに `job_running` や Runner の実行スパンはありません。
- `job_pending`：承認されて開始するか、実行されずに待機を終了するまで `pending` で過ごした時間です。[CI の移行案（!21917）](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/21917)では、ジョブ開始までのワークフローのディスパッチ、環境の配置と作成、Run の配信も含みます。
- `job_running`：Rails がジョブの開始を記録してから終端状態を記録するまでの時間です。ポーリングでは環境の準備時間を含みますが、!21917 では含みません。どちらも Runner での実行終了後に結果を報告するまでの遅延を含みます。

ディスパッチ経路が決まった時点で、Rails のジョブスパンには、その試行で記録した経路も含める予定です。提案している属性名は `ci.job.dispatch_path` で、値は `polling` または `environment_service` です。ディスパッチされなかったジョブには値がない場合があります。ポーリングでは環境の作成時間が実行時間に含まれ、!21917 では待機時間に移るため、ダッシュボードで待機時間や実行時間を比較するときは経路を分ける必要があります。値がなければ不明として扱い、ポーリングとみなしません。

注：パイプラインレベルのルートスパンはありません。すべてのジョブスパンがルートの `pipeline_id` から導出した同一のトレース ID を共有するため、トレース UI では単一のパイプラインビューにまとめられます。子パイプラインのジョブは、そのトリガージョブのスパンの下にネストします。明示的な親子階層が必要になれば、将来パイプラインのルートスパンを追加できます。

**実装方法**：

現在の [Rails の出力処理](https://gitlab.com/gitlab-org/gitlab/-/blob/60d63b281b641ebcf59bc7ac7fed55f7fac88351/ee/lib/gitlab/ci/job_telemetry/span_emitter.rb#L86-96)は、ジョブの実行中ずっとスパンを保持するのではなく、保存済みのジョブのタイムスタンプから完了したスパンを再構成します。`job_lifecycle` は作成から完了までです。`job_pending` はポーリングする Runner を待つ時間、または !21917 における、承認を受けてジョブが開始する前の環境の配置と作成の時間を記録します。キュー時間（created→pending）は専用のスパンを作らず、`job_lifecycle` の属性を使って ClickHouse のタイムスタンプから求めます。これにより、実行ボタンが押されなかった手動ジョブや条件を満たさなかった `when: on_failure` ジョブなど、有効化されなかったジョブのキュースパンを作らずに済みます。[`features.tracing`](#job-payload-changes) のコンテキストがジョブのペイロードで Runner に渡され、パイプラインの全スパンが同じ[トレース ID](#key-definitions) を共有します。

**親子関係**：Rails は `job_running` のスパン ID を `features.tracing.span_parent_id` で渡し、Runner の `job_execution` スパンがそれを使います。Environment Service との統合でも、配置、ライフサイクル、Run にトレースコンテキストを伝播する必要があります。[タイミング図](#span-hierarchy)では、Run の最終的な親スパンや伝播の取り決めまでは確定していません。

> **注**：過去に Rails にトレースを追加しようとした際は、データ量と計測のオーバーヘッドが問題になりました。
> [サンプリング](https://opentelemetry.io/docs/concepts/sampling/)は欠かせません。まず確率サンプリングの割合を低く設定し、
> 実測したオーバーヘッドとストレージコストに基づいて引き上げます。

<!-- Keep the legacy anchor for compatibility with existing links and bookmarks. -->

### 作業項目：Environment Service のテレメトリー {#workstream-job-router-telemetry}

[Environment Service](https://gitlab.com/gitlab-org/cluster-integration/gitlab-agent/-/blob/master/doc/specs/environment/README.md) は Relay をベースとした独立したデプロイとして稼働します。環境の配置とライフサイクル、永続化されるコマンド、Run、保存済みの実行結果を管理します。スケジューラーはサービス内部で配置を担うコンポーネントであり、独立したテレメトリーソースでも CI 実行の管理主体でもありません。

サービスは OTEL Collector へ直接スパンをエクスポートする予定です。記録対象として次を提案しています。

- 容量の空き待ち、Provider の照合、マネージャーの選択、割り当てを対象とし、待機理由のイベントを含む配置スパン。
- Admission Controller の個々のチェックに対する子スパン。再試行と判定を含みます。
- 環境の作成、停止・再開、終了、クリーンアップ。
- Run の配信、実行の追跡、キャンセル、結果の保存。

これらはサービスの操作であり、CI ジョブに状態を追加するものではありません。`environment_placement`、`admission_check`、`environment_creation`、`run_tracking` などの名称は例です。ライフサイクルとキャンセルのスパンについても、計測を実装する前に定義する必要があります。

[!21917 の CI 移行案](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/21917)では、配置と作成を Rails の `job_pending` に、承認済みの実行を `job_running` と Runner の `job_execution` に関連付けられます。環境 ID と Run ID、トレースコンテキストの伝播、最終的なスパンの親子関係については、まだ統合仕様が必要です。一つの環境が複数の CI ジョブに使われたり、ジョブより長く存続したりするため、環境のライフサイクル全体を無理に一つのジョブスパンの下に置いてはいけません。CI Function の詳細なスパンは引き続き Runner が出力します。

例では、OTEL サービス名として `gitlab-environment-service` を提案しています。サービスは共有の `TracerProvider` を使い、ジョブ固有のリソース属性を設けず、対象のスパンに環境 ID と Run ID を付けます。!21917 では Rails が CI の試行ごとに環境と Run の関連付けを記録します。CI との関連付けにこの情報を使うか、追加の不透明な属性を使うかは[未決定](#environment-service-integration)です。この提案は Environment API に CI 固有のフィールドを追加しません。SQL の例でも、取り決めが定まるまでサービスのスパンを `otel_traces` に残します。

タイミングの例は、試行が成功した場合を示しています。環境の作成に失敗した場合やジョブの開始を拒否された場合は、`job_running` スパンなしで待機が終了することがあります。クリーンアップは CI ジョブが終端状態になった後も続く場合があるため、別にトレースし、ジョブの実行時間には含めません。後続の Run はそれぞれの開始時のコンテキストを使います。環境の存続期間を通じて一つのジョブのコンテキストを継承することはありません。

計測は [Environment Service のライフサイクルと状態保持に関する取り決め](https://gitlab.com/gitlab-org/cluster-integration/gitlab-agent/-/blob/master/doc/specs/environment/ENV-S02-environments.md#stopping-resuming-and-terminating-an-environment)に従います。リクエストの受理とマネージャーによる完了確認、マネージャーへの到達可否と環境のフェーズ、失敗とクリーンアップの完了確認を区別する必要があります。停止要求の拒否は保存の失敗ではありません。有効期限が切れると終了待ちへの遷移を強制できますが、それは削除の証明にはなりません。

サンプリングを行い、ベストエフォートで収集するスパンは診断用です。ストレージ上限の適用や使用量の計測に使う記録は別にあります。Environment Service は切断中も含め、削除を確認するまで保存状態のストレージ使用量を追跡します。割り当て容量と保存バイト数は別々に測定し、不明な値をゼロとはみなしません。使用量の詳細な報告仕様は、このテレメトリーパイプラインとは別に [Environment Service](https://gitlab.com/gitlab-org/cluster-integration/gitlab-agent/-/blob/master/doc/specs/environment/README.md) が所管します。

GitLab 管理のインフラストラクチャでは、サービス単位のワークロード ID でテレメトリーのエクスポートを認証できます。他のインストール形態での認証と到達性の確保は、デプロイにあたって取り組む課題です。

### 作業項目：GitLab.com のホスト型 Runner 以外への展開 {#workstream-beyond-gitlabcom-hosted-runners}

MVC は、OTEL Collector と ClickHouse を一元運用する GitLab.com のホスト型 Runner が対象です。展開を三つの段階に分けています。

| 段階 | Runner | インフラストラクチャ | 認証 | フェーズ |
|------|---------|----------------|------|-------|
| **(a1) GitLab 社内 Runner** | GitLab が管理（`gitlab-org` プロジェクト） | 一元運用の Collector + CH | OIDC / ワークロード ID | [フェーズ 1](#phase-1-mvc-gitlabcom-hosted-runners)（MVC） |
| **(a2) GitLab.com のすべてのホスト型 Runner** | GitLab が管理（全顧客プロジェクト） | 一元運用の Collector + CH | OIDC / ワークロード ID | [フェーズ 1](#phase-1-mvc-gitlabcom-hosted-runners)（MVC の検証後） |
| **(b) GitLab.com に接続するセルフホスト型 Runner** | 顧客が管理 | 一元運用の Collector + CH | [トークンベースの認証ゲートウェイ](#token-based-authentication-gateway) | [フェーズ 2](#phase-2-complete-telemetry-pipeline) |
| **(c) Self-Managed / Dedicated** | 顧客が管理 | 顧客がデプロイする Collector + CH | トークンベースの認証ゲートウェイ | [フェーズ 2](#phase-2-complete-telemetry-pipeline) |

段階 (a1) と (a2) は顧客側のデプロイが不要で、違いは取り込み量だけです。(b) では Runner が GitLab 管理のインフラストラクチャ外にあるため、認証ゲートウェイが必要です。(c) では製品内の機能を提供するため、さらに OTEL Collector を GitLab と併せて配布する必要があります。

#### GitLab.com に報告する自己管理型 Runner {#self-managed-runners-reporting-to-gitlabcom}

この段階では顧客が自分の Runner を用意し、トレースは引き続き GitLab.com が一元運用するインフラストラクチャ（OTEL Collector、ClickHouse）に報告します。顧客が新たなコンポーネントをデプロイする必要はありません。

主な課題は**認証**です。これらの Runner は私たちが管理するインフラの外にあるため、私たちの ID 基盤に依存する OIDC / ワークロード ID を利用できるとは限りません。[トークンベースの認証ゲートウェイ](#token-based-authentication-gateway)はこうした Runner を認証でき、長期的にはすべての Runner の標準認証方式になります。

このほかにも、次の点を考慮する必要があります。

- **ネットワークの到達性**：GitLab.com の OTEL Collector エンドポイントに、
  顧客の Runner インフラストラクチャから到達できる必要があります。ファイアウォールやプロキシの設定が必要になる場合があります。
- **信頼境界**：Runner 環境について特定の構成や信頼性を前提にはできません。
  信頼できない送信元による不正利用を防ぐため、トレースデータを検証し、レート制限を適用する必要があります。
- **サンプリング**：自己管理型 Runner のデータ量が増えるにつれ、ストレージコストを制御するための[確率サンプリング](#sampling-strategy)が重要になります。

#### Self-Managed および Dedicated インスタンス {#self-managed-and-dedicated-instances}

Self-Managed と Dedicated の GitLab インスタンスに CI ジョブのテレメトリーを導入するには、顧客環境でテレメトリースタック（OTEL Collector と ClickHouse）を利用できる必要があります。

**製品内の機能（GraphQL、GLQL、Duo）には Collector が必要です**。Self-Managed インスタンスで CI テレメトリーを製品機能として提供するには、GitLab とともに OTEL Collector を配布する必要があります。なければ Runner から ClickHouse へテレメトリーデータが届かず、製品内クエリのデータソースが存在しません。

Observability チームの [Tenant Observability Stack](https://gitlab-com.gitlab.io/gl-infra/terraform-modules/observability/tenant-observability-stack/) は、これらのコンポーネントの将来的な配布手段です。特に `k8s-monitoring-stack` Helm チャートには OTEL Collector が含まれます。ただし、このスタックは**まだトレースの受信と保存を行う構成にはなっていません**。トレースの取り込みを有効にするには追加の設定作業が必要です（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3128537575)）。この方式では、オブザーバビリティ機能を GitLab 本体に同梱せず、**GitLab と併せて**個別にインストールできるコンポーネントとして配布するため、Grafana などのライセンスの問題を回避できます。

**データの配置**：各デプロイ形態は専用の分離された ClickHouse インスタンスを持ち、テレメトリーデータがデプロイの境界を越えることはありません。

| デプロイ形態 | OTEL Collector | ClickHouse | データの分離 |
|------------|----------------|------------|----------------|
| GitLab.com | 共有インスタンス | Observability CH（社内向け、MVC）、本番 CH（顧客向け、MVC 後） | `traversal_path` により組織ごとに分離 |
| Dedicated | テナント別インスタンス | テナント別 | テナントを完全に分離 |
| Self-Managed | 顧客がデプロイ | 顧客がデプロイ | インスタンスを完全に分離 |

**デプロイ方法**（計画段階で、このインフラストラクチャはいずれもまだ存在しません。[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3128539895)を参照）：

- **Dedicated**：各 Dedicated インスタンスについて、OTEL Collector と ClickHouse の設定を
  [GET](https://gitlab.com/gitlab-com/gl-infra/gitlab-environment-toolkit) / [Instrumentor](https://gitlab.com/gitlab-com/gl-infra/gitlab-dedicated/instrumentor) に追加する必要があります。
- **Self-Managed**：Tenant Observability Stack の
  `k8s-monitoring-stack` Helm チャートで OTEL Collector を提供する予定です。Omnibus のデプロイには、[OAK（Omnibus Alternative Kit）](/handbook/engineering/architecture/design-documents/selfmanaged_segmentation/) という別の配布手段があります。いずれの場合もコンポーネントは**デフォルトで無効**であり、設定で有効にします。

#### MVP 以降の課題 {#beyond-mvp-challenges}

Self-Managed と Dedicated のインスタンスへのテレメトリースタックの導入（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3079154001)）には、GitLab.com にはない課題が伴います。

- **新しいインフラストラクチャコンポーネント**：OTEL Collector は Observability チームの
  [Tenant Observability Stack](https://gitlab-com.gitlab.io/gl-infra/terraform-modules/observability/tenant-observability-stack/)（`k8s-monitoring-stack` Helm チャート）を通じて提供でき、Omnibus のデプロイでは [OAK](/handbook/engineering/architecture/design-documents/selfmanaged_segmentation/) も利用できます。これらの配布経路に CI テレメトリーの設定を組み込むと、管理者の運用は複雑になります。
- **ClickHouse への依存**：Self-Managed のテレメトリーには ClickHouse インスタンスが必要です。
  GitLab ではエラートラッキングや分析など他の機能でも ClickHouse を使っていますが、すべての Self-Managed 環境で有効とは限りません。ClickHouse が利用できないときは、テレメトリーが他の処理に影響を与えずに機能を縮退できる必要があります。
- **認証**：GitLab.com は OIDC / ワークロード ID を使用します。
  Self-Managed インスタンスには[トークンベースの認証ゲートウェイ](#token-based-authentication-gateway)が必要です。Self-Managed の認証方式が固まったら、OIDC を優先する標準として維持できるかどうかを再検討します。
- **ネットワーク構成**：Self-Managed インスタンスでは、Runner が
  GitLab インスタンスとは別のネットワークにある場合があります。Runner のインフラストラクチャから OTEL Collector エンドポイントに到達できなければならず、ファイアウォールやプロキシの設定が必要になることがあります。
- **リソースのオーバーヘッド**：管理者には、デプロイの規模に応じて OTEL Collector のリソースと
  ClickHouse ストレージの容量を見積もるための指針が必要です。デフォルト設定は控えめにし、拡張方法を文書化してください。
- **データレジデンシー**：Self-Managed と Dedicated の顧客には、
  トレースデータを保存・処理できる場所を制限するデータレジデンシー要件がある場合があります。

#### トークンベースの認証ゲートウェイ {#token-based-authentication-gateway}

GitLab.com に報告する自己管理型 Runner、および Self-Managed / Dedicated インスタンスでは、OTEL Collector の前段にトークンベースの認証ゲートウェイを置きます（フェーズ 2 の [GitLab.com 以外への展開](#workstream-beyond-gitlabcom-hosted-runners)）。大規模環境で実証できた段階で、MVC で暫定的に使う OIDC / ワークロード ID を置き換え、すべてのデプロイの長期的な標準認証方式とします。

ゲートウェイは**完全に透過的**である必要があります。OTLP リクエストを検証して転送しますが、データを**変換しません**。この設計により、[将来の独自 OTLP エンドポイント](#future-work-byo-otlp-endpoints)とも互換性を保てます。データの信頼モデルについては、[T2b：信頼できないセルフホスト型 Runner のデータ](#t2b-untrusted-self-hosted-runner-data)を参照してください。

**認証と検証の流れ（Self-Managed）**：

1. コンポーネントが Runner トークンとジョブトークンを OTLP リクエストヘッダーに付けます。
1. 認証ゲートウェイが Rails の内部エンドポイントでトークンを検証します。
1. Rails が、認証したジョブで想定するトレースと CI の識別情報を返します。
1. Runner の認証情報を使う経路では、ゲートウェイはリソースに文字列の `service.name = gitlab-ci-runner` がちょうど一つあることを求めます。リソース値が欠けている、重複している、文字列以外である、または異なる場合は拒否し、スパンレベルの値の重複や矛盾も拒否します。Rails と Environment Service は別途認可されたサービス認証情報を使います。
1. ゲートウェイは各スパンについて、トレース ID と両方のマップの識別属性をコンテキストに照らして検証します。マージ後の実効値も対象です（[T2b](#t2b-untrusted-self-hosted-runner-data) を参照）。
1. 成功した場合は、OTLP リクエストを変更せずにバックエンド（OTEL Collector または ClickStack）へ転送します。
1. 失敗した場合は、トークンが無効なら `401 Unauthorized`、トレース、CI の識別情報またはサービス名が一致しなければ `400 Bad Request` を返します。

**Rails 認証エンドポイントの仕様**（[議論](https://gitlab.com/gitlab-org/gitlab/-/issues/589219#note_3070330639)）：

- **ルート**：`POST /api/v4/internal/ci/telemetry/auth`
- **リクエストヘッダー**：
  - Runner トークンのヘッダー（Runner を識別）
  - ジョブトークンのヘッダー（JWT 形式。CI プラットフォームは
     `ci_builds.token_encrypted` から JWT に移行中）。ジョブ ID は JWT のペイロードから取り出します。
- **レスポンス**：
  - 成功時は `200 OK` に加え、想定するトレース ID、CI ジョブ、プロジェクト、パイプライン、Runner の識別情報と `Cache-Control: private, max-age=<seconds>` を返します。ゲートウェイはこのコンテキストを使ってリソース属性とスパン属性の両方を検証します。レスポンススキーマの詳細は未定ですが、トレース ID を返すだけでは足りません。
  - トークンが無効か、その Runner が実行したジョブでない場合は `401 Unauthorized`。
- **検証**：ジョブ JWT を検証し、ジョブを実行したのが、または現在実行しているのが、
  Runner トークンが示す Runner であることを確認します。
- **猶予期間**：終端状態のジョブについては、バッファーにあるスパンを送信できるよう、期限切れトークンに猶予期間を設けます。
  期限切れ JWT の猶予期間を指定するオプションのパラメーターを `Ci::JobAuthFinder` に渡す方法が考えられます（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3069246489)）。
- **レート制限**：Runner ごとの新しいレート制限キー `ci_telemetry_auth` を、
  [`Gitlab::ApplicationRateLimiter`](https://gitlab.com/gitlab-org/gitlab/-/blob/master/lib/gitlab/application_rate_limiter.rb) のパターンに従って追加します。

ゲートウェイは、`Cache-Control` ヘッダーの `max-age` ディレクティブに従って、成功した認証結果をトークンの組み合わせごとにキャッシュします。これにより、テレメトリーのセッション中に認証リクエストを繰り返さずに済みます。

**設計上の未解決事項**：

- **ゲートウェイの実装**：独立した軽量サービスにするか、OTEL Collector の
  拡張機能やプロセッサーにするか、既存のコンポーネントを利用するか。ゲートウェイは運用と保守が容易でなければなりません。
- **認証方式の統一**：トークンベースの認証ゲートウェイは、OIDC が
  [利用できない](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3079360806)自己管理型 Runner 向けに計画しています。自己管理型 Runner の認証方式が固まったら、OIDC をゲートウェイで置き換えるのではなく、優先する標準として維持できるかを改めて検討します（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3128555041)）。
- **担当チーム**：CI Platform チーム（Verify）が Rails の認証エンドポイントを開発します。ゲートウェイ本体の担当は未定で、候補には CI Platform、Observability、Distribution があります。

関連作業は [PREP の作業アイテム](https://gitlab.com/gitlab-org/architecture/readiness/-/work_items/13)で追跡しています。

### 作業項目：ユーザーが利用できるデータ {#workstream-data-consumable-by-users}

**目標**：CI テレメトリーのメトリクスを顧客に公開します。所要時間の p50/p95 やキャッシュヒット率などの集計値を GraphQL API で提供し、それを基盤に GLQL の統合と Duo AI/DAP を提供します。

**前提条件**：Observability CH インスタンスは社内専用で、エンドユーザーには公開しません。顧客向け機能には、OTEL Collector の本番 CH 向けエクスポーターパイプラインを有効にし、`ci_job_telemetry_traces` のうちフィルターとサンプリングを適用したデータを本番のメイン ClickHouse インスタンスに書き込む必要があります。Rails は `ClickHouse::Client` でこのインスタンスにクエリを実行します。この作業に着手する前に、顧客データの保存期間を別途検討する必要があります。MVC の Observability CH の保存期間は 3 日間です（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3128596516)）。

#### 集計済みメトリクス {#aggregated-metrics}

MVC では生のテレメトリー行を保存します。アドホックなクエリには使えますが、ダッシュボードには規模の面で適しません。ClickHouse 内で事前集計したデータが必要です。

1. **マテリアライズドビュー**：利用しやすい粒度でメトリクスを集計する ClickHouse のマテリアライズドビューを作成します。
   - プロジェクトごとの時間別・日別キャッシュヒット率
   - スパン名とプロジェクトごとのスパン所要時間の p50/p95

これらのクエリは `traversal_path` と `span_name` で集計するため、スパンのネストの深さには依存しません。スパン階層を含むトレース全体の再構成（`trace_id`、`span_id`、`parent_span_id` を使用）は、これとは別の、より複雑なユースケースです。必要になった場合は、[GitLab Observability Backend のトレースクエリ](https://gitlab.com/gitlab-org/opstrace/opstrace/-/blob/main/go/pkg/query-api/traces/traces.go)にあるパターンを参照してください。

#### ユーザー向けのクエリ層 {#user-facing-query-layer}

MVC は AI を活用した CI/CD 最適化のためのデータ基盤を整えます。長期的には三つの層での統合を想定しています。

1. **GraphQL API**：GraphQL クエリで集計済みのテレメトリーメトリクスを公開します（アーティファクト取得の平均所要時間、
   プロジェクト別のキャッシュヒット率、最も遅いビルドステージなど）。これにより、ClickHouse のテレメトリーデータにアクセスするための、権限を考慮した構造化インターフェースを提供します。

2. **GLQL 統合**：[GitLab Query Language（GLQL）](https://docs.gitlab.com/api/glql/)でテレメトリーメトリクスを照会できるようにします。
   [GLQL は GraphQL にコンパイルされる](/handbook/engineering/architecture/design-documents/glql/)ため、ユーザーも AI エージェントも SQL を直接書かずに CI テレメトリーを照会できます。現在の GLQL は作業アイテムが中心ですが、[拡張ロードマップ](/handbook/engineering/architecture/design-documents/glql/#key-extensibility-features)には「CI/CD パイプライン、デプロイ履歴、ユーザーアクティビティ」への展開が含まれ、CI テレメトリーもこの構想に適合します。

3. **Duo Agent Platform**：[`run_glql_query` ツール](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/blob/main/duo_workflow_service/tools/run_glql_query.py)から GLQL を利用し、
   AI による CI/CD の分析や改善提案を実現します。GLQL スキーマに CI テレメトリーを加えれば、[基盤エージェント](https://docs.gitlab.com/user/duo_agent_platform/agents/foundational_agents/)からも自動的に利用可能になります。

**ユースケースの例**：

- *「なぜパイプラインが遅いのですか？」* → Duo がテレメトリーを照会し、最も遅いステージを特定して最適化を提案します。
- *「どうすればキャッシュヒット率を改善できますか？」* → Duo がキャッシュのパターンを分析し、キーの調整を提案します。
- *「先週から何が変わりましたか？」* → Duo が異なる期間のテレメトリーを比較し、リグレッションを特定します。
- *「アーティファクトのアップロードに最も時間がかかるプロジェクトはどれですか？」* → Duo がプロジェクト横断で集計し、組織としての傾向を示します。
- *「どのチームが Runner リソースを過剰に確保していますか？」* → Duo がリソースの要求量と使用量を比較し、コストを最適化できる箇所を特定します。

**実装の手順**：

既存の DAP アーキテクチャに沿って統合します。`DAP → run_glql_query tool → GLQL API (POST /api/v4/glql) → GLQL compiler → GraphQL → GitLab data`

必要な手順：

1. ClickHouse を照会する CI テレメトリー用の型とリゾルバーを GraphQL スキーマに追加します。
2. テレメトリークエリを扱えるよう GLQL の構文を拡張します。
3. クエリパターンについて Analytics チームおよび AI チームと調整します。

GraphQL/GLQL で CI テレメトリーを公開すると、Duo エージェントは AI 固有の統合作業を追加しなくても、既存の `run_glql_query` ツールで利用できます。

### 作業項目：アラート {#workstream-alerting}

[ユーザーが利用できるデータ](#workstream-data-consumable-by-users)の作業項目で用意する集計済みメトリクスを使い、メトリクスが基準から外れたときのアラートを自動化します。

1. **ベースラインテーブル**：アラートの比較対象になるベースライン（例：7 日間の移動平均）を算出して保存します。

1. **アラートの統合**：GitLab の既存のアラート基盤や外部システム（Prometheus Alertmanager、PagerDuty）と連携し、次の場合に通知します。
   - キャッシュヒット率がしきい値を下回った
   - アーティファクトのアップロード時間が基準値を X% 上回った
   - 新しいスパンの種類が現れた（設定ミスの可能性）

### 作業項目：CI Functions の DAG {#workstream-ci-functions-dag}

他の関数を呼び出す CI Functions のネストしたスパンをサポートします。宣言的な[ステップ](https://docs.gitlab.com/ci/steps/)の導入により CI Functions が成熟すると、`step_run` 関数が `step_action` などの子関数を呼び出すようになり、トレース階層が深くなる可能性があります。スパン階層はすでに拡張可能です。この作業でネストの仕様を正式に定め、トレースビューアーや深さを考慮した集計クエリなどのツール対応を加えます。

### 作業項目：製品内の可視化 {#workstream-in-product-visualization}

MVC の Grafana のみによる方式を置き換え、パイプラインのパフォーマンスを把握する GitLab UI ダッシュボードを構築します。[ユーザーが利用できるデータ](#workstream-data-consumable-by-users)の作業項目で提供する GraphQL API に依存します。

### その他の今後の拡張 {#other-future-enhancements}

#### CI ジョブログとの関連付け {#ci-job-log-correlation}

テレメトリースパンに含まれるトレースコンテキスト（`trace_id`、`span_id`）を使えば、将来 CI ジョブログとの関連付けが可能になります。OTLP は、私たちが構築している**トレース**、**ログ**、**メトリクス**の三つのオブザーバビリティシグナルを定義しており、これらを共有のトレースコンテキストで関連付けられます。

**将来想定されるシナリオ**：収集時に CI ジョブログの各行へトレースコンテキストを追加できます。

```json
{
  "timestamp": "2025-01-12T14:30:10.123Z",
  "severity": "INFO",
  "body": "Restoring cache from ruby-gems-a1b2c3d4...",
  "trace_id": "00000000000000000000000000003039",
  "span_id": "EEE19B7EC3C1B174"
}
```

これにより、次のことが可能になります。

- **ログからトレースへの移動**：ログ行をクリックして、その行が属するスパンを表示します。
- **トレースからログの詳細を確認**：時間のかかった `restore_cache` スパンから、そのログ出力に移動します。
- **シグナルをまたぐクエリ**：「このプロジェクトで失敗したすべての `upload_artifacts` スパンのログを表示してください」

CI ジョブログを OTLP 互換のシステムに取り込めるようになれば、この関連付けは自然な拡張です。

## リスク {#risks}

### データ取り込み量 {#data-ingestion-volume}

このシステムの最大のリスクは規模です。GitLab で過去に同程度の規模のテレメトリーを試した際も、取り込むデータ量の多さが失敗の原因でした。1 日 720 万ジョブ、各ジョブ約 8 スパンとすると、1 日約 5,760 万件のスパンの挿入（継続的に毎秒約 670 件、ピーク時は大幅に増加）を処理する必要があります。

**設計に組み込んでいる緩和策**：

- **控えめなサンプリング**：MVC では約 10% から始め、パイプラインが負荷を処理できると確認してから割合を上げます。
- **段階的なロールアウト**：社内 Runner、すべてのホスト型 Runner、自己管理型 Runner の順に展開し、各段階で規模への対応を検証してから対象を広げます。
- **短い保存期間**：TTL を 3 日に設定し、ストレージに蓄積するデータ量を抑えます。
- **OTEL Collector によるバッチ処理**：Collector が ClickHouse への挿入をまとめ、トラフィックの急増を平準化します。
- **ClickHouse の圧縮**：約 3 倍の圧縮率によってストレージコストを抑えます。
- **ヘッドサンプリング（MVC）**：ディスパッチ前に Rails がサンプリングするパイプラインを決め、Runner がその判断に従うため、Collector の過負荷を防げます。

**ロールアウト中に監視する項目**：

- 取り込みレートと Collector の処理能力
- ClickHouse への挿入レイテンシとマージキューの深さ
- ストレージ使用量の増加率と予測値
- Collector のメモリ使用量（特にテールサンプリングを導入する場合）

## 設計上の決定 {#design-decisions}

次の事項は設計レビューで決定しました。

| 決定事項 | 結論 | 根拠 |
|----------|------------|-----------|
| **ジョブごとの CI Function 数の上限** | MVC では制限なし | CI Functions が対応する既存のビルドステージには、すでに上限がありません。本番で監視し、必要な場合のみ制限を設けます。 |
| **認証方式** | MVC は OIDC / ワークロード ID、Self-Managed / Dedicated はトークンベースの認証ゲートウェイ | MVC は GitLab.com のホスト型 Runner に OIDC / ワークロード ID を使用します。OIDC を利用できない自己管理型 Runner には、トークンベースの認証ゲートウェイを計画しています。Self-Managed の認証方式が固まったら、OIDC を優先する標準として維持できるかどうかを再検討します。（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3078583475)、[フォローアップ](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3079360806)、[OIDC を優先する案](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3128555041)） |
| **Self-Managed 向けの認証ゲートウェイ** | 認証ゲートウェイをデプロイしなければテレメトリーは利用不可 | フェーズ 2（GitLab.com 以外への展開）の対象です。Self-Managed / Dedicated のデプロイに認証ゲートウェイを含める必要があります。方式が固まったら、Self-Managed インスタンスで OIDC トークンを発行できる場合に、OIDC でゲートウェイを置き換えられるか再検討します。 |
| **Self-Managed の Collector 要件** | 製品内機能向けに OTEL Collector を配布 | Self-Managed の製品内 CI テレメトリー機能（GraphQL、GLQL、Duo）では、ClickHouse にスパンを取り込むために OTEL Collector が必要です。Observability チームの [Tenant Observability Stack](https://gitlab-com.gitlab.io/gl-infra/terraform-modules/observability/tenant-observability-stack/)（`k8s-monitoring-stack` Helm チャート）または Omnibus 向けの [OAK](/handbook/engineering/architecture/design-documents/selfmanaged_segmentation/) を通じて配布します。デフォルトでは無効で、設定で有効にします。 |
| **OTEL Collector エンドポイントの設定** | ポーリングジョブの設定は Rails が `features.tracing.otel_endpoints` で通知 | GitLab の Collector エンドポイントは Rails のアプリケーション設定であり、URL と[認証設定](#endpoint-auth-schema)をジョブごとに渡します。ポーリングには Runner の静的設定が不要です。サービス経由の作成時の設定は今後の[統合作業](#environment-service-integration)です。[将来の拡張](#future-work-byo-otlp-endpoints)で顧客設定のエンドポイントを追加する可能性があります。（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3112980648)） |
| **`otel_endpoints` スキーマ** | `url` と型付きの `auth` を持つオブジェクトの配列 | 実装時のフィードバックから、デプロイ先によって必要な認証方式が異なることが分かりました（ホスト型 Runner は GCE メタデータ OIDC、その他のクラウドは AWS / Azure OIDC）。各エンドポイントオブジェクトは `type` で識別する `auth` サブオブジェクトを持ちます。攻撃対象領域を限定するため、認証タイプは「任意の URL からトークンを取得」のような汎用形式ではなく、`http_bearer_gcp_oidc` のように**プラットフォーム固有**とします。トークン取得の仕組みは Runner に固定し、Rails は `audience` など最低限のパラメーターだけを渡します。`type` フィールドにより、スキーマを壊さずに新しい認証方式を追加できます。（[当初の議論](https://gitlab.com/gitlab-org/gitlab-runner/-/work_items/39231#note_3145356104)、[セキュリティ面の改善](https://gitlab.com/gitlab-org/gitlab-runner/-/work_items/39231#note_3181758475)） |
| **エンドポイント URL のスキーム** | 標準スキーム（`https://`、`grpcs://` など） | `url` フィールドはトランスポートプロトコルを標準 URL スキームで示します。OTLP/HTTP には `https://` / `http://`、OTLP/gRPC には `grpcs://` / `grpc://` を使います。LabKit の `otlp` / `otlps` の慣例より直感的です。Runner はスキームに応じて HTTP または gRPC エクスポーターを選びます。gRPC のサポートにより、将来の[独自 OTLP エンドポイント](#future-work-byo-otlp-endpoints)で顧客が gRPC を希望する場合にも対応できます。（[議論](https://gitlab.com/gitlab-org/gitlab-runner/-/work_items/39231#note_3181758475)） |
| **サンプリングの場所** | MVC は Rails 側の決定論的ヘッドサンプリング。段階 2 では Collector 側にも追加 | Rails はプロジェクトでの有効化とルートパイプラインのハッシュで、設定されたサンプリング率を適用します。対象ジョブは同じ選択結果を共有しますが、無効なプロジェクトやエクスポート時の欠落でデータに抜けが生じる場合があります。ポーリングする Runner は `features.tracing` がある場合だけ `AlwaysOn` を使います。フェーズ 2 の共有プロバイダーは伝播した親の判断に従います。Collector 側でもサンプリングすれば、保持するデータをさらに減らせます。（[当初の根拠](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3109467086)、[補足説明](https://gitlab.com/gitlab-org/gitlab-runner/-/work_items/39231#note_3164573891)） |
| **Runner SDK のサンプラー** | ポーリングはジョブごとに `AlwaysOn` を設定し LabKit のデフォルトを上書き | LabKit の新しい OTEL 統合（[v2/trace](https://gitlab.com/gitlab-org/labkit/-/merge_requests/280)）は、デフォルトで `TraceIDRatioBased(0.01)`（クライアント側で 1% をサンプリング）を使います。ポーリングジョブのプロバイダーは、Rails が選択したジョブを再サンプリングしてはいけません。一方、フェーズ 2 の共有プロバイダーは伝播した親コンテキストに従い、サンプリングの有無を両方とも尊重します。 |
| **ClickHouse インスタンス** | MVC は Observability チームのインスタンス | [Observability チームの ClickHouse インスタンス](https://gitlab.com/gitlab-com/gl-infra/observability/clickhouse-cloud/-/merge_requests/102)に `otel_traces` テーブルを置き、OTEL Collector が直接書き込みます。このインスタンスは**社内の運用専用**（Grafana ダッシュボードや Observability チームのクエリ）で、エンドユーザーには公開しません。（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3078667261)） |
| **テレメトリーのカバレッジ測定** | Service Ping を使用 | 一定期間中に完了した全ジョブに対する、テレメトリースパンを持つジョブの割合を報告します。 |
| **スパンのメモリ管理** | 完了したスパンのバッファーに上限を設定 | SDK のバッチ処理で完了スパンのエクスポートキューを制限します。長い待機のための実行中スパンにはこの制限が効かないため、フェーズ 2 では、再起動や待機処理をまたぐライフサイクルを定める必要があります。 |
| **リソース使用量のメトリクス** | MVC 後に「スパンフィルター」で対応 | step-runner が Platform Services プラグインを通じて収集します。Docker API、Kubernetes Metrics Server、`/proc` の解析など、環境ごとに異なります。[step-runner のテレメトリー統合](#step-runner-telemetry-integration)を参照してください。 |
| **認証の猶予期間の TTL** | 60 秒固定、設定不可 | ジョブ完了後にバッファー内のスパンを送信できるようにします。期限切れ JWT の猶予期間パラメーターを指定して `Ci::JobAuthFinder` を使用します（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3069246489)）。 |
| **クロックの同期** | 所要時間と親子関係を基準にする | CI Functions を、クロックにずれのある別ホスト上のステップランナーに委任する場合があります。[Jaeger の先例](https://github.com/jaegertracing/jaeger/issues/722)に従います。<br/>• 単調時計で測った所要時間を信頼する<br/>• 階層にはタイムスタンプの順序ではなく `trace_id` / `span_id` / `parent_span_id` を用いる<br/>• トレース UI 上の見かけのずれは許容する<br/>• バックエンドのクロックスキュー補正を利用する |
| **OTEL Collector の複数宛先への配信** | OTEL は同一のデプロイを使い、CH インスタンスごとにエクスポーターパイプラインを分ける | 単一の OTEL Collector デプロイが全テレメトリーを処理します。その中の個別のパイプラインが、独立したフィルター、サンプリング、保存ポリシーで異なる ClickHouse インスタンスに書き込みます。Observability CH は社内ダッシュボード向けの全ストリームを受け取り、本番 CH は顧客向け機能（GraphQL、GLQL、Duo）用にフィルターとサンプリングを適用した一部のデータを受け取ります。共有 Collector のデプロイは Observability チームが運用し、エクスポーターパイプラインはそれぞれの利用チームが設定します。（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3112470636)） |
| **Rails クエリ用の ClickHouse インスタンス** | 本番 CH（MVC 後） | MVC 後（フェーズ 3 の[ユーザーが利用できるデータ](#workstream-data-consumable-by-users)）では、Collector の本番 CH 向けエクスポーターパイプラインが `ci_job_telemetry_traces` のうち、フィルターとサンプリングを適用したデータを本番のメイン CH インスタンスに書き込みます。Rails は GraphQL/GLQL 用に `ClickHouse::Client` からこのデータを照会します。インスタンスごとに異なる保存ポリシーとサンプリングポリシーを適用します。（[議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3112470636)） |

## 未解決の問い {#open-questions}

設計の確定前にチームで議論すべき問いには、以下のようなものがあります。

### Environment Service の統合 {#environment-service-integration}

- Rails、AutoFlow、Environment Service のレプリカ、Admission Controller、マネージャーコマンド間で、トレースコンテキストとサンプリングの判断をどのように伝播・永続化しますか？ 待機中の環境ごとに実行中スパンを保持せず、期間を制限したスパンやリンクを使って長時間の待機や再起動をどう表しますか？
- ジョブの認証情報がまだない作成時点で、マネージャーはどのように信頼できるエクスポーター設定を受け取り、エクスポートを認証しますか？ ホスト型 Runner のワークロード ID は利用できますが、ジョブトークンのゲートウェイだけでは実現できません。作成時の設定と、その後のジョブ開始時の設定をどのように整合させますか？
- CI の関連付けには Rails の環境と Run の対応を使いますか、それとも不透明な相関属性を運ぶ汎用仕様を用意しますか？ CI のマテリアライズドビューに書き込む前のデータ補完はどこで行いますか？ 現在の API は Environment Service のスパンに CI 識別子を定義していません。
- CI の状態境界をまたぐ Run スパンの親子関係やリンクをどう表しますか？ 環境が複数のジョブを処理する場合やジョブより長く存続する場合に、後続の Run、停止と再開、クリーンアップをどう関連付けますか？
- CI ジョブ ID のないマネージャーやサービスの操作に、どのような追加のスパン数制限を適用しますか？ ジョブごとのテレメトリー上限が実行の上限になったり、その適用がマネージャーによる環境作成前のジョブ認証情報の受領に依存したりしてはいけません。

### メタデータとしての能力フィンガープリント {#capability-fingerprint-as-metadata}

能力フィンガープリントは CI テレメトリーに今も有用ですか？ 有用なら、誰が定義・生成し、どうテレメトリーに渡しますか？ [Environment Service の設計](https://gitlab.com/gitlab-org/cluster-integration/gitlab-agent/-/blob/master/doc/specs/environment/README.md)では定義していません。能力に関する仕様には、デフォルトを含む必須・許容・拒否の各選択肢と、割り当てられたマネージャーの能力が含まれます。フィンガープリントは関連する互換性のルールを反映する必要があります。Provider ID が識別するのは構成されたコンピューティング環境であり、同じ互換性要件の集合ではないため、直接の代替にはなりません。

### OTEL Collector のデプロイと複数宛先への配信 {#otel-collector-deployment-and-fan-out}

解決済みです。[設計上の決定：OTEL Collector の複数宛先への配信](#design-decisions)を参照してください。

### OTEL Collector エンドポイントの設定 {#otel-collector-endpoint-configuration}

ポーリングのペイロードについては [OTEL Collector エンドポイントの設定](#design-decisions)で解決しました。Environment Service 経由で作成時の設定を配信・認証する方法は[未解決](#environment-service-integration)です。

### LabKit サンプラーへの `ParentBased` の適用 {#labkit-parentbased-sampler-wrapping}

LabKit の新しい OTEL 統合（[v2/trace](https://gitlab.com/gitlab-org/labkit/-/merge_requests/280)）は、生の `TraceIDRatioBased` サンプラーを [`ParentBased`](https://opentelemetry.io/docs/specs/otel/trace/sdk/#parentbased) でラップせずに使います。割合によるサンプリングは同じトレース ID に対して決定論的ですが、上流が別のアルゴリズムや割合で下した判断を必ずしも尊重しません。Rails、Environment Service、マネージャーは、同じ CI コンテキストに矛盾する判断を下してはいけません。

ポーリングを使う MVC では、Rails が選んだジョブに対してだけ、ジョブごとの `AlwaysOn` プロバイダーを有効にし、再サンプリングを避けます。フェーズ 2 の共有プロバイダーは、親のコンテキストについて、サンプリングの有無を両方とも尊重する必要があります。この要件は確定していますが、LabKit がデフォルトとして提供するか、呼び出し元が明示的に設定するかは未決定です。

**フォローアップ**：子スパンが親のサンプリング判断を尊重するよう、LabKit のサンプラーをデフォルトで `ParentBased` でラップすべきか、Observability チームに相談します。

### ClickHouse スキーマ {#clickhouse-schema-1}

1. **マテリアライズドビューの代替としての ClickHouse JSON カラム**（MVC 後）：ClickHouse ネイティブの JSON
   カラム型で `ci_job_telemetry_traces` マテリアライズドビューを置き換えられますか？ JSON 型は頻繁に照会するパスをネイティブのサブカラムとして保存し、専用のマテリアライズドビューや宛先テーブルを用意せずに `otel_traces` を直接照会できる可能性があります。ただし、特定のパスを確実にサブカラム化するための型ヒントは、実質的に事前にスキーマを宣言するもので、一種の非正規化です。マテリアライズドビュー方式より実質的に優れているかどうかは、想定するクエリパターンで評価する必要があります。**更新**：[ClickHouse チームのフィードバック](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/17980#note_3074541693)によると、現在のサポート対象は CH 23、24、25 です（CH 23 は次のメジャーリリースで段階的にサポート終了）。ClickHouse の [JSON 型](https://clickhouse.com/docs/sql-reference/data-types/newjson)は、[最も頻繁に使われるパスをネイティブのサブカラムとして保存](https://clickhouse.com/docs/sql-reference/data-types/newjson#handling-paths-with-shared-data-structure)しますが、[本番利用に対応するのは **ClickHouse v25.3** 以降](https://clickhouse.com/docs/sql-reference/data-types/newjson)です。短期的に GitLab.com のみ別スキーマにすることは可能で、GitLab 19.0 では CH 25 を最小バージョンにすることを目指しています。これは GitLab 19.0 より前には予定されていない Self-Managed / Dedicated へのデプロイ（フェーズ 2、GitLab.com 以外への展開）の日程とも整合します。

### オブザーバビリティ {#observability}

1. **GitLab Observability とのトレース ID の調整**（MVC 後）：GitLab Observability の
   [パイプラインのエクスポート](https://docs.gitlab.com/operations/observability/#automatic-cicd-pipeline-instrumentation)は `SecureRandom.hex(16)` を使って独自の `trace_id` を生成します。CI Job Telemetry はパイプラインから決定論的に導出した[トレース ID](#key-definitions) を使います。二つのシステムを正しく関連付けるには、同じトレース ID が必要です。GitLab Observability が同じ導出方法を採用するか、両システムが協調して共通のトレースコンテキストを使用するかを決める必要があります。

1. **GitLab Observability のパイプラインエクスポートとの重複**（MVC 後）：GitLab Observability は、パイプライン完了時にパイプラインと
   ジョブのスパンをすでにエクスポートしています（`GITLAB_OBSERVABILITY_EXPORT` を使用）。CI Job Telemetry が Rails の `job_lifecycle` スパンを含むようになれば（MVC の Rails 統合作業）、データが重複する可能性があります。GitLab Observability は独立してパイプラインとジョブのスパンをエクスポートし続けるべきでしょうか、それともこのデータの取得を CI Job Telemetry に任せるべきでしょうか？

## 今後の作業：独自の OTLP エンドポイント {#future-work-byo-otlp-endpoints}

上記の段階的なロードマップより先の拡張候補が、**独自の OTLP エンドポイントの持ち込み**（BYO）です。顧客がプロジェクトまたはグループで追加のエンドポイントを設定し、CI テレメトリーを自らの OTLP 互換バックエンド（Datadog、Grafana Cloud、New Relic など）に送れるようにします。

実現には、`otel_endpoints` が 2 件目のエントリを受け付けるように拡張します（合計 2 件まで）。Rails は GitLab の Collector と顧客のエンドポイントの両方を [`features.tracing.otel_endpoints`](#job-payload-changes) に含め、それぞれに[認証設定](#endpoint-auth-schema)を付けます。Runner は全エンドポイントへ並行してエクスポートします。Self-Managed インスタンスでは、顧客がデプロイした Collector にエクスポーターパイプラインを追加し、さらに送信先を分けることもできます。

この機能は**現在の段階的なロードマップ（フェーズ 1〜3）に含まれていません**。以下に依存します。

- 中核のテレメトリーパイプラインの安定性の実証（フェーズ 1）
- 顧客からの需要と、価格・パッケージ構成に関する決定
- 認証スキーマの拡張性（[エンドポイント認証スキーマ](#endpoint-auth-schema)は、
  Self-Managed の顧客向けに `mtls` などの認証タイプを将来追加できるよう設計されています）

## 参考資料 {#references}

- エピック：[スケーラブルな CI ジョブテレメトリー報告の構築](https://gitlab.com/groups/gitlab-org/quality/analytics/-/epics/22)
- 関連：[Pipeline Insights エピック #11835](https://gitlab.com/groups/gitlab-org/-/epics/11835)
- [Environment Service](https://gitlab.com/gitlab-org/cluster-integration/gitlab-agent/-/blob/master/doc/specs/environment/README.md) - 環境の配置、ライフサイクル、永続的な Run の追跡
- [Data Insights Platform](/handbook/engineering/architecture/design-documents/data_insights_platform/)
- [Self-Managed のセグメンテーション（OAK）](/handbook/engineering/architecture/design-documents/selfmanaged_segmentation/) - Self-Managed のデプロイ向けの Omnibus Alternative Kit
- [GitLab Observability](https://docs.gitlab.com/operations/observability/) - `GITLAB_OBSERVABILITY_EXPORT` を使った CI/CD パイプラインの自動計測
- [OTEL Collector](https://opentelemetry.io/docs/collector/)、[ClickHouse エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/clickhouseexporter)、および [Loadbalancing エクスポーター](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/loadbalancingexporter)
- [ClickStack](https://clickhouse.com/docs/use-cases/observability/clickstack/ingesting-data/schemas#traces) — ClickHouse の参照用 OTLP トレーススキーマ
- [Platform Services の技術調査](https://gitlab.com/gitlab-org/gitlab-runner/-/work_items/39216) - step-runner 向けのプラグインベースのサービス
- [Runner の技術ビジョン](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/18194) - Runner アーキテクチャの長期的な方向性
- [Fleeting メトリクス](https://gitlab.com/gitlab-org/fleeting/fleeting/-/merge_requests/16) - オートスケーリングのためのリソースメトリクス収集
- [新しい認証スタック（GATE）](/handbook/engineering/architecture/design-documents/new_auth_stack/) - ゼロトラスト、ワークロード ID、アンビエント認証情報を軸に GitLab の認証を統合（[エピック &17711](https://gitlab.com/groups/gitlab-org/-/epics/17711)）
