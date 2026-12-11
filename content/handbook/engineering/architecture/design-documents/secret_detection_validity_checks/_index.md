---
title: Secret Detection の検出結果に対する有効性チェック
status: ongoing
creation-date: "2025-07-08"
authors: [ "@craigmsmith, @atiwari71, @ngeorge1" ]
coach: [ "@theoretick" ]
DRIs: [ "@craigmsmith, @serenafang, @amarpatel" ]
owning-stage: "~devops::security factory"
participating-stages: [ "~devops::security factory" ]
toc_hide: true
upstream_path: "/handbook/engineering/architecture/design-documents/secret_detection_validity_checks/"
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
translated_at: "2026-12-12T08:08:52+09:00"
translator: claude
stale: false
lastmod: "2026-12-04T13:37:22-06:00"
---


{{< engineering/design-document-header >}}


## 概要

Secret Detection の検出結果を、発行サービスに対してプログラムでチェックすることで、有効性と活性（liveness）を検証します。これにより、セキュリティチームは無効化または非アクティブな認証情報よりもアクティブなシークレットの修復を優先できます。

詳細については、[Secret Detection の検出結果の有効性/活性を検証するエピック](https://gitlab.com/groups/gitlab-org/-/epics/13988)を参照してください。

## モチベーション

### ゴール

- GitLab および partner トークンの両方に対して、Ultimate のお客様向けに**トークン有効性ステータスを提供する**
- 厳格なレート制限への準拠とともに、**partner トークンの検証を有効にする**（AWS、GCP、Postman 等）
- 追加インフラなしで **SaaS とセルフマネージドの両方のデプロイをサポートする**
- レート制限を障害ではなく期待される条件として扱うことで、**エラーバジェットを保全する**

### 非ゴール

- クロススキャナー統合（DAST への拡張）
- 他の[ターゲットタイプ](../secret_detection/#target-types)へのサポートの拡張
- 汎用 API ゲートウェイサービスの構築
- 任意のサードパーティ検証エンドポイントのサポート
- スキャン実行中のリアルタイム同期検証

## 提案

セキュリティスキャン中に検出されたトークンの検証プロセスを自動化します。この機能は以下を実現します。

- GitLab および partner トークンのトークンステータス（Active、Inactive、Unknown）を検証し、脆弱性ページに結果を表示する
- トークンステータスによる検出結果のソートとフィルタリングを可能にする
- GitLab および partner プラットフォームのトークンをサポートする
- クラウドおよびセルフマネージド/エアギャップインスタンスで動作する
- 使用状況と有効性を測定するテレメトリーを含む

お客様はセキュリティ設定を使用してオプトインできます。有効にすると、検出されたトークンは発行サービスに対して自動的に検証され、ステータス情報が脆弱性詳細ページとセキュリティダッシュボードに表示されます。これにより、セキュリティチームはアクティブな認証情報の修復を優先できます。

## 決定事項

- [001: トークンステータスチェックへの Sidekiq ワーカーアプローチの使用](decisions/001_use_sidekiq_worker_approach_for_token_status_checking.md)
- [002: SDRS 通信への gRPC より REST の使用](decisions/002_use_rest_over_grpc_for_sdrs_communication.md) *（廃止）*
- [003: Secret Detection Response Service の使用](decisions/003_use_sdrs_service.md) *（廃止）*
- [004：SDRS に代えてパートナーの API を直接呼び出す](decisions/004_use_direct_partner_api_calls.md) *（有効。モノリスからの切り出しを評価中。007 を参照）*
- [005：トークンの種類を利用した検証フロー](decisions/005_use_token_type_for_verification_flow.md) *（006 により置き換え）*
- [006：トークンの種類を検証クラスに直接対応付ける](decisions/006_map_token_types_directly_to_verifiers.md)
- [007：有効性チェックをモノリスから切り出す方法を評価する](decisions/007_evaluate_extracting_validity_checks_from_the_monolith.md)

## 担当とオンコール {#ownership-and-on-call}

有効性チェックがモノリス内で動作する間は、[ADR 004](decisions/004_use_direct_partner_api_calls.md) に記載のとおり SRE がオンコール対応を担います。切り出し後は、オンコールを含めて Secret Detection チームが有効性チェックを担当します。SRE はプラットフォームとインフラストラクチャをサポートします。[ADR 007](decisions/007_evaluate_extracting_validity_checks_from_the_monolith.md) を参照してください。

## 今後の方針：モジュール化されたサービス {#direction-modular-services}

現在、有効性チェックは GitLab のモノリス内で動作しています。新機能はモジュール化されたサービスとして構築するのが原則になったため、有効性チェックをモノリスから切り出す方法を評価しています。[技術調査](https://gitlab.com/gitlab-org/gitlab/-/work_items/618762)では、[Theseus プラットフォーム](/handbook/engineering/architecture/design-documents/theseus_platform_vision/)のモジュール化されたコンポーネントと Ruby gem を比較します。後続の ADR で決定するまでは、この文書の設計が有効です。

## 課題

- **レート制限への準拠**: Partner API の制限は厳しい（例: Postman: 5 req/s）
- **エラーバジェットの保全**: レート制限と実際の障害を区別しなければならない
- **リフレッシュエンドポイントの乱用防止**: 手動のトークンステータスリフレッシュ機能は悪意のある過剰な使用から保護される必要がある
- **機能レベルの乱用防止**: 有効性チェック機能全体には、特に partner トークンのステータスチェックの量と頻度に関して、乱用を防ぐためのセーフガードが必要
- **将来のスケーラビリティ**: GitLab.com スケールに向けた dedicated な partner エンドポイントが必要になる場合がある

## 設計と実装の詳細

有効性チェック機能は、Experiment、Beta、GA の3フェーズのロールアウトに依存しています。各フェーズは前のフェーズを基に構築し、包括的なトークンステータスチェック体験を提供します。

### Experiment フェーズ - GitLab トークンのステータス表示

Experiment フェーズは GitLab トークンのみに焦点を当て、Sidekiq ワーカーアプローチを使用してトークンステータスチェックを実装します。
Secret Detection スキャンが実行され、そのレポートが取り込まれると、Sidekiq ワーカーが自動的にトリガーされます。このワーカーは以下を行います。

- スキャン中に検出されたすべての GitLab トークンを処理する
- データベースで各トークンの現在のステータスを確認する
- 対応する脆弱性の検出結果に以下の3つのステータス値のいずれかを割り当てる:
  - Unknown: ステータスチェックを完了できなかった
  - Active: トークンは現在アクティブ
  - Inactive: トークンはもはやアクティブではない

```mermaid
sequenceDiagram
    participant SD as Pipeline SD Scan
    participant RW as Report Ingestion Worker
    participant TW as Token Status Worker
    participant DB as Database
    Note over SD: gl-secret-detection-report.json
    SD->>RW: Trigger report ingestion
    RW->>TW: Trigger token status check
    TW->>DB: Query token status in Database
    DB-->>TW: Return status
    TW->>DB: Update finding in Database
```

### Beta フェーズ - ユーザーエクスペリエンスとコントロールの強化

Beta フェーズでは、ユーザーエクスペリエンスの向上と有効性チェック機能に対する顧客コントロールの提供に焦点を当てます。

### GA フェーズ - Partner 統合

GA フェーズでは、トークンステータスの検証を partner プラットフォームのトークンに拡大し、GitLab と partner サービス全体にわたる包括的な可視性を提供します。

### アーキテクチャの概要

ワーカーはレジストリで検証クラスを検索します。レジストリはトークンの種類（一致した検出ルールの ID）を、そのトークンを検証するクラスに直接対応付けます。[ADR 006](decisions/006_map_token_types_directly_to_verifiers.md) を参照してください。検証クラスがレスポンスを読み取れない場合は `unknown` を返します。`inactive` を返すのは、ベンダーから失効を明示する応答があった場合だけです。
```mermaid
graph LR
    A[Secret Detection] --> B[GitlabTokenVerificationWorker]
    B --> S[UpdateTokenStatusService]
    S --> C[PartnerTokenVerificationWorker]
    C --> R[Registry: token type to verifier class]
    R --> D{Rate Limit Check}
    D -->|Under Limit| E[Partner API Call]
    D -->|Throttled| F[perform_in with delay]
    F --> C
    E --> G{Response}
    G -->|Success| H[Save to Database]
    G -->|Network Error| I[Retry with backoff]
    I --> F
    
    style D fill:#e3f2fd
    style E fill:#fff3e0
    style H fill:#e8f5e8
```

### 実行フロー

```mermaid
sequenceDiagram
    participant SD as Secret Detection
    participant UW as GitlabTokenVerificationWorker
    participant US as UpdateTokenStatusService
    participant PW as PartnerTokenVerificationWorker
    participant RL as ApplicationRateLimiter
    participant API as Partner API
    participant DB as Database
    
    SD->>UW: Trigger on report ingestion
    UW->>US: Update token status
    US->>PW: Schedule verification
    PW->>RL: throttled?(rate_limit_key)
    
    alt Rate Limited
        RL-->>PW: true (throttled)
        PW->>PW: perform_in(delay, args)
        Note over PW: Requeue without exception
    else Under Limit
        RL-->>PW: false (proceed)
        PW->>API: call_partner_api
        alt Success
            API-->>PW: Token status
            PW->>DB: Update finding
        else Network Error
            API-->>PW: Error
            PW->>PW: perform_in(backoff, args)
            Note over PW: Retry with backoff
        end
    end
```

## セキュリティに関する考慮事項

[#562364](https://gitlab.com/gitlab-org/gitlab/-/issues/562364) のセキュリティ分析に基づき、以下のリスクを特定して対処しました。

### サービス拒否（DoS）対策

**リスク:** 悪意のあるユーザーが複数のパイプラインにわたって多数のシークレットを含む `gl-secret-detection-report.json` ファイルを生成することで、Sidekiq に検証リクエストを大量に送り込む可能性があります。

**緩和策:**

- トークン検証リクエストに対するプロジェクトごとのレート制限を実装する
- partner API 障害に対するサーキットブレーカーパターンを追加する
- 異常な検証パターンを監視してアラートを出す

### レスポンス解析のセキュリティ

**リスク:** サードパーティ API のレスポンスを解析すると、不正なデータインジェクションや予期せず大きなレスポンスにモノリスが晒されます。

**緩和策:**

- 厳格なレスポンスサイズ制限（レスポンスごとに最大 10KB）
- 解析前のレスポンススキーマ検証
- API 呼び出しのタイムアウト強制
- ストレージ前のすべてのデータのサニタイズ

### 認証情報の管理

**リスク:** モノリスに保存された Partner API キーがセルフマネージドインスタンスで露出する可能性があります。

**緩和策:**

- 現在の partner API（AWS、GCP、Postman）はパブリックエンドポイントを使用しており、認証情報は不要
- 将来のプライベート API には、キーローテーションを伴う暗号化された設定を使用する
- 許可された partner エンドポイントの許可リストを実装する
- すべての partner API 設定変更の監査ログ

### 入力検証

**リスク:** 悪意のあるまたは不正な形式のトークンが partner API または検証ロジックを悪用する可能性があります。

**緩和策:**

- API 呼び出し前のトークンフォーマット検証
- トークン値の長さ制限（最大 4KB）
- 文字セット検証
- 列挙を防ぐためのトークンパターンごとのレート制限

### 監視とアラート

セキュリティ問題を検出するための包括的な監視を実装します

## 代替ソリューション

### SDRS サービス方式（ADR 004 で不採用） {#sdrs-service-approach-rejected-in-adr-004}

当初は、独立した Secret Detection Response Service（SDRS）を設ける案でした。次のことが分かったため、この案は見送りました。

- すべてのパートナー API が公開されている
- 保護された認証情報が不要である
- Self-Managed インスタンスのインフラ構成が複雑になる

SDRS が行き詰まった理由の一つは、Runway にキューやブローカーがなく、候補となったツールが GitLab.com でしか動作しなかったことです。[ADR 007](decisions/007_evaluate_extracting_validity_checks_from_the_monolith.md) では、Theseus プラットフォームのモジュール化されたコンポーネントを第一候補として、有効性チェックをモノリスから切り出す方法を評価することを記録しています。[技術調査](https://gitlab.com/gitlab-org/gitlab/-/work_items/618762)では、SDRS の実現を妨げたインフラとデプロイモデルの問題に答える必要があります。
