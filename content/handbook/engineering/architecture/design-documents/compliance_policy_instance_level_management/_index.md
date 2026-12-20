---
title: "インスタンスレベルのコンプライアンスおよびポリシー管理"
status: ongoing
creation-date: "2025-04-02"
authors: [ "@nrosandich", "@alan" ]
coach: "@darbyfrey"
approvers: [  ]
owning-stage: "~govern::compliance"
participating-stages: []
toc_hide: true
no_list: true
upstream_path: /handbook/engineering/architecture/design-documents/compliance_policy_instance_level_management/
upstream_sha: 0ee1352c26e468fa8032143d735391a793de7086
translated_at: "2026-04-26T10:00:00Z"
translator: claude
stale: false
lastmod: "2025-07-25T15:41:10+12:00"
---


{{< engineering/design-document-header >}}


## はじめに

現在、コンプライアンスフレームワークとセキュリティポリシーはグループレベルで管理されているため、複数のグループにまたがって一貫したコンプライアンスおよびセキュリティ要件を適用する必要がある組織では課題が生じています。このドキュメントでは、指定した Compliance and Security Policy (CSP) グループを用いるアプローチによってインスタンスレベルのコンプライアンスおよびポリシー管理機能を実装する提案アーキテクチャを概説します。これにより、組織はインスタンス全体でコンプライアンスフレームワークとセキュリティポリシーを一元管理し、一貫して適用できるようになります。

