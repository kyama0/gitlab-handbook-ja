---
title: "Topology Service トランザクション動作"
status: accepted
creation-date: "2025-07-02"
authors: [ "@ayufan" ]
toc_hide: true
upstream_path: /handbook/engineering/architecture/design-documents/cells/topology_service_transactional_behavior/
upstream_sha: 01f835f06db20910292a19bbc4a918173612b28d
translated_at: "2026-12-15T06:15:38+09:00"
translator: claude
stale: false
lastmod: "2026-12-14T11:19:57-05:00"
---

{{< engineering/design-document-header >}}

このドキュメントでは、Topology Service が Claims Service のトランザクション動作を実装するための設計目標とアーキテクチャを説明します。

このドキュメントは当初の設計を記したもので、後に 2026 年 12 月時点で [Topology Service](https://gitlab.com/gitlab-org/cells/topology-service)と [GitLab Rails](https://gitlab.com/gitlab-org/gitlab)に実装された動作を説明するよう更新されました。
モデルの属性を claim の対象にする方法は、[claim の開発ガイド](https://docs.gitlab.com/development/cells/claims/)を参照してください。

> 注記：
このドキュメントのコード、SQL、protobuf の抜粋は、動作を示すために簡略化しています。正確な定義については、各ソースリポジトリの定義が唯一の基準です。

## 基本コンセプト

### **分散リースベースの調整**

このシステムは、複数の GitLab Cell にまたがるグローバルに一意な claim（ユーザー名、メールアドレス、ルート、SSH キーなど）を管理するための**分散リースベースの調整メカニズム**を実装します。ある時点で特定の claim を「所有」できる Cell を 1 つに限定し、分散環境での競合を防ぎます。

### **コア動作原則**

#### **1. リースファースト調整**

システムは「リース取得後、後でコミット」パターンに従います。

- ローカルの変更をコミットする**前に**、中央の Topology Service からリースを取得します
- リースの取得に成功した**後にのみ**、ローカルデータベースのトランザクションをコミットします
- ローカル成功の**後に**、変更を永続化するためにリースをコミットします
- **何かが失敗した場合**は、一貫性を維持するためにリースをロールバックします

#### **2. アトミックバッチ操作**

複数の関連モデルを一緒に処理しなければなりません。

- 複数のモデルからすべての claim の変更を収集します
- Topology Service に単一のバッチリクエストを送信します
- 1 つのトランザクションですべてのローカルデータベース変更を処理します
- すべての claim を一緒にコミットまたはロールバックします

**操作の重複**：claim はその種類と正規化した値で識別します。バッチが同じ claim を作成かつ削除する場合（たとえば `tarun` の削除と `TARUN` の作成）、Topology Service は削除操作を取り除き、作成操作で既存の claim をその場で更新します。

#### **3. 時間制限付きリース**

リースは調整プロセスを通じて時間制限があります。

- リースは作成タイムスタンプのみを持ち、明示的な有効期限はありません
- 調整プロセスは作成からの経過時間に基づいてリースが古くなったかを判定します（しきい値は 5 分）
- 一定のしきい値後にリースがロールバックされるため、無期限のロックを防ぎます
- バックグラウンド調整が一貫性を確保します

#### **4. リースの排他性**

**重要なルール**: アクティブなリースを持つオブジェクト（`lease_uuid != NULL AND status != ACTIVE`）は他の操作で claim できません。

- **作成操作**：別の Cell がオブジェクトを所有している場合、またはオブジェクトにアクティブなリースがある場合は、`ALREADY_EXISTS` で失敗します。同じ Cell がすでに所有し、アクティブなリースがないオブジェクトに対する作成操作は、そのオブジェクトをその場で更新します
- **削除操作**：オブジェクトにアクティブなリースがある場合、または別の Cell が所有している場合は、`FAILED_PRECONDITION` で失敗します
- **時間的ロック**: オブジェクトはコミット/ロールバックされるまでロックされたままです
- **自動リリース**: 陳腐化したリースは調整によってロールバックされ、オブジェクトが再び利用可能になります

#### **5. 所有権のセキュリティ**

**重要なセキュリティ制約**: claim を作成した Cell のみがそれを破棄できます。

- **Cell ID の検証**：Cell が操作できるのは自身のリースのみです。Topology Service はリクエスト内の `cell_id` が mTLS クライアント証明書の Cell ID と一致することを確認します
- **干渉の防止**: Cell は他の Cell が作成した claim を破棄できません
- **セキュリティ分離**: 悪意のある、またはバグのある Cell は他の Cell のデータを混乱させることができません

## システム参加者

### **Rails Concern: Claim 属性**

- **実装**：`Cells::Claimable`、`Cells::TransactionRecord`、`Cells::OutstandingLease`
- **主な役割**: claimable な属性を変更するアプリケーションアクション（作成、更新、または破棄）を処理します
- **責任**:
  - ローカルでモデルを検証します
  - 複数のモデルからすべての claim をバッチリクエストに収集します
  - リース取得のために Topology Service と調整します
  - ローカルデータベーストランザクションを管理します
  - ローカル操作後の即時コミット/ロールバックを処理します
  - タイムアウト時やサービスが利用できない場合は、`CommitUpdate()` と `RollbackUpdate()` を 1 回再試行します。`BeginUpdate()` は冪等ではないため再試行しません

### **Sidekiq ワーカーまたは Cron ジョブ: 失われたトランザクションの回復**

- **実装**：`Cells::LostTransactionRecoveryWorker` が `Cells::Leases::ReconciliationService` を実行します
- **頻度**: 毎分
- **操作**: Topology Service と Rails の両方に存在するリース（またはその逆）を調整します
- **戦略**：Rails 主導のクリーンアップ
- **プロセス**:
  - カーソルベースのページネーションで Topology Service から未処理のリースを一覧取得します。通常の実行では直近 2 時間に作成されたリースのみを取得し、1 時間に 1 回の全件スキャンではすべてのリースを取得します
  - 作成時間と陳腐化しきい値に基づいて陳腐化したリースとアクティブなリースを分離します
  - 古くなったリースのうち、ローカルに存在するものをコミットし、ローカルにないものをロールバックします
  - 1 時間ごとの全件スキャンで、孤立したローカルのリースレコードを削除します

### **Sidekiq Cron ジョブ: データ検証プロセス**

- **実装**：`Cells::ScheduleClaimsVerificationWorker` が claim 対象のモデルごとに `Cells::ClaimsVerificationWorker` を 1 つスケジュールし、各ワーカーが `Cells::Claims::VerificationService` を実行します
- **頻度**：週に 1 回。負荷の集中を避けるため、その日の開始時刻はランダムに決め、モデルごとのワーカーの実行予定を 10 分ずつずらします。
- **操作**：Rails と Topology Service の間で claim の整合性を検証します。このプロセスは既存レコードの claim のバックフィルも行います
- **戦略**: Rails 主導の検証プロセス
- **プロセス**:
  - Rails DB に格納されたレコードを主キー順に処理します
  - 同じ主キー範囲について Topology Service に格納された情報と比較します
  - Rails のコードベースで定義され、有効になっているすべての claim を処理します
  - Topology Service に保存された情報を修正します（作成、更新、または破棄）

### **Sidekiq ワーカー：claim の一括処理**

- **実装**：`Cells::BulkClaimsWorker` が `Cells::Claims::BulkClaimService` を実行します
- **操作**：ActiveRecord のコールバックを経由しないコードパス（`insert_all`、`upsert_all`、`delete_all`、直接実行する SQL）で claim を作成・削除します
- **戦略**：ローカルデータベースのトランザクションがコミットされた後にワーカーがスケジュールされ、`BeginUpdate()` に続いて直ちに `CommitUpdate()` を実行します。これらのコードパスでは claim は結果整合性を持ち、ずれがあればデータ検証プロセスが修正します

### **Topology Service**

**主な役割**: グローバルな claim 状態を管理する一元化された調整サービス

**責任**:

- claim の値を検証し、正規化します
- データベース制約によってリースの排他性を強制します
- リースのライフサイクルを管理します（作成、コミット、ロールバック）
- 複数の claim のためのアトミックバッチ操作を提供します
- Cell が自身の claim のみを操作できることを確保します

## ハッピーパスワークフロー

```mermaid
sequenceDiagram
    participant User
    participant Rails as Rails App
    participant RailsDB as Rails DB
    participant TopologyService as Topology Service
    participant CloudSpanner as Cloud Spanner

    User->>Rails: Save Multiple Models (User + Email + Route)
    Note over Rails: Step 1: Local Database Transaction
    Rails->>RailsDB: BEGIN Transaction

    Rails->>Rails: Validate all models

    Rails->>RailsDB: Save user changes
    Rails->>RailsDB: Save email changes
    Rails->>RailsDB: Save route changes

    Rails->>Rails: Collect claims from all models
    Rails->>Rails: Generate batch BeginUpdateRequest (before commit)

    Rails->>TopologyService: BeginUpdate(batched creates, destroys)

    TopologyService->>TopologyService: Validate and normalize claim values
    TopologyService->>CloudSpanner: BEGIN
    TopologyService->>CloudSpanner: INSERT INTO claim_leases SET uuid=@lease_uuid, creator_id=@creator_id
    TopologyService->>CloudSpanner: INSERT INTO claims SET uuid=@uuid, bucket_type=@bucket_type, bucket_value=@bucket_value,<br/>bucket_value_normalized=@bucket_value_normalized, subject_type=@subject_type, subject_id=@subject_id,<br/>source_type=@source_type, source_id=@source_id, organization_id=@organization_id,<br/>lease_uuid=@lease_uuid, status='LEASE_CREATING', creator_id=@creator_id<br/>ON CONFLICT update in place WHERE creator_id=@creator_id AND lease_uuid IS NULL
    TopologyService->>CloudSpanner: UPDATE claims SET lease_uuid=@lease_uuid, status='LEASE_DESTROYING'<br/>WHERE bucket_type=@bucket_type AND bucket_value_normalized=@bucket_value_normalized<br/>AND lease_uuid IS NULL AND creator_id=@creator_id (destroys)
    Note over CloudSpanner: Unique index + conditional updates enforce exclusivity
    TopologyService->>CloudSpanner: COMMIT Transaction
    CloudSpanner-->>TopologyService: Success - All constraints satisfied

    TopologyService-->>Rails: BeginUpdateResponse(lease_uuid)

    Rails->>RailsDB: Insert lease in cells_outstanding_leases
    Rails->>RailsDB: COMMIT Transaction

    Note over Rails: Step 2: Lease Commitment
    Rails->>TopologyService: CommitUpdate(lease_uuid)

    TopologyService->>CloudSpanner: BEGIN Transaction
    TopologyService->>CloudSpanner: UPDATE claims SET lease_uuid=NULL, status='ACTIVE'<br/>WHERE status='LEASE_CREATING' AND lease_uuid=@lease_uuid AND creator_id=@creator_id
    TopologyService->>CloudSpanner: DELETE FROM claims WHERE status='LEASE_DESTROYING' AND lease_uuid=@lease_uuid AND creator_id=@creator_id
    TopologyService->>CloudSpanner: DELETE FROM claim_leases WHERE uuid=@lease_uuid AND creator_id=@creator_id
    TopologyService->>CloudSpanner: COMMIT Transaction

    TopologyService-->>Rails: CommitUpdateResponse()
    Rails->>RailsDB: DELETE lease from cells_outstanding_leases
    Rails-->>User: Success - All models saved atomically
```

### **詳細ステップ**

1. **事前検証**：Rails はすべてのモデルをローカルで検証し、進行中のトランザクション内で保存して、claim のバッチリクエストを生成します
2. **リース取得**: Topology Service の単一アトミックトランザクションがすべての claim のリースを取得します
3. **ローカルデータベーストランザクションのコミット**：Rails はリース追跡レコードを作成し、すべての変更をコミットします
4. **リースコミット**: Topology Service はすべての claim を確定し、リースを削除します
5. **クリーンアップ**: Rails はローカルリーストラッキングレコードを削除します

### **詳細なプロセスフロー**

#### **フェーズ 1: プリフライト Claim 取得**

```text
User saves models → Rails DB Transaction → Rails validates → Model changes → Claims generated → Topology Service called
```

**何が起こるか:**

1. **ローカルデータベーストランザクション開始**: エンジニアが `User.save` を呼び出すと、Rails データベーストランザクションを開始します。
1. **モデル検証**: Rails はまずモデルをローカルで検証します。
1. **データベース更新**: Rails データベース内にレコードを挿入/更新します。まだコミットされていません。
1. **claim の生成**：変更された一意属性ごとに、`Cells::Claimable` の `after_save` と `before_destroy` コールバックが作成・削除の claim を生成します。
1. **バッチへの集約**：複数のモデルを保存する場合は、すべての claim を、データベーストランザクションに紐付けた 1 つの `Cells::TransactionRecord` に集約します。
1. **Topology Service の呼び出し**：ローカル DB トランザクションをコミットする直前に、すべての claim を含む `BeginUpdate()` リクエストを送信します。

**この順序の理由:**

- **早期失敗**: claim に競合がある場合、ローカル変更をコミットする前に失敗します。
- **アトミック性**: すべての claim が成功するか、すべて失敗します
- **効率性**: 複数のモデルに対する単一のネットワーク呼び出し。マルチリージョン書き込みの長い書き込みレイテンシのために重要です。
- **短時間のリース**：コミット直前の最後のステップとしてリースを取得するため、`BeginUpdate()` から `CommitUpdate()` までの時間を短く保てます。

**長いデータベーストランザクションの処理:**

[データベーストランザクション中のネットワークリクエストの送信はアンチパターン](https://docs.gitlab.com/development/database/transaction_guidelines/#dangerous-example-third-party-api-calls)とされています。
私たちはこのリスクを取ることについてデータベースフレームワークチームから[明示的な承認](https://gitlab.com/gitlab-com/gl-infra/tenant-scale/cells-infrastructure/team/-/issues/488#note_2777159474)を得ており、その判断は [ADR 021：データベーストランザクション内の claim](decisions/021_claims_in_database_transaction.md)に記録されています。
次の仕組みを設けています。

1. データベーストランザクション中の Topology Service へのリクエストには厳格なタイムアウトを設けます。
   リクエストごとの期限は 0.3 秒です。Rake タスク、Rails runner、Rails コンソールでは 2 秒です。
1. claim はフィーチャーフラグで制御します。新たに claim の対象とする属性ごとに専用のフィーチャーフラグを設け、本番環境で属性を検証した後にフラグを削除します。
1. サーキットブレーカーパターンで、Cell 全体から Topology Service に送る `BeginUpdate()`、`CommitUpdate()`、`RollbackUpdate()` の同時リクエスト数を制限します。
   上限はアプリケーション設定 `topology_service_concurrency_limit` で指定します（デフォルトは 40）。運用用のフィーチャーフラグ `topology_service_concurrency_limit` が有効な場合は上限を超えたリクエストを拒否し、無効な場合はログへの記録のみを行います。
1. Puma または Sidekiq のワーカーの起動時に長時間使用する gRPC 接続を確立し、維持します。これにより、claim のリクエストに割り当てられた時間を接続のハンドシェイクに費やさずに済みます。
   Rake タスク、Rails runner、Rails コンソールでは、最初のリクエスト時に接続します。

#### **フェーズ 2: Topology Service でのアトミックリース作成**

```text
BeginUpdate() → Single transaction → Database constraints + lease exclusivity enforced
```

**Topology Service での `BeginUpdate()` で何が起こるか:**

1. **リクエストの検証**：作成対象のすべての claim の形式を検証し、すべての claim の値を正規化します（[claim の検証と正規化](https://gitlab.com/gitlab-org/cells/topology-service/-/blob/main/docs/claims.md)を参照）。
   古い形式の値も削除できるように、削除対象の claim は検証しません。作成を受け付けるのは、Topology Service の設定に含まれる Cell からのリクエストのみです
2. **バッチ内の重複排除**：作成操作が claim をその場で更新するため、作成操作と同じ claim（`bucket_type`、`bucket_value_normalized`）を参照する削除操作は取り除きます
3. **リースレコード**：リースの UUID と作成者を `claim_leases` に挿入します
4. **組織レコード**：各組織が初めて claim を取得するときに、呼び出し元の Cell をその組織のホーム Cell として `organizations` に記録します。デフォルト組織（ID 1）を記録するのは呼び出し元が Legacy Cell の場合のみです
5. **claim の作成**：`status='LEASE_CREATING'` と lease_uuid を設定して新しい claim を挿入します
    - （`bucket_type`、`bucket_value_normalized`）の一意インデックスにより重複を防ぎます
    - **制約**：作成操作の対象は、システムに存在しない claim、またはコミット済みかつリースされておらず、リクエスト元の Cell が所有している claim に限られます
    - 既存の claim がリクエスト元の Cell に属し、リースされていない場合は、その値とメタデータをその場で更新します。この claim は `ACTIVE` のままリースに紐付かず、`RollbackUpdate()` でも変更は元に戻りません
6. **削除対象のマーク**：既存の claim がリースされておらず（`lease_uuid IS NULL`）、かつ `creator_id` がリクエスト元の Cell と一致する場合にのみ更新します
    - 条件付き更新により、同じオブジェクトへの並行操作がなく、作成者のみが破棄できることを確保します
    - **制約**: 破棄は、コミットされ、リースされておらず、リクエストする Cell によって所有されている claim を参照しなければなりません
    - 存在しない claim に対する削除操作は無視します
7. **リースの排他性**：新しい操作の対象にできるのは、リースされていないオブジェクト（`lease_uuid IS NULL`）のみです
8. **成功・失敗の原子性**：いずれかの操作が失敗すると、トランザクション全体を自動的にロールバックします

**所有権ルール**:

- **ロックされていないオブジェクトのみ**（`lease_uuid IS NULL` の場合）が claim できます
- **Cell が所有**するのみの claim は Cell によって変更できます
- **これにより並行変更が防止**され、操作の分離が確保されます

**このアプローチの理由:**

- **グローバルレプリケーションレイテンシの最小化**: 変更の作成部分はシステム内でルーティング可能になり、クロスリージョン Cloud Spanner レプリケーションレイテンシを隠すことができます。これは障害率の予想と一致しています。99.9% の操作が成功することを期待しています。そのため、ロールバックされる可能性のあるレコードを作成することは例外です。
- **排他的アクセス**: 1 つの操作のみが一度にオブジェクトを操作できます
- **競合状態の防止**: すでに変更されているオブジェクトを claim できません
- **時間的分離**: リースは時間制限付きの排他的アクセスを提供します
- **データベースレベルの強制**: 制約はアプリケーションチェックよりも速く、より信頼性があります
- **明示的な競合チェックなし**: データベース制約が一意性を自動的に処理します

#### **フェーズ 3: ローカルデータベーストランザクションのコミット**

```text
Lease acquired → Create lease record in local database → Commit Transaction
```

**Rails での何が起こるか:**

1. **リーストラッキング**: `lease_uuid` と作成日を持つ `cells_outstanding_leases` レコードを作成します
1. **トランザクションコミット**: すべての変更を一緒にコミットします

**リース取得後の理由:**

- **安全性**：グローバルな調整が成功した後にのみローカルの変更をコミットします
- **追跡**: `lease_uuid` を `cells_outstanding_leases` に挿入することで、ローカルトランザクションが適切にコミットされたことが保証されます
- **即時クリーンアップ**: Rails DB のリースレコードにより、トランザクション完了後の迅速なクリーンアップが可能になります
- **ロールバック能力**: ローカル DB が失敗した場合、クリーンアップするための `lease_uuid` があります

`cells_outstanding_leases` テーブルはメインデータベースにあるため、属性の claim を取得できるのはメインデータベースのトランザクション内に限られます。

#### **フェーズ 4: リースコミット**

```text
Local success → CommitUpdate() → Finalize claims → Remove lease
```

**`CommitUpdate()` 前の Rails での何が起こるか:**

1. **即時コミット**：データベーストランザクションの終了直後に、Rails は `Cells::TransactionRecord` のトランザクションコールバック `committed!`/`rolledback!` を実行し、これを契機に `CommitUpdate()/RollbackUpdate()` を呼び出します
1. **再試行回数の制限**：タイムアウト時や Topology Service が利用できない場合は、リクエストを 1 回再試行します
1. **失敗の分離**：`CommitUpdate()/RollbackUpdate()` が失敗した場合はエラートラッキングに報告し、ユーザーのリクエストは失敗させません。リースは失われたトランザクションの回復で処理するため、未処理のまま残ります

**Topology Service での `CommitUpdate()` で何が起こるか:**

1. **作成の確定**：`UPDATE claims SET lease_uuid=NULL, status='ACTIVE' WHERE status='LEASE_CREATING' AND lease_uuid=@lease_uuid`
1. **破棄の処理**: `DELETE claims WHERE status='LEASE_DESTROYING' AND lease_uuid=@lease_uuid`
1. **リースクリーンアップ**: `DELETE FROM claim_leases WHERE uuid=@lease_uuid`
1. **Rails クリーンアップ**: Rails は `cells_outstanding_leases` レコードを削除します

**この 2 フェーズアプローチの理由:**

- **耐久性**: 作成は永続化され、破棄が実行されます
- **即時クリーンアップ**: リースは成功完了後すぐに削除されます
- **安全な再試行**：CommitUpdate は安全に再試行できます。すでにコミットまたはロールバックされたリースへのリクエストは、何も変更せずに `NOT_FOUND` を返します

## 参加者ごとの用語

### **Rails クライアント**

#### **ローカルスキーマ**

```sql
-- Rails migration for cells_outstanding_leases table (tracks local lease state)
-- This table only contains active leases - entries are deleted when consumed
CREATE TABLE cells_outstanding_leases (
    uuid uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL
);

ALTER TABLE ONLY cells_outstanding_leases
    ADD CONSTRAINT cells_outstanding_leases_pkey PRIMARY KEY (uuid);
```

#### **モデル定義**

```ruby
# Rails ActiveRecord concern for handling distributed claims
module Cells::Claimable
  # Configure claimable attributes with their claim types
  # - feature_flag: optional feature flag that gates claiming of the attribute during rollout
  # - if: optional lambda receiving the record, to skip claiming of specific records
  # - value: optional lambda receiving the column value, to transform it before claiming
  def cells_claims_attribute(name, type:, feature_flag: nil, value: nil, **options)

  # Configure metadata for claims (subject and source information)
  # - source_type: defaults to the RAILS_TABLE_<TABLE_NAME> of the model
  # - organization_key: defaults to a key derived from the sharding key of the table
  def cells_claims_metadata(subject_type:, subject_key:, source_type: nil, organization_key: nil)

  # Configure the records that are verified and backfilled (defaults to all records)
  def cells_claims_scope(&block)
end

# Example model implementations
class Route < ApplicationRecord
  include Cells::Claimable

  # Only top-level routes are claimed
  cells_claims_attribute :path, type: CLAIMS_CLAIM_TYPE::CLAIM_TYPE_ROUTE,
    value: ->(path) { Gitlab::Routing::OrganizationsHelper.unprefixed_route_path(path) },
    if: ->(record) { Gitlab::Routing::OrganizationsHelper.unprefixed_route_path(record.path).exclude?('/') }

  cells_claims_metadata subject_type: CLAIMS_SUBJECT_TYPE::NAMESPACE, subject_key: :namespace_id
end

class User < ApplicationRecord
  include Cells::Claimable

  cells_claims_attribute :id, type: CLAIMS_CLAIM_TYPE::CLAIM_TYPE_USER_ID
  cells_claims_attribute :username, type: CLAIMS_CLAIM_TYPE::CLAIM_TYPE_USERNAME

  cells_claims_metadata subject_type: CLAIMS_SUBJECT_TYPE::ORGANIZATION, subject_key: :organization_id
end
```

#### **操作**

- **Claim 生成**: モデル変更から一意の属性を抽出し、作成/破棄 claim にします
- **バッチへの集約**：複数のモデルからの claim を 1 つの BeginUpdateRequest にまとめます
- **変更のない claim**：列の値を変更しても `value:` で変換した結果が同じ claim に対応する場合など、claim の値が変わらない属性はスキップします
- **リーストラッキング**: 調整とクリーンアップのために lease_uuid をローカルに保存します
- **即時クリーンアップ**: コミット/ロールバック成功後にリースレコードを削除します
- **エラー処理**：gRPC エラーを作成対象のレコードの Rails バリデーションエラーに変換し、`Cells::TransactionRecord::Error`（`ALREADY_EXISTS` の場合は `AlreadyClaimedError`）を送出してローカルデータベーストランザクションをロールバックします。
  この例外は `save` から呼び出し元に伝播するため、呼び出し元が例外を捕捉した場合にのみバリデーションエラーがユーザーに届きます。claim を持つモデルを保存する呼び出し元は、`Cells::TransactionRecord::Error` を捕捉する必要があります
- **組織**：フィーチャーフラグ `cells_claims_organization_id_in_begin_update` が有効な場合、作成操作ごとに claim を所有する組織の `organization_id` を送信します

### **バックグラウンド調整**

#### **Rails 主導のクリーンアッププロセス**

調整プロセスでは、Rails（ローカル）と Topology Service（リモート）でのリースの状態に基づいて、そのリースの処理を決定します。
作成から `LEASE_STALENESS_THRESHOLD` を超えたリースは古いとみなします。

| ローカル / リモート | アクティブ | 古い | 存在しない |
|----------------|--------|-------|---------|
| **アクティブ** | 何もしない | 何もしない | 何もしない |
| **古い** | コミット | コミット | ローカルのリースを削除 |
| **存在しない** | 何もしない | ロールバック | 無視 |

```ruby
# Condensed version of Cells::Leases::ReconciliationService
class ReconciliationService
  LEASE_STALENESS_THRESHOLD = 5.minutes         # Consider lease stale if older than threshold
  LIMIT = 100                                   # Number of leases per page
  ORPHANED_LEASE_CLEANUP_THRESHOLD = 1.hour     # Delete local leases without TS counterparts if older than threshold
  LEASE_LIST_WINDOW = 2.hours                   # Regular runs only list leases created within this window

  # full_scan: false lists leases created within LEASE_LIST_WINDOW, which is cheap.
  # full_scan: true lists every lease, and is the only mode that can clean up orphaned
  # local leases, because it needs a complete view of what exists on TS.
  # Cells::LostTransactionRecoveryWorker runs every minute, with a full scan once an hour.
  def execute(full_scan: false)
    reconcile_leases(full_scan: full_scan)
    cleanup_orphaned_leases if full_scan
  end

  def reconcile_leases(full_scan:)
    cursor = nil
    created_after = full_scan ? nil : LEASE_LIST_WINDOW.ago

    loop do
      # Get leases from Topology Service with cursor-based pagination
      response = claim_service.list_leases(cursor: cursor, limit: LIMIT, created_after: created_after)
      ts_leases = response.leases
      break if ts_leases.empty?

      @ts_lease_uuids.merge(ts_leases.map { |lease| lease.uuid.value })

      rails_leases = Cells::OutstandingLease.by_uuid(ts_leases.map { |lease| lease.uuid.value }).index_by(&:uuid)
      ts_only_leases = ts_leases.reject { |lease| rails_leases.include?(lease.uuid.value) }
      stale_before = LEASE_STALENESS_THRESHOLD.ago

      # Stale leases that exist locally: the local transaction was committed, commit the lease
      rails_leases.each_value.select { |lease| lease.created_at < stale_before }.each do |lease|
        claim_service.commit_update(lease.uuid)
        lease.delete
      end

      # Stale leases that are missing locally: the local transaction was lost, rollback the lease
      ts_only_leases.select { |lease| lease.created_at.to_time < stale_before }.each do |lease|
        claim_service.rollback_update(lease.uuid.value)
      end

      # Update cursor for next iteration
      cursor = response.next
      break if cursor.blank?  # No more pages
    end
  end

  # Exception case: leases missing from TS but present locally
  # This might happen during "Scenario 5A: Failed to Delete Local Lease Record"
  def cleanup_orphaned_leases
    Cells::OutstandingLease.created_before(ORPHANED_LEASE_CLEANUP_THRESHOLD.ago).each_batch(of: LIMIT) do |batch|
      orphaned_leases = batch.reject { |lease| @ts_lease_uuids.include?(lease.uuid) }
      Cells::OutstandingLease.delete(orphaned_leases.map(&:uuid))
    end
  end
end
```

#### **調整の原則**

- **主なクリーンアップ**: Rails は未処理リースのクリーンアップに責任があります
- **カーソルベースのページネーション**: 無限ループなしにすべてのリースを反復することを保証します
- **取得期間の限定**：通常の実行では最近作成されたリースのみを一覧取得するため、Cloud Spanner は大量に蓄積した削除済みリースを読み飛ばせます。古いリースは 1 時間ごとの全件スキャンで取りこぼしを防ぎます
- **安全な反復実行**：すでに処理が完了したリースに対する Topology Service の CommitUpdate/RollbackUpdate 操作は何も変更しません
- **経過時間に基づくクリーンアップ**：しきい値より前に作成されたリースを古いとみなします（ローカルでの判定）。処理中のリクエストに干渉しないよう、コミットとロールバックはいずれもしきい値を超えるまで待ちます
- **エラーの分離**：あるリースのコミットやロールバックが失敗した場合は、その失敗を報告し、他のリースの処理を続行します
- **例外処理**: 対応する TS リースのないローカルリースはシステムの問題を示します
- **即時クリーンアップ**: リースはすぐに削除されます

## Topology Service データ検証

### **概要**

データ検証プロセスは、Topology Service が管理するグローバルな claim の状態と、各 Cell のローカルデータベースのレコードとの整合性を確保します。各 Cell がこのプロセスを定期的に起動し、不一致を検出して解消します。また、属性が新たに claim の対象になったときは、同じプロセスで既存レコードの claim をバックフィルします。

```mermaid
flowchart TD
    A[Scheduled Verification] --> B[For Each Model Class]
    B --> C[Fetch Next Batch of Local Records]
    C --> D[List Claims from TS for the Same ID Range]
    D --> E[Compare with Local Records]
    E --> F[Identify Discrepancies]
    F --> G[Filter Recent Records]
    G --> H[Execute Corrections]
    H --> I[Next Range]
    I --> J{More Local Records?}
    J -->|Yes| C
    J -->|No| K[Next Model]
    K --> B
    K -->|Done| L[End]

    style A fill:#e1f5fe
    style L fill:#e8f5e8
    style G fill:#fff3e0
    style H fill:#fff3e0
```

### **コア検証プロセス**

システムはモデルのローカルレコードを主キー順に、1000 件ずつのバッチで処理します。バッチごとに同じ ID 範囲の claim を TS から取得し、ハッシュを使ってローカルレコードと効率よく照合します。検出する不一致は、TS に claim がない、claim の値やメタデータが異なる、TS に余分な claim がある、の 3 種類です。一時的な変更を修正してしまわないよう、直近 1 時間に変更されたレコードはスキップします。

モデルの検証は次のように行います。

- 同時に 1 つのワーカーだけがモデルを検証するように、排他的なリースのもとで実行します。
- 1 回の実行時間の上限は 4 分 30 秒です。ワーカーはバッチごとに最後に処理した ID を Redis に保存し、その ID から再開するように自分自身を再びキューに入れます。
- 有効な属性のみを処理します。無効なフィーチャーフラグで制御されている属性には、バックフィルも修正も行いません。
- 想定どおりに欠落した `organization_id` をバックフィルする場合を除き、各不一致をエラートラッキングに報告します。

### 高レベルの擬似コード

```ruby
# Condensed version of Cells::Claims::VerificationService

# Configuration
LIMIT = 1000
RECENTLY_CHANGED_THRESHOLD = 1.hour  # Skip recent records to avoid race conditions
MAX_RECORDS_PER_CHUNK = 2000         # Maximum number of creates and destroys per BeginUpdate

# Main verification process - runs for each claimable model
def verify_claims_for_model(model, start_id)
    loop do
        # Fetch next batch from Rails, limited to the records in `cells_claims_scope`
        local_records = model.cells_claims_scope.where("id > ?", start_id).order(:id).limit(LIMIT)
        break if local_records.empty?

        # Use max ID from the Rails batch to bound the TS query
        last_id = local_records.last.id

        # Fetch TS records in the same ID range
        ts_records = list_ts_records(model, start_id, last_id)

        # Build lookup maps for O(1) comparison
        # Skip recent Rails records to avoid interfering with in-flight transactions
        # Both maps are keyed by the serialized primary key, as stored in TS
        local_by_id = local_records.reject { |r| recently_changed?(r) }.index_by { |r| to_bytes(r.id) }
        # A Rails record can have many claims in TS, one for each claimed attribute
        ts_by_id = ts_records.group_by { |r| r.metadata.source.rails_primary_key_id }

        creates = []
        destroys = []

        local_by_id.each do |id, local_record|
            matched_ts_records = ts_by_id.delete(id)

            if matched_ts_records.nil?
                # Missing in TS - backfill, or shouldn't happen during normal operation
                creates.concat(local_record.cells_claims_metadata)
                next
            end

            # Skip recent TS records for the same reason
            next if matched_ts_records.any? { |r| recently_changed?(r) }

            ts_by_claim_type = matched_ts_records.index_by { |r| r.metadata.claim.claim }

            local_record.cells_claims_metadata.each do |local_meta|
                ts_record = ts_by_claim_type.delete(claim_type_of(local_meta))

                if ts_record.nil?
                    # Attribute missing in TS
                    creates << local_meta
                elsif !metadata_in_sync?(local_meta, ts_record.metadata)
                    # Data mismatch - Rails is authoritative
                    destroys << ts_record.metadata
                    creates << local_meta
                end
            end

            # Claims in TS for attributes that are not claimed (anymore) by the local record
            destroys.concat(ts_by_claim_type.values.map(&:metadata))
        end

        # Orphans in TS (no local record, or the local record is outside of `cells_claims_scope`) - need cleanup
        # The claims of recent Rails records are also still in this map, as those records were
        # removed from `local_by_id` above. Only the age of the TS claim protects them here
        ts_by_id.each_value do |orphaned_ts_records|
            orphaned_ts_records.each do |r|
                destroys << r.metadata unless recently_changed?(r)
            end
        end

        # Process discrepancies using BeginUpdate/CommitUpdate pattern
        commit_changes(creates: creates, destroys: destroys)

        # Persist progress, to continue from here in the next run
        save_last_processed_id(last_id)
        break if over_time?

        # Move to next range
        start_id = last_id
    end
end


# Fetches all TS records of the model in the (start_id, end_id] range
def list_ts_records(model, start_id, end_id)
    records = []
    source_id_gt = to_bytes(start_id)

    loop do
        response = TS.ListRecords(
            cell_id: current_cell_id,
            source_type: model.cells_claims_source_type,
            claim_types: enabled_claim_types(model),
            source_id_gt: source_id_gt,
            source_id_lte: to_bytes(end_id)
        )

        records.concat(response.records)

        # TS limits the number of records and the size of a response
        break unless response.truncated

        source_id_gt = response.records.last.metadata.source.rails_primary_key_id
    end

    records
end


# Helper: Checking updated_at covers both recently created and recently updated records
def recently_changed?(record)
    record.updated_at > (Time.current - RECENTLY_CHANGED_THRESHOLD)
end


# Helper: BeginUpdate followed by immediate CommitUpdate
# Used by verification and bulk claiming since there are no local DB changes to coordinate
# Creates and destroys are split into chunks to fit the gRPC message size and deadline.
# The chunks are filled with the creates first, so the destroy and the create of a changed
# claim can be in different chunks. The later destroy then removes the claim again
def commit_changes(creates: [], destroys: [])
    chunk_records(creates, destroys).each do |create_chunk, destroy_chunk|
        response = TS.BeginUpdate(
            cell_id: current_cell_id,
            create_records: create_chunk,
            destroy_records: destroy_chunk
        )

        TS.CommitUpdate(
            cell_id: current_cell_id,
            lease_uuid: response.lease_uuid
        )
    end
end
```

### **主要な動作**

- **範囲に基づく処理**：Rails はローカルレコードを ID の範囲ごとに処理し、TS はソース ID がまったく同じ範囲にある claim を返します
- **ローカルレコードによる範囲の制限**：範囲はローカルレコードによって決まります。ローカルの最大 ID を超えるソース ID を持つ TS の claim は、どの範囲にも含まれません
- **ハッシュを使った照合**：ソース ID と claim の種類を使い O(1) で検索し、処理済みの claim は delete() で取り除きます
- **3 方向比較**: 欠落（ローカルのみ）、異なる（両方存在、データが異なる）、余分（TS のみ）
- **最近のレコードの保護**：一時的な競合を避けるため、しきい値の期間内に変更されたレコードをスキップします
- **バッチ修正**：すべての修正に BeginUpdate/CommitUpdate パターンを使います。バッチ内の修正を複数のまとまりに分け、それぞれを個別の `BeginUpdate()` で送信します。変更された claim は削除して作成し直します。両操作が同じまとまりに含まれていれば、Topology Service はその場で claim を更新します。別々に送信すると、後から実行される削除操作で claim が消え、次回の実行まで復元されません。[gitlab-org/gitlab!281615](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281615)はこれを防ぐための提案です
- **再開可能**：最後に処理した ID を永続化するため、次回は最初からやり直さずに、その続きから処理できます

### **最近のレコード保護**

検証システムは一時的な変更を修正することを防ぎます。

- **しきい値**：`RECENTLY_CHANGED_THRESHOLD = 1.hour`
- **ローカルレコードの保護**：`updated_at` がしきい値の期間内にあるローカルレコードを比較対象から除外します。そのレコードの claim は作成も変更もしません
- **claim の比較時の保護**：対象レコードの TS の claim が 1 つでも最近変更されていれば、修正をスキップします
- **余分な Claim 保護**: 最近の TS claim を削除からフィルタリング

ローカルレコードの保護は、最近変更されたローカルレコードに対応する TS の既存の claim には及びません。そのレコードは比較対象から除外されるため、対応する TS の claim は余分な claim として扱われ、余分な claim に対する保護のみが適用されます。
たとえば claim の対象外の列が最近更新された場合、ローカルレコードがまだ存在していても、しきい値の期間内に変更されていない TS の claim は削除されます。
ローカルレコードが最近のものとみなされなくなれば、その後の検証で claim を再び作成します。

**利点:**

- **一時的な変更の処理**: まだ伝播中のレコードの修正を防ぎます
- **競合状態の防止**: 進行中の操作への干渉を避けます
- **運用上の安全性**: 正当な新しいデータを修正するリスクを減らします

### **Topology Service**

#### **Cloud Spanner スキーマ**

本番環境では Cloud Spanner を使用します。Topology Service は同じストアを PostgreSQL にも実装しており、ローカル開発ではこちらを使用します。

```sql
-- Outstanding leases table
-- This table is insert/delete-only: rows are never updated
CREATE TABLE claim_leases (
  uuid STRING(36) NOT NULL,                        -- UUID of the lease
  created_at TIMESTAMP NOT NULL DEFAULT (CURRENT_TIMESTAMP()),
  updated_at TIMESTAMP NOT NULL DEFAULT (CURRENT_TIMESTAMP()),
  creator_id STRING(128) NOT NULL,                 -- Creator (cell) ID that owns the lease, in the `cell/<id>` format
) PRIMARY KEY (uuid); -- used to quickly fetch the correct lease_uuid during commitUpdate

-- Indexes to list the leases of a cell
CREATE INDEX idx_claim_leases_creator_id_created_at_uuid
ON claim_leases(creator_id, created_at, uuid) STORING (updated_at); -- used by ListLeases with `created_after`

CREATE INDEX idx_claim_leases_creator_id_uuid
ON claim_leases(creator_id, uuid) STORING (created_at, updated_at); -- used by ListLeases without `created_after`

-- Home cell of each organization, recorded when the organization makes its first claim
CREATE TABLE organizations (
  organization_id INT64 NOT NULL,
  cell_id INT64 NOT NULL,
) PRIMARY KEY (organization_id);

-- Claims table with integrated lease tracking
CREATE TABLE claims (
  uuid STRING(36) NOT NULL,                        -- UUID for internal tracking
  bucket_type INT64 NOT NULL,                      -- Type of claim (maps to protobuf ClaimType enum)
  source_type INT64 NOT NULL,                      -- Database source type (maps to protobuf Source.Type enum)
  subject_type INT64 NOT NULL,                     -- Type of subject (maps to protobuf Subject.Type enum)
  status INT64 NOT NULL DEFAULT (0),               -- 0: 'UNSPECIFIED', 1: 'ACTIVE', 2: 'LEASE_CREATING', 3: 'LEASE_DESTROYING'
  lease_uuid STRING(36),                           -- NULL for committed records, UUID for leased records
  created_at TIMESTAMP NOT NULL DEFAULT (CURRENT_TIMESTAMP()),
  updated_at TIMESTAMP NOT NULL DEFAULT (CURRENT_TIMESTAMP()),
  bucket_value STRING(MAX) NOT NULL,               -- The actual value being claimed, as sent by the cell
  source_id BYTES(16) NOT NULL,                    -- Record ID in the source table (big-endian integer or UUID)
  subject_id STRING(128) NOT NULL,                 -- Subject identifier
  creator_id STRING(128) NOT NULL,                 -- Creator (cell) ID that created this claim
  bucket_value_normalized BYTES(10240) NOT NULL,   -- The canonical form of the value, used for uniqueness
  organization_id INT64,                           -- Organization that owns the claim (optional)
  CONSTRAINT fk_claims_lease_uuid FOREIGN KEY (lease_uuid) REFERENCES claim_leases(uuid) ON DELETE NO ACTION,
) PRIMARY KEY (uuid);

-- Unique index for claim uniqueness (primary constraint for claim conflicts)
CREATE UNIQUE INDEX idx_claims_bucket_value_normalized
ON claims(bucket_type, bucket_value_normalized)
STORING (creator_id); -- used for claim uniqueness and storing creator_id for faster classification

-- Index for lease operations
CREATE NULL_FILTERED INDEX idx_claims_lease_uuid
ON claims(lease_uuid); -- used to quickly update the claims in the `commitUpdate`

-- Index for the Data Verification Process
CREATE INDEX idx_claims_on_source_type_creator_id_bucket_type_source_id
ON claims(source_type, creator_id, bucket_type, source_id); -- used by ListRecords

CREATE NULL_FILTERED INDEX idx_claims_organization_id
ON claims(organization_id);

-- CRITICAL CONSTRAINTS:
-- 1. Objects with lease_uuid != NULL cannot be claimed by other operations
-- 2. Only the cell that created a claim (creator_id) can destroy it
-- These constraints prevent concurrent operations and unauthorized access
```

一意性は正規化後の値に対して保証します。たとえば、ユーザー名 `exampleUser` と `EXAMPLEUSER` は正規化すると同じ値になるため、同時には存在できません。
検証と正規化の方法（文字列の小文字化、ビッグエンディアン整数への変換、SHA-256 ハッシュ化、文字列をそのまま使用）は、claim の種類ごとに定義します。詳細は [claim の検証と正規化](https://gitlab.com/gitlab-org/cells/topology-service/-/blob/main/docs/claims.md)を参照してください。

#### **Protobuf 定義**

以下は [`proto/types/v1/claim.proto`](https://gitlab.com/gitlab-org/cells/topology-service/-/blob/main/proto/types/v1/claim.proto)、
[`proto/claims/v1/messages.proto`](https://gitlab.com/gitlab-org/cells/topology-service/-/blob/main/proto/claims/v1/messages.proto)、
[`proto/claims/v1/service.proto`](https://gitlab.com/gitlab-org/cells/topology-service/-/blob/main/proto/claims/v1/service.proto)の定義を簡略化したものです。

```protobuf
syntax = "proto3";

// proto/types/v1/claim.proto
package gitlab.cells.topology_service.types.v1;

// Claims are split into namespaces. A claimed value is guaranteed
// to be unique across all cells within a namespace.
message Claim {
  // Each field represents a claim namespace, and the value in that namespace.
  oneof claim {
    string route = 1;
    string organization_path = 2;
    string redirect_route = 3;
    string username = 4;
    string email = 5;
    int64 project_id = 6;
    int64 namespace_id = 7;
    // ... one field for each claim type
  }
}

// The integer values match the field numbers of the Claim message.
enum ClaimType {
  CLAIM_TYPE_UNSPECIFIED = 0;
  CLAIM_TYPE_ROUTE = 1;
  CLAIM_TYPE_ORGANIZATION_PATH = 2;
  CLAIM_TYPE_REDIRECT_ROUTE = 3;
  CLAIM_TYPE_USERNAME = 4;
  CLAIM_TYPE_EMAIL = 5;
  CLAIM_TYPE_PROJECT_ID = 6;
  CLAIM_TYPE_NAMESPACE_ID = 7;
  // ... one value for each claim type
}

// proto/claims/v1/messages.proto
package gitlab.cells.topology_service.claims.v1;

// Core message definitions
message Subject {
  enum Type {
    UNSPECIFIED = 0;
    ORGANIZATION = 1;
    NAMESPACE = 2;
    PROJECT = 3;
    USER = 4;
  }

  Type type = 1;
  int64 id = 2;
}

message Source {
  enum Type {
    UNSPECIFIED = 0;
    RAILS_TABLE_USERS = 1;
    RAILS_TABLE_EMAILS = 2;
    RAILS_TABLE_ROUTES = 3;
    RAILS_TABLE_PROJECTS = 4;
    RAILS_TABLE_NAMESPACES = 5;
    RAILS_TABLE_ORGANIZATIONS = 6;
    RAILS_TABLE_REDIRECT_ROUTES = 7;
    // ... one value for each Rails table with claims
  }

  Type type = 1;
  bytes rails_primary_key_id = 2;
}

message Metadata {
  Subject subject = 2;
  Source source = 3;
  // claim is the claimed resource this metadata describes.
  types.v1.Claim claim = 5;
  // organization_id is the organization that owns the claim. Optional:
  // absent or 0 stores NULL, and an update in place never clears an existing value.
  // Ignored on BeginUpdateRequest.destroy_records.
  int64 organization_id = 6;
}

message Record {
  enum Status {
    UNSPECIFIED = 0;
    ACTIVE = 1;
    LEASE_CREATING = 2;
    LEASE_DESTROYING = 3;
  }
  types.v1.UUID uuid = 1;
  Metadata metadata = 2;
  int64 cell_id = 3;
  Status status = 4;
  optional types.v1.UUID lease_uuid = 5;
  google.protobuf.Timestamp created_at = 6;
  google.protobuf.Timestamp updated_at = 7;
}

message LeaseRecord {
  types.v1.UUID uuid = 1;
  google.protobuf.Timestamp created_at = 2;
  google.protobuf.Timestamp updated_at = 3;
}

// proto/claims/v1/service.proto
// Service request/response messages
message GetRecordRequest {
  types.v1.Claim claim = 2;
}

message GetRecordResponse {
  Record record = 1;
  optional CellInfo cell_info = 2;
}

message BeginUpdateRequest {
  repeated Metadata create_records = 1;
  repeated Metadata destroy_records = 2;
  int64 cell_id = 3;
}

message BeginUpdateResponse {
  int64 cell_id = 1;
  types.v1.UUID lease_uuid = 2;
}

message CommitUpdateRequest {
  int64 cell_id = 1;
  types.v1.UUID lease_uuid = 2;
}

message CommitUpdateResponse {}

message RollbackUpdateRequest {
  int64 cell_id = 1;
  types.v1.UUID lease_uuid = 2;
}

message RollbackUpdateResponse {}

message ListLeasesRequest {
  int64 cell_id = 1;
  optional google.protobuf.Any next = 2;
  optional int32 limit = 3;
  // When set, only return leases with created_at >= created_after.
  // Keep it fixed for the whole pagination sequence and page with `next`.
  optional google.protobuf.Timestamp created_after = 4;
}

message ListLeasesResponse {
  repeated LeaseRecord leases = 1;
  optional google.protobuf.Any next = 2;
}

message ListRecordsRequest {
  int64 cell_id = 1;
  Source.Type source_type = 2;
  bytes source_id_gt = 4;
  bytes source_id_lte = 5;
  repeated types.v1.ClaimType claim_types = 6;
}

message ListRecordsResponse {
  repeated Record records = 1;
  // The response was cut short. Request again with source_id_gt set to the last returned source ID.
  bool truncated = 2;
}

// Service definition
// The requests of a cell are only allowed when `cell_id` matches the cell ID of the mTLS certificate.
// GetRecord is only allowed with an administrative mTLS certificate.
service ClaimService {
  rpc GetRecord(GetRecordRequest) returns (GetRecordResponse);
  rpc BeginUpdate(BeginUpdateRequest) returns (BeginUpdateResponse);
  rpc CommitUpdate(CommitUpdateRequest) returns (CommitUpdateResponse);
  rpc RollbackUpdate(RollbackUpdateRequest) returns (RollbackUpdateResponse);
  rpc ListLeases(ListLeasesRequest) returns (ListLeasesResponse);
  rpc ListRecords(ListRecordsRequest) returns (ListRecordsResponse);
}
```

#### **gRPC API の動作**

- **BeginUpdate()**: バッチ操作のためにアトミックにリースを取得し、排他性制約を強制します
  - **検証**：作成対象の claim を検証・正規化し、作成操作と同じ claim を参照する削除操作を取り除きます
  - **作成処理**：システムに存在しない claim は新たに挿入し、リクエスト元の Cell がすでに所有する claim はその場で更新します
  - **破棄処理**: リクエストする Cell が所有する既存の claim を更新します
  - **エラー**：作成が競合した場合は `ALREADY_EXISTS`、削除が競合した場合は `FAILED_PRECONDITION`、claim が欠落している場合やサポート対象外の場合は `INVALID_ARGUMENT`、claim の値の形式が無効な場合は固有のステータスコードを持たないエラー（`UNKNOWN`）を返します
- **CommitUpdate()**：claim を確定し（削除対象を削除し、作成対象の lease_uuid をクリア）、リースを削除します。リースが存在しない場合は `NOT_FOUND` を返します
- **RollbackUpdate()**：claim を元に戻し（作成対象を削除し、削除対象の lease_uuid をクリア）、リースを削除します。リースが存在しない場合は `NOT_FOUND` を返します
- **ListLeases()**：カーソルベースのページネーションで調整対象のリースを取得します（1 ページあたりデフォルト 100 件、最大 1000 件）。指定した時刻より後に作成されたリースに限定することもできます
- **ListRecords()**：検証のため、ソーステーブルとソース ID の範囲を指定して、最大 5 種類の claim を取得します。レスポンスは各種類につき 1000 レコードまでで、全体で約 9.5 MiB に達しても打ち切られます
- **GetRecord()**：管理用に、単一の claim と、それを所有する Cell を取得します

## アンハッピーパスワークフロー

### **障害ポイント 1: プリフライト検証の失敗**

**シナリオ**: リース取得前のモデル検証の失敗

```mermaid
sequenceDiagram
    participant User
    participant Rails

    User->>Rails: Save invalid model
    Rails->>Rails: Validate model
    Note over Rails: Validation fails
    Rails-->>User: Validation error
```

**リカバリ**: リカバリは不要 - リソースは取得されておらず、ユーザーに検証エラーが表示されます

---

### **障害ポイント 2: リース取得の失敗**

#### **シナリオ 2A: Topology Service の競合 - 永続的な Claim**

```mermaid
sequenceDiagram
    participant User
    participant Rails as Rails App
    participant RailsDB as Rails DB (PostgreSQL)
    participant TopologyService as Topology Service (Go)
    participant CloudSpanner as Cloud Spanner

    User->>Rails: Save Model with conflicting claim
    Rails->>RailsDB: BEGIN Transaction
    Rails->>RailsDB: Save model changes
    Rails->>Rails: Generate claims
    Rails->>TopologyService: BeginUpdate(creates, destroys)

    TopologyService->>TopologyService: Validate and normalize claims
    TopologyService->>CloudSpanner: BEGIN Transaction
    TopologyService->>CloudSpanner: Insert lease in claim_leases
    TopologyService->>CloudSpanner: Try to INSERT claim (create) or UPDATE claim (destroy)
    Note over CloudSpanner: Unique index conflict OR conditional update fails
    Note over CloudSpanner: Object owned by another cell OR has active lease (lease_uuid != NULL)
    CloudSpanner-->>TopologyService: Conflict detected
    TopologyService->>CloudSpanner: Transaction rolled back

    TopologyService-->>Rails: gRPC Error (AlreadyExists/FailedPrecondition)
    Rails->>Rails: Add validation error to model
    Rails->>RailsDB: ROLLBACK Transaction
    Rails-->>User: Save failed: "Username has already been taken"
```

**異なる競合タイプ:**

1. **永続的な競合**：作成対象のオブジェクトを別の Cell が永続的に所有している → `ALREADY_EXISTS`、「すでに使用されています」
2. **一時的な競合**：作成対象のオブジェクトを別の操作が一時的にリースしている → `ALREADY_EXISTS`、「すでに使用されています」。別の操作がロールバックされると、同じリクエストが成功します
3. **削除の競合**：削除対象のオブジェクトを別の操作がリースしている、または別の Cell が所有している → `FAILED_PRECONDITION`、「リクエストの処理中にエラーが発生しました」
4. **無効な claim**：作成対象のオブジェクトの形式が無効 → エラー（`UNKNOWN`）、「リクエストの処理中にエラーが発生しました」

メッセージはバッチが作成するレコードに追加されます。削除の競合が発生した場合など、claim の削除のみを行うバッチでは、バリデーションメッセージを付けずに `Cells::TransactionRecord::Error` を送出します。

Topology Service がエラーメッセージに含める競合した claim の数には上限があり、詳細はログに記録します。

**リカバリ**：復旧操作は不要です。ローカルデータベーストランザクションはロールバックされ、ユーザーには対応するエラーメッセージが表示されます。

#### **シナリオ 2B: 実行中のネットワーク障害**

```mermaid
sequenceDiagram
    participant User
    participant Rails
    participant TopologyService

    User->>Rails: Save Models

    alt Deadline exceeded
        Rails->>TopologyService: BeginUpdate(creates, destroys)
        Note over Rails,TopologyService: No response within the deadline (DEADLINE_EXCEEDED)
        Rails->>Rails: ROLLBACK local transaction
        Rails-->>User: "Request timed out. Please try again."
    else Topology Service unavailable
        Rails->>TopologyService: BeginUpdate(creates, destroys)
        Note over Rails,TopologyService: Connection lost or refused (UNAVAILABLE)
        Rails->>Rails: ROLLBACK local transaction
        Rails-->>User: "An error occurred while processing your request"
    else Circuit breaker rejects the request
        Note over Rails: Limit of concurrent requests reached (RESOURCE_EXHAUSTED)
        Note over Rails: Request is not sent to Topology Service
        Rails->>Rails: ROLLBACK local transaction
        Rails-->>User: "An error occurred while processing your request"
    end

    Note over User,Rails: The messages only exist when the batch contains creates
```

このシナリオで「リクエストがタイムアウトしました。再試行してください。」とユーザーに通知するのは、タイムアウトした場合のみです。Topology Service が利用できない場合とリクエストが拒否された場合には、汎用のエラーメッセージを表示します。
シナリオ 2A と同様に、claim の削除のみを行うバッチはバリデーションメッセージを付けずに `Cells::TransactionRecord::Error` を送出します。
サーキットブレーカーがリクエストを拒否するのは制限の適用が有効な場合のみで、拒否されたリクエストがリースを取得することはありません。

**リカバリ**：ローカルデータベーストランザクションをロールバックします。`BeginUpdate()` は冪等ではないため、Rails は再試行しません。タイムアウトしても Topology Service 側で成功したリクエストを再試行すると、Cell 自身の保留中のリースと競合します。
Topology Service がリースを取得していても、そのリースはローカルに存在しないため、古いとみなすしきい値を超えると調整ジョブがロールバックします。それまでは対象の claim がロックされたままになります。

---

### **障害ポイント 3: ローカルデータベーストランザクションの失敗**

#### **シナリオ 3A: Rails データベース制約違反**

リースを取得するのはコミット直前の最後のステップなので、モデル保存時の制約違反は `BeginUpdate()` より前に発生します。この場合はリースを取得しておらず、復旧操作は不要です。

リース取得後も、たとえば `COMMIT` が失敗した場合などは、ローカルデータベーストランザクションが失敗することがあります。

```mermaid
sequenceDiagram
    participant User
    participant Rails as Rails App
    participant RailsDB as Rails DB (PostgreSQL)
    participant TopologyService as Topology Service (Go)
    participant CloudSpanner as Cloud Spanner

    User->>Rails: Save Models
    Rails->>RailsDB: BEGIN Transaction
    Rails->>RailsDB: Save all changes successfully
    Rails->>TopologyService: BeginUpdate(creates, destroys)
    TopologyService->>CloudSpanner: Execute operations successfully
    TopologyService-->>Rails: BeginUpdateResponse(lease_uuid)

    Rails->>RailsDB: Insert lease in cells_outstanding_leases
    Rails->>RailsDB: COMMIT Transaction
    RailsDB-->>Rails: ERROR
    Rails->>RailsDB: ROLLBACK Transaction

    Note over Rails: Cleanup lease - Rails DB failed
    Rails->>TopologyService: RollbackUpdate(lease_uuid)

    TopologyService->>CloudSpanner: BEGIN Transaction
    TopologyService->>CloudSpanner: UPDATE claims SET lease_uuid=NULL, status='ACTIVE'<br/>WHERE status='LEASE_DESTROYING' AND lease_uuid=@lease_uuid
    TopologyService->>CloudSpanner: DELETE FROM claims WHERE status='LEASE_CREATING' AND lease_uuid=@lease_uuid
    TopologyService->>CloudSpanner: DELETE FROM claim_leases WHERE uuid=@lease_uuid
    TopologyService->>CloudSpanner: COMMIT Transaction

    TopologyService-->>Rails: RollbackUpdateResponse()
    Rails-->>User: Save failed
```

**リカバリ**：リースを自動的にロールバックし、ユーザーにエラーを表示します。
`RollbackUpdate()` が失敗した場合や、Rails がリースをローカルに記録できなかった場合は、シナリオ 3B と同様に調整ジョブがリースをロールバックします。

#### **シナリオ 3B: ローカルトランザクション中のアプリケーションクラッシュ**

```mermaid
sequenceDiagram
    participant User
    participant Rails as Rails App
    participant Reconciliation as Rails Reconciliation Job
    participant RailsDB as Rails DB (PostgreSQL)
    participant TopologyService as Topology Service (Go)
    participant CloudSpanner as Cloud Spanner

    User->>Rails: Save Models
    Rails->>RailsDB: BEGIN Transaction
    Rails->>RailsDB: Save changes
    Rails->>TopologyService: BeginUpdate(creates, destroys)
    TopologyService->>CloudSpanner: Execute operations successfully
    TopologyService-->>Rails: BeginUpdateResponse(lease_uuid)

    Note over Rails: Application crash / Network failure
    Note over Rails: Transaction lost, no commit/rollback

    Note over Reconciliation: Background reconciliation detects issue
    Reconciliation->>TopologyService: ListLeases()
    TopologyService-->>Reconciliation: Returns lease still outstanding
    Reconciliation->>RailsDB: Check if lease exists locally
    RailsDB-->>Reconciliation: Lease NOT found (was never committed)

    Note over Reconciliation: Lease older than LEASE_STALENESS_THRESHOLD
    Reconciliation->>TopologyService: RollbackUpdate(lease_uuid)
    TopologyService->>CloudSpanner: Process rollback operation
    TopologyService->>CloudSpanner: BEGIN Transaction
    TopologyService->>CloudSpanner: UPDATE claims SET lease_uuid=NULL, status='ACTIVE'<br/>WHERE status='LEASE_DESTROYING' AND lease_uuid=@lease_uuid
    TopologyService->>CloudSpanner: DELETE claims WHERE status='LEASE_CREATING' AND lease_uuid=@lease_uuid
    TopologyService->>CloudSpanner: DELETE FROM claim_leases WHERE uuid=@lease_uuid
    TopologyService->>CloudSpanner: COMMIT Transaction
    TopologyService-->>Reconciliation: Success
```

**リカバリ**: バックグラウンド調整が孤立したリースをロールバックします

---

### **障害ポイント 4: リースコミットの失敗**

#### **シナリオ 4A: ローカルトランザクション成功後のコミットの欠落**

```mermaid
sequenceDiagram
    participant User
    participant Rails as Rails App
    participant Reconciliation as Rails Reconciliation Job
    participant RailsDB as Rails DB (PostgreSQL)
    participant TopologyService as Topology Service (Go)
    participant CloudSpanner as Cloud Spanner

    User->>Rails: Save Models
    Rails->>RailsDB: BEGIN Transaction
    Rails->>RailsDB: Save all changes successfully
    Rails->>TopologyService: BeginUpdate(creates, destroys)
    TopologyService->>CloudSpanner: Execute operations successfully
    TopologyService-->>Rails: BeginUpdateResponse(lease_uuid)

    Rails->>RailsDB: Insert lease in cells_outstanding_leases
    Rails->>RailsDB: COMMIT Transaction

    Note over Rails: Network failure / Application crash
    Note over Rails: CommitUpdate() call to TS never made

    Note over Reconciliation: Background reconciliation detects issue
    Reconciliation->>TopologyService: ListLeases()
    TopologyService-->>Reconciliation: Returns lease still outstanding
    Reconciliation->>RailsDB: Check if lease exists locally
    RailsDB-->>Reconciliation: Lease found (should be committed)

    Note over Reconciliation: Local lease older than LEASE_STALENESS_THRESHOLD
    Reconciliation->>TopologyService: CommitUpdate(lease_uuid)
    TopologyService->>CloudSpanner: Process commit operation
    TopologyService-->>Reconciliation: Success
    Reconciliation->>RailsDB: DELETE FROM cells_outstanding_leases WHERE uuid=@lease_uuid
```

**リカバリ**: バックグラウンド調整がリースをコミットします

#### **シナリオ 4B: コミット中の Topology Service 利用不可**

```mermaid
sequenceDiagram
    participant Rails
    participant TopologyService

    Note over Rails: Local transaction committed
    Rails->>TopologyService: CommitUpdate(lease_uuid)
    Note over TopologyService: Service unavailable
    TopologyService-->>Rails: ServiceUnavailable error
    Rails->>Rails: Retry operation.
```

**リカバリ**：操作を 1 回再試行します。それでも失敗した場合はユーザーのリクエストを失敗させずにエラートラッキングに報告し、後で調整ジョブが処理します。

---

### **障害ポイント 5: クリーンアップの失敗**

#### **シナリオ 5A: ローカルリースレコードの削除失敗**

```mermaid
sequenceDiagram
    participant Rails
    participant Reconciliation as Rails Reconciliation
    participant RailsDB

    Note over Rails: Commit successful
    Rails->>RailsDB: DELETE lease record
    Note over RailsDB: Delete fails
    RailsDB-->>Rails: ERROR

    Note over Reconciliation: Hourly full scan finds orphaned record
    Reconciliation->>RailsDB: DELETE stale lease records
```

**リカバリ**：バックグラウンド調整の 1 時間ごとの全件スキャンで、作成から 1 時間を超え、かつ Topology Service に存在しないローカルのリースレコードを削除します

## 高度な動作

### **リース排他性と並行制御**

```text
Cell A: BeginUpdate(create email@example.com) → Lease acquired
Cell B: BeginUpdate(create email@example.com) → REJECTED until Cell A rollbacks
```

**動作**: アクティブなリースを持つオブジェクトは claim できません。

- **作成**：オブジェクトがすでに存在する場合はリースの状態にかかわらず失敗します。ただし、そのオブジェクトがリースされておらず、同じ Cell が所有している場合を除きます
- **破棄**: オブジェクトに `lease_uuid != NULL` がある場合、条件付き更新で失敗します
- **一時的なロック**：リースをコミットまたはロールバックするまで、オブジェクトはロックされたままです
- **自動リリース**: 陳腐化したリースは調整によってクリーンアップされ、オブジェクトが再び利用可能になります
- **キューイングなし**：競合するリクエストは直ちに拒否します。Topology Service はリースの解放を待ちません

**例のシナリオ:**

1. **メール変更の競合**: ユーザーがメールを変更する際、管理者が削除しようとする → 最初の操作が勝ち、2 番目が失敗。ユーザーは後でリトライする必要があります。
2. **ルート転送の競合**: 2 つの操作が同じルートを移動しようとする → 最初が勝ち、2 番目が失敗します
3. **並行作成**: 2 つの Cell が同じユーザー名を作成しようとする → 最初が勝ち、2 番目は永久に失敗します

### **マルチモデル調整**

```text
User + Email + Route changes → Single batch BeginUpdate() → All-or-nothing semantics
```

**例**: メールとルートを持つユーザーを作成する:

1. User モデルがユーザー ID とユーザー名の claim を生成します
2. Email モデルがメール claim を生成します
3. Route モデルがパスの claim を生成します
4. すべての claim を単一の BeginUpdate() 呼び出しで送信します
5. すべてのモデルが単一の Rails トランザクションで保存されます
6. すべての claim が一緒にコミットされます

**理由**: ビジネス操作はしばしば複数のモデルにまたがります - アトミックな調整が必要です

## パフォーマンス特性

### **最適化**

- **バッチ処理**: 単一の RPC 呼び出しで複数の claim
- **効率的なインデックス**: リース操作に最適化された Cloud Spanner インデックス
- **接続の再利用**：プロセスごとに起動時に 1 つの長寿命の gRPC 接続を確立し、キープアライブの ping で接続を維持します
- **バックグラウンド処理**: 非同期クリーンアップがユーザー操作をブロックしません
- **制約ベースの競合**: データベースがアプリケーションロジックなしに一意性を処理します
- **正規化された値**：正規化した値をバイナリ比較して一意性を確認します。SSH キーや GPG キーなどの大きな値は固定長ハッシュで比較し、元の値も保存します
- **ルーティング時の過去時点の読み取り**：分類処理は最大 15 秒前までのデータを許容して claim を読み取るため、最寄りの Cloud Spanner レプリカがリクエストに応答できます

### **スケーラビリティ**

- **Cell の独立性**: 各 Cell は競合まで独立して動作します
- **集中調整**: 競合により他の Cell が変更を行うことを防ぎます - クロス Cell 通信はありません
- **時間制限付きロック**: 陳腐化検出による自動クリーンアップで無期限のブロックを防ぎます
- **水平スケーリング**: Cloud Spanner は claim ボリュームに合わせてスケールします
- **同時実行数の制限**：サーキットブレーカーは Topology Service の応答を同時に待つローカルデータベーストランザクションの数を制限します

## この設計が機能する理由

### **1. 排他的アクセス制御**

- オブジェクトは一度に 1 つの操作のみが変更できます
- 並行変更によるデータの破損を防ぎます
- 排他的アクセスの明確な時間的境界があります

### **2. 適切な並行処理ハンドリング**

- 永続的な競合（重複）はすぐに失敗します
- 一時的な競合（リース）はリトライできます
- 値がすでに使用されている場合はユーザーに知らせます

### **3. 分散トランザクションなしの一貫性**

- 2PC（Two-Phase Commit）の代わりにリースを使用 - 分散ロックのモデルを使用します
- 分散トランザクションより単純な障害モード
- 陳腐化ベースのクリーンアップによる障害からの時間制限付きリカバリ
- **2PC 不要**: 各 Cell は自身のローカル状態を独立して管理し、Topology Service にデータをプッシュします

### **4. 運用のシンプルさ**

- 明確な障害モードとリカバリ手順
- 標準的なメトリクスとログを通じて観測可能
- 安全に繰り返せる Topology Service の操作を使い、Rails 主導のクリーンアップで自動復旧します
- **即時クリーンアップ**: リースはできるだけ早く削除されます - 長引くリースは例外を示します

### **5. 開発者のエルゴノミクス**

- ActiveRecord との透過的な統合
- 宣言的な設定
- 馴染みのあるトランザクションセマンティクス

### **6. 本番環境の堅牢性**

- ネットワーク分断を適切に処理します
- Cell クラッシュからの自動リカバリ
- 包括的なエラーハンドリングとリトライロジック

### **7. 包括的な検証**

- 欠落、余分、異なる claim を検出して修正します
- 範囲に基づく処理により、大規模なデータセットを効率的に扱います
- 最近のレコード保護が進行中の操作への干渉を防ぎます
- 最適なパフォーマンスのためのハッシュベースの照合
- データの移行は検証の不可欠な部分です

## オープン質問と考慮事項

当初の設計で挙がった疑問の一部は、実装を通じて答えが出ました。以下に該当する質問とその回答を記載します。

### **パフォーマンスの考慮事項**

- **バッチサイズの上限**：パフォーマンスとトランザクションサイズのバランスを取るには、1 バッチあたりの claim を最大いくつにすべきですか？
  データ検証プロセスと claim の一括処理では、バッチを最大 2000 レコードに制限し、gRPC メッセージサイズも 10 MB を上限とします。ローカルデータベーストランザクションのバッチには上限がありません。
- **リース期間**：処理中のトランザクションを考慮すると、リースを古いとみなす適切なしきい値はどれくらいですか？
  しきい値は 5 分です。リースはローカルコミットの直前に取得し、リクエストは 0.3 秒でタイムアウトするため、処理中のトランザクションがリースを保持する時間はわずかです。
- **より良いローカルトランザクション検出**: システムはローカルデータベーストランザクションを追跡して Topology Service のリースに添付すべきか？これにより調整プロセスがトランザクションが終了したかどうかを確認できます
- **接続プーリング**：Rails は Topology Service への接続を同時にいくつ維持し、Cell 間でどのように配分すべきですか？
  各 Rails プロセスは長寿命の接続を 1 つ維持します。Cell の同時リクエスト数はサーキットブレーカーで制限します。

### **セキュリティの考慮事項**

- **認証**: Topology Service は相互 TLS の使用でセキュリティが確保されています
- **認可**：リクエストの正当性を確認するには、リクエストのペイロードの cell_id に加えて別の認可が必要ですか？
  リクエストのペイロードの `cell_id` は mTLS クライアント証明書の Cell ID と一致する必要があります。管理用証明書では、どの Cell の代理としても操作できます。
- **監査証跡**: すべての claim 操作はセキュリティ監査とコンプライアンスのためにログ記録すべきか？
- **レート制限**：操作のレート制限はどの程度ですか？
  Rails はサーキットブレーカーで Cell の同時リクエスト数を制限します。

### **運用上の考慮事項**

- **モニタリング**: どのメトリクスを追跡すべきか - リース経過時間、競合率、調整頻度？
- **アラート**: いつオペレーターに通知すべきか - 陳腐化リースしきい値、調整の失敗、または高い競合率？
- **ディザスタリカバリ**: Topology Service の停止をどのように処理し、リカバリ中のデータの一貫性を確保するか？

### **エッジケース**

- **リースが古くなる際の競合**：ローカルトランザクションの途中でリースが古くなった場合、その操作を許可すべきですか、それとも拒否すべきですか？
  ローカルに存在しない古いリースは調整ジョブがロールバックします。その後、同じリースに対する `CommitUpdate()` は `NOT_FOUND` を返し、データ検証プロセスが claim を修正します。
- **部分的なバッチ失敗**: システムはバッチ操作での部分的な成功をサポートせず、全か無かのセマンティクスのみを維持します
- **並行調整**: 複数の調整プロセスが同時に実行する場合どうするか？異なる調整プロセスが異なる範囲で作業すべきか？
- **作成と削除の競合**：1 つのバッチが同じ claim を作成すると同時に削除しようとするリクエストを、システムはどのように扱うべきですか？
  Topology Service は削除操作を取り除き、作成操作でその claim のリースを取得せずにその場で更新します。検証プロセスはこの動作を利用して claim を修正します。

### **将来の拡張**

- **リース更新**: 長時間実行の操作が陳腐化を防ぐためにリースを更新できるようにすべきか？
- **リースキューイング**: リースが競合する場合、待機中の操作のキューがあるべきか？または、常にユーザーに失敗を提示することで十分か。リース競合は Sidekiq などのバックグラウンドジョブを実行する場合のみリトライ可能にすべきかもしれません。
- **リース優先度**: 特定の操作（管理者 vs. ユーザー）は他より優先度があるべきか？
- **管理コントロール**: エッジケースで発生する障害モードを解決するためにどのような管理 API アクセスが必要か？
- **多層アプローチ**: システムが各自のデータベースを持つ階層化された Topology Service を使用して、上流データベースに claim を送信する多層アプローチをどのように実装すべきか？

### **テスト戦略**

- **カオスエンジニアリング**: さまざまな障害シナリオ（ネットワーク分断、サービスクラッシュ、クロックスキュー）における動作をどのようにテストするか？
- **負荷テスト**: さまざまな競合シナリオでシステムが処理できる最大スループットは何か？
- **一貫性テスト**: すべての障害モードにわたる一貫性をどのように検証するか？
- **統合テスト**: Rails、Topology Service、Cloud Spanner にまたがる完全なフローをどのようにテストするか？

## 追加トピック

### Cell のダウンタイム vs. Cell の廃止

Topology Service はリースをロールバックできません。これにより Cell の情報が古くなる可能性があります。これは他の Cell がダウンタイム Cell によって以前保有されていたレコードを claim する場合に重要です。そのため Topology Service はリースに関する決定を行う権威がないため、いかなる調整プロセスも実装しません。

Cell のダウンタイムの場合、Cell に属する未処理リースを削除するための管理アクションが必要になります。

Cell の廃止はこれとは異なります。すべての情報を移行するため、廃止した Cell の情報は Topology Service に残らない想定です。ただし、廃止に伴い意図的にデータを削除する場合もあります。
名前を再び利用できるようにするため、Topology Service の設定から削除された Cell についても、claim の削除のみを行う `BeginUpdate()` リクエストを受け付けます。このようなリクエストは管理用証明書を使って送信できます。

### 監査とロギング

リースのデータ構造に格納するのは、リースの UUID、作成者、タイムスタンプのみです。リースのペイロードを別途格納することはありません。
リースに属する claim は、その `lease_uuid` を参照する claim であり、各 claim のステータスが保留中の操作を示します。

Cell の調整プロセスにペイロードは不要です。未処理のリースに対するすべての変更をコミットするかロールバックするかは、ローカルデータベースにリースが存在するかどうかで判断できます。

Topology Service は、競合の詳細を含めてリクエストをログに記録します。

### `CommitUpdate()/RollbackUpdate()` 実行時の競合状態

ローカルデータベーストランザクションの終了直後に `CommitUpdate()/RollbackUpdate()` の実行を試みます。ただし、調整プロセスが同じ操作を同時に実行する可能性があります。

調整プロセスは、リクエスト側が操作を実行する時間を確保するため、リースを古いとみなす期間が過ぎてから `Rollback` と `Commit` のいずれも実行します。これにより、同時実行の可能性は大幅に下がります。実際に同時実行が起きても、後から処理する操作ではリースが見つからず、どの claim も変更せずに `NOT_FOUND` を返します。

### グローバルレプリケーションレイテンシの隠蔽

`BeginUpdate()` はルーティングにすぐに効果をもたらします。作成されたオブジェクトはすぐにルーティング可能になります。これは 99.99% のケースを最適化し、ハッピーパスに従い、変更が Cell に固定されることを想定しています。

`BeginUpdate()` がルーティングに影響を与えることで、グローバルレプリケーションレイテンシを隠すことができます。ローカル Cell の変更は Cloud Spanner のレプリケーションラグよりも通常長くかかると予想されます。

これは `BeginUpdate()` と `CommitUpdate()` の間の期間に、`CommitUpdate()` でクリーンアップされる追加のレコードがリソースを指すことを意味します。これは claim の観点からシステムに副作用をもたらすべきではありません。異なるコミット期待を持つ他のデータのバケットが保存される場合、それに応じてモデル化できます。ただし、ルーティング目的では副作用はなく、ユーザー体験を向上させるだけです。

分類処理ではステータスによる claim の絞り込みは行わず、最大 15 秒前までのデータを許容して読み取ります。

理由については、[`BeginUpdate()` の時点で claim をルーティング可能にすることについての議論](https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/14565#note_2628736240)を参照してください。

## 代替アプローチの検討

### **UUID クロスジョインを持つ個別のリーステーブル**

UUID によって claim を参照する個別の `leased` テーブルを作成します。

```sql
CREATE TABLE leased (
  claim_id STRING(36) NOT NULL, -- References claims.claim_id
  lease_uuid STRING(36) NOT NULL,
  status STRING(10) NOT NULL, -- 'LEASE_CREATING', 'LEASE_DESTROYING'
  creator_id STRING(100) NOT NULL,
  created_at TIMESTAMP NOT NULL,
) PRIMARY KEY (claim_id);
```

**利点**:

- **よりクリーンな分離**: 永続的な所有権（claims）と一時的なロッキング（leased）
- **効率的なリースクエリ**: リーステーブルへの直接クエリ
- **複雑なリースメタデータ**: claim テーブルを乱雑にすることなく詳細なリース分析のスペース

**トレードオフ**: 関心事のより良い分離 vs. トランザクション複雑性とパフォーマンスオーバーヘッドの増加

### **個別のリーステーブルの考慮事項**

- **結果整合性**: クロスジョインテーブルに影響するか？
- **JOIN の複雑性**: ほとんどのクエリが claims と leased テーブルの結合を必要とします
- **トランザクションアトミック性**: テーブル間の参照整合性を確保するのがより複雑です
- **競合状態**: テーブル操作間で不整合な状態のリスクが高くなります
- **Cloud Spanner の制限**: 外部キー制約なし、孤立したレコードの可能性
- **構造**: テーブルは claim セマンティクスをモデル化するために claim_type と claim_value を一意インデックスで複製する必要があるか？

### **2 フェーズコミット（2PC）**

Cell 間で従来の分散トランザクションを使用します。

**利点**:

- **実証済みのパターン**: よく理解された分散トランザクションセマンティクス

**考慮事項**:

- **過剰**: 2PC は多くのライターが単一のデータセットに書き込む場合に必要です。Topology Service に保存された情報は設計上、Cell 間で重複していません。Cell は他の Cell の情報を変更する必要がないため、2PC は不要です
- **複雑**: すべての参加者間の調整が必要です
- **コーディネーターの失敗**: すべての参加者をブロックできる単一障害点
- **パフォーマンスオーバーヘッド**: 複数のネットワークラウンドトリップとブロッキングフェーズ
- **運用の複雑性**: 分散トランザクションコーディネーターの管理が必要です
- **リカバリの複雑性**: 失敗したトランザクションには手動介入が必要なことが多い

## ドキュメント

- [AIP-158](https://google.aip.dev/158) - カーソルベースのページネーション実装に関する Google のガイダンス
