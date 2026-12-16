---
title: Tenant Services チーム
description: "Tenant Services チームに関する情報"
upstream_path: /handbook/engineering/infrastructure-platforms/tenant-scale/tenant-services/
upstream_sha: 60db84426cd8c717ff0748c78a8b0da9058ab5f0
translated_at: "2026-12-17T06:09:44+09:00"
translator: claude
stale: false
lastmod: "2026-12-16T18:52:30Z"
---

## ビジョン

Tenant Services チームは、Tenant Scale 内の他のチームに SRE サポートを提供することを担当しています。
私たちは GitLab.com の Sidekiq と Redis のサービスオーナーです。チームは主に SRE で構成され、Sidekiq についてはバックエンドエンジニアの支援も受けています。

GitLab の Act 2 R&D 原則では、各チームが最初のコミットから本番環境での安定稼働まで、自分たちのサービスに責任を持ちます。Sidekiq と Redis については私たちがその責任を負います。他の Tenant Scale チームが所有するサービスへの SRE 支援では、インフラストラクチャ、自動化、信頼性エンジニアリング、そして各チームが自らのサービスを効果的に運用できるようにするための実践に注力します。

## チームメンバー

{{< team-by-manager-slug manager="apaliwal3" department="Async Team" >}}

## 働き方

### プロジェクト管理

#### Issue 追跡

Tenant Services チームは以下のコア原則に従います:

1. **実際に進行中の Issue のみアサインする**。作業中でない Issue はアサインされないままにしておきます。
1. **必須ラベルを適用する**。すべての Issue には以下を含める必要があります:
   - `group::tenant services`
   - `devops::runtime`
1. **必要に応じてサービス固有のラベルを追加する**。Issue が特定のサービス（例: Topology Service）に関連する場合は、`Service::Topology Service` などのラベルを適切に付けてください。

デフォルトでは、チームが所有する Issue は [Tenant Services Team Issue Tracker](https://gitlab.com/gitlab-com/gl-infra/tenant-scale/tenant-services/team/-/issues) に作成し、`group::tenant services` ラベルを適用してください。

チームの Issue トラッカーやその他の `gitlab-com/gl-infra` プロジェクトで追跡される Issue については、GitLab の組み込み Issue ステータス機能を使用してワークフローの状態を追跡します。進行中・準備完了・トリアージが必要な Issue にはすべて、適切なステータスが設定されていることを確認してください。

##### Issue ステータスを使うタイミング

Issue ステータスは、作業アイテムのライフサイクル全体にわたって現在の状態を追跡するために使用します。以下のタイミングで Issue ステータスを更新してください:

- **新規 Issue 作成時**: すべての新規 Issue は適切なステータス（通常は「New」または「Planning breakdown」）で開始する必要があります。
- **作業フェーズの移行時**: 作業が一つのフェーズから別のフェーズへ移行するたびにステータスを更新します（例: 「Ready for development」から「In dev」へ）。
- **ブロッカーや遅延を示すとき**: 作業が進められない場合は「Blocked」ステータスを使用して伝えます。あるいは `/blocked_by #item, group/project#item, url` クイックアクションを使用してください。別のチームの作業によって Issue がブロックされている場合は、そのチームが認識しており、適切なラベルが適用されていることを確認してください。
- **検証が必要なとき**: 調査や検証が必要な場合は適切な検証ステータス（「Problem validation」、「Solution validation」）を使用します。
- **完了を示すとき**: 作業が終了して検証済みになったら「Complete」ステータスを適用します。Issue をクローズするとそれも Complete とマークされます。
- **未完了でクローズする場合**: 作業が適用されない場合は「Won't Do」ステータスを使用します。

#### Issue の説明

すべての Issue には、作業内容の説明、特定された `action items` や `exit criteria` を含める必要があります。実装の詳細に関する決定が行われ、最初の説明が変更された場合は、説明（および必要に応じて Issue のタイトル）を更新して、その Issue が実装または達成しようとしていることを常に正確に反映するようにしてください。

#### エピックの追跡

チームメンバーが DRI であるすべてのチーム所有プロジェクト作業には、単一の[チームのエピック](https://gitlab.com/groups/gitlab-com/gl-infra/tenant-scale/tenant-services/-/epics/1) が使用されます。
エピックは [Tenant Scale プロジェクト管理ガイドライン](/handbook/engineering/infrastructure-platforms/tenant-scale/operating-system/project-management/) に従います。

### 働き方

#### チームミーティング

Tenant Services は毎週木曜日に各 1 時間のミーティングを 2 回開き、APAC/EMEA と AMER のそれぞれが参加しやすい時間帯を交互に使います。ミーティングの目的は次のとおりです。

- デモ
- 技術的な決定、ブロッカーなどをチームとしてレビューしてフィードバックを得る
- チームが知るべき情報の共有
- チームディスカッション（プロセス、ロードマップ/今後の作業、会社のアイテムなど）

時間帯を交互にしているのは、現在チームが複数の地域にまたがっているためです。GitLab の Act 2 R&D 原則では、各エンジニアリングマネージャーと直属のメンバーは、互いに時差が 3 時間以内のタイムゾーンで働くことが求められます。新規採用枠にはすでに適用されており、既存チームは FY28 Q2 末までに段階的に移行します。チームメンバーのタイムゾーンが変わるのに合わせて、ミーティングの時間帯も見直します。

#### マネージャーの責任

EM は毎週 Issue ボードやエピックをレビューします:

- Issue に適切なステータスが設定されていることを確認する。
- 進行中・ブロック中・レビュー中の Issue の状態を確認する。
- 詳細を整理し、着手できる状態の Issue があることを確認します。このような Issue には重みを付け、説明欄に必要な背景情報を記載し、着手できることを示す **Ready for development** ステータスを設定します。
- Issue がロードマップと一致していること、および関連するエピックのステータス更新を確認する。

## サービス

Tenant Services は以下の GitLab アプリケーションサービスをサポートするインフラを担当します:

1. Sidekiq
2. Redis
3. Gitaly

## サポートの依頼

Tenant Services チームの支援が必要な場合は、[Request For Help Tracker](https://gitlab.com/gitlab-com/request-for-help/-/issues/new?issuable_template=SupportRequestTemplate-TenantServices.md) でサポートリクエストを作成してください。