製品要件については [Instance Level Compliance and Policy Management](https://gitlab.com/groups/gitlab-org/-/epics/15864) エピックを参照してください。

## 提案

インスタンスレベルにおけるコンプライアンスフレームワークとセキュリティポリシーの一元的な管理主体として、トップレベルグループを 1 つ指定することを提案します。この CSP グループに一元管理されたフレームワークとポリシーを配置し、インスタンス全体の他のグループへ適用します。トップレベルグループのオーナーはこれらのフレームワークをプロジェクトに適用できますが変更はできないため、コンプライアンスとセキュリティの要件を一貫して適用できます。

## 目標

- 一元的な場所から複数のトップレベルグループにわたってコンプライアンスフレームワークとセキュリティポリシーを適用できるようにする。
- コンプライアンスおよびセキュリティの担当者が、組織のプロジェクト全体に共通要件を強制できるようにする。
- コンプライアンスとセキュリティ管理における職務分掌を強化する（例: CSP グループの指定や、そのポリシーを管理できるユーザーの指定を Admin ユーザーのみに許可するなど）。
- グループごとに一元管理用のセキュリティポリシープロジェクト (SPP) へのリンクを管理する要件をなくし、一元的なコンプライアンスおよびポリシー管理のユーザー体験を簡素化する。
- グループ間で一貫したコンプライアンスフレームワークを維持するための複雑なスクリプト作成の必要性を減らす。
- 各トップレベルグループが自グループ内のポリシーを管理できるようにしつつ、全トップレベルグループに対する一元管理ポリシーの強制も両立させる。
- 将来 Organization レベルのスコープ設定が利用可能になった際に、容易に拡張できる設計にする。

## 対象外

- 既存のグループレベルのコンプライアンスフレームワークまたはセキュリティポリシー機能の置き換え。
- このフェーズでの Organization レベル管理の構築（ただし将来の互換性を考慮した設計を目指す）。
- 新しいコンプライアンスフレームワークタイプやセキュリティポリシータイプの作成。
- 基盤となるポリシー評価エンジンの変更。

## 用語集

- **CSP グループ**: Compliance and Security Policy グループ - コンプライアンスとセキュリティポリシーを一元管理するための上位権限を持つ、指定されたトップレベルグループ。
- **フレームワークスコープポリシー**: 特定のコンプライアンスフレームワークを対象とするセキュリティポリシー。
- **インスタンスレベル**: GitLab インスタンス全体に適用される機能。

## 設計概要

### 基本アプローチ

1. インスタンス管理者がトップレベルグループを CSP グループとして指定します。
2. CSP グループ管理者がコンプライアンスフレームワークとセキュリティポリシーを作成します。
3. コンプライアンスフレームワークはインスタンス内の他のすべてのトップレベルグループに自動的に適用されます。
4. セキュリティポリシーはコンプライアンスフレームワークにスコープされます。
5. 任意のグループ内のプロジェクトが CSP グループのフレームワークを使用できます。
6. CSP グループのフレームワークが関連付けられたプロジェクトでパイプラインを実行すると、関連するポリシーが強制されます。

### エンティティ関係図

```mermaid
erDiagram
    Instance ||--o| namespaces : "designates as CSP_Group"

    namespaces ||--o{ projects : "has_many"
    namespaces ||--o{ compliance_management_frameworks : "has_many"
    namespaces ||--o{ compliance_requirements : "has_many"

    projects ||--o| security_orchestration_policy_configurations : "links with"
    namespaces ||--o| security_orchestration_policy_configurations : "links with"
    security_orchestration_policy_configurations ||--|| projects : "stores policies in"
    security_orchestration_policy_configurations ||--o{ security_policies : "contains"

    security_policies ||--|{ compliance_framework_security_policies : "scoped to"
    compliance_framework_security_policies }|--|| compliance_management_frameworks : "scopes"

    compliance_management_frameworks ||--o{ compliance_requirements : "has_many"
    compliance_requirements ||--o{ compliance_requirements_controls : "has_many"

    compliance_management_frameworks ||--o{ compliance_management_frameworks : "is original for"

    compliance_management_frameworks ||--o{ project_compliance_framework_settings : "has_many"
    project_compliance_framework_settings ||--o{ projects : "many_to_many"

    projects ||--o{ project_control_compliance_statuses : "has_many"
    compliance_requirements_controls ||--o{ project_control_compliance_statuses : "has_many"

    projects ||--o{ project_compliance_violations : "has_many"
    compliance_requirements_controls ||--o{ project_compliance_violations : "has_and_belongs_to_many"

    project_control_compliance_statuses ||--o{ audit_events : "generates"

    compliance_requirements ||--o{ security_policy_requirements : "associates with"
    security_policy_requirements |o--o| security_policies : "associates with"
```

## データモデル

### テーブル

**security_policy_settings**

```sql
ALTER TABLE security_policy_settings
ADD COLUMN csp_namespace_id BIGINT REFERENCES namespaces(id);
```

### 変更テーブル

**compliance_framework_security_policies**

```sql
ALTER TABLE compliance_framework_security_policies
ADD COLUMN is_from_csp_group BOOLEAN NOT NULL DEFAULT FALSE;
```

## コアワークフロー

### CSP グループの指定

1. インスタンス管理者が `管理エリア > 設定 > セキュリティとコンプライアンス` に移動します。
2. 管理者が CSP グループとして指定するトップレベルグループを選択します。
3. システムが `security_policy_settings` テーブルにエントリを作成します。
4. UI が CSP グループの特別なインジケーターを表示するように更新されます。
5. CSP グループ指定の作成、変更、削除を追跡するインスタンス監査イベントを生成します。

### コンプライアンスフレームワークの作成

1. CSP グループ管理者が CSP グループ内にコンプライアンスフレームワークを作成します。
2. システムがこのフレームワークを他のすべてのトップレベルグループに自動的に関連付けます。

### セキュリティポリシー管理

1. CSP グループ管理者がポリシープロジェクト (`.gitlab/security-policies/policy.yml`) にセキュリティポリシーを作成します
2. 管理者がポリシーを特定のコンプライアンスフレームワークにスコープします
3. システムが `is_from_csp_group = true` として `compliance_framework_security_policies` にエントリを作成します

CSP グループアプローチは、スキャン実行ポリシー、マージリクエスト承認ポリシー、脆弱性管理ポリシーを含むすべてのセキュリティポリシータイプをサポートします。各ポリシータイプは同じスコープ設定メカニズムに従いますが、設定パラメーターと強制時の動作が異なります。以下に各ポリシータイプの例を示します。

#### スキャン実行ポリシーの例

```yaml
scan_execution_policy:
  name: Block vulnerable dependencies
  description: Vulnerability scanning for dependencies
  enabled: true
  rules:
  - type: pipeline
    branches:
    - release/*
  actions:
  - scan: sast
  policy_scope:
    csp_compliance_frameworks: # CSP compliance framework
      - id: 1
```

#### マージリクエスト承認ポリシーの例

```yaml
merge_request_approval_policy:
  name: Security approval for production code changes
  description: Require security team approval for changes to production code
  enabled: true
  rules:
  - type: merge_request
    branches:
    - main
    - production/*
  approvals_required: 1
  user_approvers:
    - security-team
  policy_scope:
    csp_compliance_frameworks: # CSP compliance framework
      - id: 1
      - id: 3
```

#### 脆弱性管理ポリシーの例

```yaml
vulnerability_management_policy:
  name: Critical vulnerability remediation policy
  description: Sets timelines for addressing critical vulnerabilities
  enabled: true
  rules:
  - type: vulnerability
    severity: critical
  actions:
  - issue_creation:
      due_date: 7 # days
      assignee: vulnerability_author
  policy_scope:
    csp_compliance_frameworks: # CSP compliance framework
      - id: 2
```

各ポリシータイプは、それぞれのワークフローに従って強制されます。

- スキャン実行ポリシーは CI/CD パイプラインの実行中に強制されます
- マージリクエスト承認ポリシーはマージリクエストの作成時および更新時に強制されます
- 脆弱性管理ポリシーは脆弱性が検出されたときにトリガーされます

### プロジェクトへのコンプライアンスフレームワークの割り当て

1. グループオーナーは CSP フレームワークをプロジェクトに割り当てることができます。
2. グループオーナーは新規プロジェクトのデフォルトとして CSP フレームワークを設定できます。
3. システムがフレームワークを参照するエントリを `project_compliance_framework_settings` に作成します。

### CI/CD パイプラインでのポリシーの強制

1. プロジェクトのパイプラインが実行されると、システムは割り当てられているコンプライアンスフレームワークを確認します。
2. システムがそのフレームワークにスコープされたすべてのセキュリティポリシーを取得します。
3. プロジェクトのパイプラインに対してポリシーが強制されます。

### CSP グループ変更管理

#### CSP グループ指定の変更

1. インスタンス管理者が `管理エリア > 設定 > セキュリティとコンプライアンス` に移動します。
2. 管理者が新しい CSP グループとして指定する別のトップレベルグループを選択します。
3. システムが影響範囲の説明を含む確認ダイアログを表示します。
4. 確認後:
   a. システムが `security_policy_settings` テーブルのエントリを更新します。
   b. 旧 CSP グループの既存のフレームワークは表示・適用されなくなります。
   c. 旧 CSP グループの既存のフレームワークはすべて、プロジェクトに表示されなくなります。
   d. 旧 CSP グループにリンクされていたすべてのセキュリティポリシーのリンクが解除されます。
   e. 新しい CSP グループのフレームワークがすべてのトップレベルグループに表示されます。
   f. システムが CSP グループの変更を記録する監査イベントを生成します。
5. UI インジケーターが新しい CSP グループを反映するよう更新されます。

#### CSP グループ指定の削除

1. インスタンス管理者が `管理エリア > 設定 > セキュリティとコンプライアンス` に移動します。
2. 管理者が「CSP グループ指定を削除」を選択します。
3. システムが影響範囲の説明を含む確認ダイアログを表示します。
4. 確認後:
   a. システムが `security_policy_settings` テーブルからエントリを削除します。
   b. 旧 CSP グループの既存のフレームワークはすべて、プロジェクトに表示されなくなります。
   c. 旧 CSP グループにリンクされていたすべてのセキュリティポリシーのリンクが解除されます。
   d. システムが CSP グループの削除を記録する監査イベントを生成します。
5. CSP グループが存在しない状態を反映して UI インジケーターが削除されます。

### コンプライアンスフレームワーク変更管理

#### CSP グループのコンプライアンスフレームワークの変更

1. CSP グループ管理者が CSP グループ内のコンプライアンスフレームワークを編集します。
2. システムが更新の監査イベントを生成します。
3. フレームワークの変更内容が各トップレベルグループに自動的に反映されます。
4. 全グループにわたって更新後のフレームワーク情報が表示されるよう UI が更新されます。

#### CSP グループのコンプライアンスフレームワークの削除

1. CSP グループ管理者が CSP グループ内のコンプライアンスフレームワークを削除します。
2. システムが影響範囲の説明を含む確認ダイアログを表示します。
3. 確認後:
   a. システムがデータベース内でフレームワークを削除済みとしてマークします。
   b. システムが各削除の監査イベントを生成します。
   c. 削除されたフレームワークはプロジェクトに表示されなくなります。

#### CSP グループのフレームワークの関連付け

CSP グループで作成されたフレームワークはすべて、他のすべてのトップレベルグループに自動的に関連付けられます。そのため、特定のトップレベルグループのフレームワークを取得する際には、そのグループ独自のフレームワークに加えて CSP グループのすべてのフレームワークも返されます。この仕組みを利用して、CSP グループとの各関連付けがプロジェクト設定にも確実に反映されるようにします。

### セキュリティポリシー変更管理

#### CSP グループのセキュリティポリシーの変更

1. CSP グループ管理者がポリシープロジェクト内のセキュリティポリシーを編集します。
1. システムがポリシー yaml を更新します。
1. 変更はそのポリシーに関連付けられたフレームワークを使用しているすべてのプロジェクトに直ちに反映されます。
1. ポリシーの強制時は元のフレームワークを参照するため、ミラーリングされたフレームワーク側での操作は不要です。
1. システムがポリシー変更を記録する監査イベントを生成します。

#### CSP グループのセキュリティポリシーの削除

1. CSP グループ管理者がポリシープロジェクトからセキュリティポリシーを削除します。
1. システムがポリシー設定を更新します。
1. すべてのプロジェクトで、そのポリシーの強制が直ちに解除されます。
1. システムがポリシー削除を記録する監査イベントを生成します。

### トップレベルグループ管理

#### 新しいトップレベルグループの追加

1. ユーザーが新しいトップレベルグループを作成します。
2. グループオーナーは任意のフレームワークをプロジェクトに直ちに割り当てることができます。

#### トップレベルグループの削除

1. ユーザーがトップレベルグループを削除します。
2. システムが標準のグループ削除処理を実行します。
3. 標準のグループ削除以外の特別な処理は不要です。

## API 設計

### GraphQL 拡張

```graphql
type Query {
  instanceCspGroup: Namespace
  complianceManagementFrameworks(
    namespaceId: ID!,
  ): [ComplianceManagementFramework!]!
}

type Mutation {
  designateInstanceCspGroup(namespaceId: ID!): Namespace
  removeCspGroupDesignation: Boolean
  createCspComplianceFramework(input: FrameworkInput!): ComplianceManagementFramework
  updateCspComplianceFramework(id: ID!, input: FrameworkInput!): ComplianceManagementFramework
  deleteCspComplianceFramework(id: ID!): Boolean
  scopePolicyToFramework(policyId: ID!, frameworkId: ID!): ComplianceFrameworkSecurityPolicy
  assignFrameworkToProject(projectId: ID!, frameworkId: ID!): ProjectComplianceFrameworkSetting
  setDefaultGroupFramework(namespaceId: ID!, frameworkId: ID!): Namespace
}

type ComplianceManagementFramework {
  scopedPolicies: [SecurityPolicy!]!
}

extend type Namespace {
  cspFrameworks: [ComplianceManagementFramework!]!
  defaultFramework: ComplianceManagementFramework
  isCspGroup: Boolean!
}

extend type Project {
  assignedFrameworks: [ComplianceManagementFramework!]!
}
```

## 認可モデル

### 権限構造

#### CSP グループ関連の権限

- `manage_instance_csp_group`: CSP グループの指定/指定解除（インスタンス管理者のみ）。
- `manage_csp_compliance_frameworks`: CSP グループ内のフレームワーク作成/編集（CSP グループ管理者）。
- `manage_csp_security_policies`: CSP グループ内のポリシー作成/編集（CSP グループ管理者）。
- `scope_csp_policies_to_frameworks`: ポリシーとフレームワークの関連付け（CSP グループ管理者）。

#### グループ関連の権限

- `assign_csp_frameworks`: CSP グループのフレームワークをプロジェクトに割り当て（グループオーナー/メンテナー）。
- `set_default_csp_frameworks`: グループのデフォルトフレームワークを設定（グループオーナー）。

### 権限マトリックス

| ロール | CSP 指定 | CSP フレームワーク管理 | CSP ポリシー管理 | CSP フレームワーク割り当て | デフォルトフレームワーク設定 |
|------|---------------|----------------------|---------------------|----------------------------|------------------------|
| インスタンス管理者 | ✅ | ✅ | ✅ | ✅ | ✅ |
| CSP グループ管理者 | ❌ | ✅ | ✅ | ✅ | ✅ |
| CSP グループメンテナー | ❌ | ✅ | ✅ | ✅ | ✅ |
| グループオーナー | ❌ | ❌ | ❌ | ✅ | ✅ |
| グループメンテナー | ❌ | ❌ | ❌ | ❌ | ❌ |
| 開発者 | ❌ | ❌ | ❌ | ❌ | ❌ |

## ユーザーインターフェース

### CSP グループ管理 UI

- CSP グループ指定付きのインスタンス設定 > コンプライアンスページ。
- グループリストでの CSP グループの視覚的インジケーター。
- CSP グループのロールを示す CSP グループページの特別なヘッダー。

### CSP フレームワーク管理 UI

- CSP グループでの拡張されたコンプライアンスフレームワーク UI。
- フレームワーク作成/編集フォーム。

### CSP ポリシー管理 UI

- CSP のポリシーエディター
- CSP のセキュリティポリシープロジェクト

### グループポリシー UI（セキュア > ポリシー）

- グループのユーザーは、CSP 経由で強制されるものを含め、グループに適用されているポリシーを閲覧できます

### プロジェクトポリシー UI（セキュア > ポリシー）

- プロジェクトのユーザーは、CSP 経由で強制されるものを含め、プロジェクトに適用されているポリシーを閲覧できます

### グループフレームワーク UI

- 利用可能な CSP フレームワークの一覧。
- プロジェクトへのフレームワーク割り当て UI。
- グループのデフォルトフレームワーク設定。
- フレームワークが CSP グループ由来であることを示す視覚的インジケーター（読み取り専用）。

### プロジェクトコンプライアンス UI

- 割り当て済みフレームワークの表示。
- フレームワーク割り当てセレクター。
- 適用されたポリシーを表示するパイプライン統合。

## 技術的実装

### モデルと関連付け

以下のモデルは、コンプライアンスフレームワークのミラーリングシステムの構造を定義します。

#### ComplianceManagementFramework

- このモデルはコンプライアンスフレームワークを表し、組織が従うべきセキュリティポリシー、要件、ルールのセットで構成されます。
- ネームスペース（グループ）に属するコンプライアンスフレームワークを定義します。
- 以下との関連付けを定義します:
  - CSP グループのフレームワーク
  - コンプライアンスフレームワークのセキュリティポリシー（セキュリティポリシー適用用）
  - セキュリティポリシー（`compliance_framework_security_policies` 経由）。
- 以下のスコープを定義します:
  - `csp_frameworks`: CSP フレームワークとして指定されたフレームワークを抽出します。
  - `frameworks_from_csp`: CSP グループ由来のフレームワークを抽出します。
  - `frameworks`: CSP グループ由来ではないフレームワークを抽出します。

### サービス

#### CSP::PolicyResolverService

- 特定のプロジェクトに適用されるポリシーを解決して返す手段を提供します。
- 指定されたプロジェクトのポリシーを取得し、構造化されたレスポンスとして返します。

### バックグラウンドジョブ

フレームワークのミラーリングとクリーンアップをバックグラウンドで処理する非同期ワーカーです。

#### CSP::SyncDeletedFrameworksJob

- CSP コンプライアンスフレームワークが削除された際、または CSP グループの指定が解除された際に、古いフレームワーク設定が残るのを防ぎます。
- `framework_id` が削除されたフレームワークと一致するフレームワーク設定を検索します。
- 孤立したこれらのフレームワーク設定を削除します。

### コントローラー

CSP グループ設定を管理するための API エンドポイントを公開します。

#### API::V4::Instance::CspGroupController

- 元のコンプライアンスフレームワークを保持する CSP グループを取得・更新する API を提供します。
- 認証と認可
  - ユーザー認証を必須とします。
  - 管理者のみが CSP グループを更新できるように制限します。
- Show アクション
  - CSP グループのネームスペース ID を取得して返します。
- Update アクション
  - InstanceSettings の CSP グループネームスペースを更新します。
  - 成功レスポンスを返します。

## 決定事項

- [001: フレームワークのミラーリング](decisions/001_mirroring_frameworks.md)

## 将来の考慮事項

### Organization エンティティの統合

UNION アプローチにより、Organization レベルの実装へスムーズに移行できます:

- インスタンスレベルの指定を Organization エンティティに置き換える
- CSP フレームワークシステムを複数の Organization 間で機能するよう移行する
- 同じ権限モデルを Organization レベルで維持する

### 拡張機能

- 特定プロジェクトの除外リクエスト。
- 詳細なコンプライアンスレポート。
- フレームワークのバージョン管理と履歴。
- 強化されたポリシーテンプレート。
- コンプライアンス違反の自動修正。
- インスタンス全体の可視性のためのコンプライアンスダッシュボード。
