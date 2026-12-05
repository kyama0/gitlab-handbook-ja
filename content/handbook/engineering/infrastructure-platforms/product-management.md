---
title: "インフラストラクチャプロダクトマネジメント"
upstream_path: "/handbook/engineering/infrastructure-platforms/product-management/"
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:34:58+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T12:53:36-08:00"
---

## 責任範囲

インフラストラクチャプロダクトマネージャー（Infra PM）の責任は[ジョブファミリーページ](/job-description-library/product/product-manager/)に記載されています。

Infra PM には、リクエストのトリアージと優先順位付けに加えて、次のことが期待されます。

- Engineering およびリサーチ担当者と協力し、Software Factory を使ってプロトタイプと製品要求仕様書（PRD）を作成します。本番向けの実質的な MR を月に 5 件以上作成することを目指し、段階的に件数を増やします。
- Engineering、Design、Research のいずれかのパートナーとともに、社内チームや GitLab.com、Dedicated、Self-Managed のお客様を対象とする顧客ミーティングを月に 10 回以上実施します。課題と成果を検証し、導入と顧客からの学びに責任を持ちます。
- Infrastructure の施策について、投資に見合う根拠を示し、そこから導かれる導入と粗利益率の目標に責任を持ちます。各施策のエンジニアリング DRI は、売上原価（COGS）を正確に把握し、それに影響するアーキテクチャと運用上の選択に責任を持ちます。
- 計画どおりに提供できたかではなく、導入状況と顧客が得た成果によって成功を判断します。デリバリーのプログラム管理は Engineering Manager が担当します。

## エンゲージメントモデル

### インバウンドリクエスト

Infra PM は、内部チームや GitLab.com 顧客からインフラストラクチャへの*インバウンド*リクエストのトリアージと優先順位付けを支援します。

リクエストの種類:

1. ドッグフーディングリクエスト
   - 例: [Runbooks](https://gitlab.com/gitlab-com/gl-infra/infrastructure/-/issues/10748)
1. [セキュリティおよびコンプライアンスリクエスト](https://gitlab.com/gitlab-com/gl-infra/infrastructure/-/issues/10982)
1. インフラストラクチャ部門の管轄内の GitLab.com 顧客リクエスト:
   - GitLab.com の顧客、特にエンタープライズ顧客は、GitLab.com の運用機能や[非機能要件](https://en.wikipedia.org/wiki/Non-functional_requirement)（例: サービスの可用性、セキュリティ、パフォーマンス）に関連したリクエストを行うことがあります。[アプリケーション自体の機能](https://gitlab.com/gitlab-org/gitlab/)に関連するリクエストは、標準の[機能リクエストテンプレート](https://gitlab.com/gitlab-org/gitlab/-/blob/master/.gitlab/issue_templates/Feature%20proposal%20-%20detailed.md)を使用して適切なステージチームに転送してください。

GitLab.com の運用機能に関連するリクエストの例:

1. 障害回復 SLA
1. [イングレス IP の割り当て範囲の公開](https://gitlab.com/gitlab-com/gl-infra/infrastructure/-/issues/10768)
1. データローカリティ（例: GitLab.eu インスタンス）
1. 認証取得（例: FedRAMP）

これらのリクエストはインフラストラクチャ部門のエンジニアリング投資を必要とする可能性があるため、Infra PM が優先順位付けを支援します。

#### GitLab.com に関連する顧客リクエストの提出方法

GitLab.com の運用機能に関連する顧客リクエストを提出するには、[GitLab.com 機能リクエストテンプレート](https://gitlab.com/gitlab-com/gl-infra/infrastructure/-/issues/new?issuable_template=request-gitlab-com)を使用して、リクエストの優先順位付けに必要なビジネス機会の規模データを収集してください。

### アウトバウンドリクエスト

Infra PM は、インフラストラクチャを代表して内部チームや GitLab.com 顧客への*アウトバウンド*リクエストを推進することもできます。

リクエストの種類:

1. GitLab アプリケーション内で必要な変更
   - 例: [Kubernetes マイグレーションブロッカー](https://gitlab.com/groups/gitlab-org/-/boards/1836252?label_name[]=kubernetes-migration-blocker)
1. GitLab.com 顧客へのアウトリーチ
   - 例: [SaaS 向けの追加エグレス IP 範囲のドキュメント化](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/37444)
1. ステージ全体のコスト効率の推進
   - 例: [レジストリコスト](https://gitlab.com/gitlab-com/gl-infra/infrastructure/-/issues/8163)（社内限定）

### 一般的な質問

一般的なお問い合わせには、[インフラストラクチャ PM Slack チャンネル](https://gitlab.slack.com/archives/infra-product)を使用してください。

## ワークフロー

インフラストラクチャプロダクトマネージャーへの支援をリクエストするには、Issue に `~"infrapm"` ラベルを追加してください。次に、Infra PM は Issue を `~"workflow::problem validation"` フェーズに移動して、検証、スコーピング、優先順位付けを行います。これらのステップを完了した後、Infra PM がその取り組みを進める価値があると判断した場合、適切なチームラベルを追加して Issue を `~"workflow-infra::Triage"` フェーズに移動し、エンジニアリングレビューに向けて確立済みの[インフラストラクチャプラットフォームチーム](/handbook/engineering/infrastructure-platforms/#organization-structure)のワークフローに従います。

## 優先順位付けフレームワーク

施策の優先順位は、[R&D Act 2 の運営原則](https://internal.gitlab.com/handbook/company/rnd-act-2-operating-principles/)（社内限定）で定められた順序に従います。最優先は事業継続（品質、セキュリティ、信頼性、スケーリング、既存プロダクトの健全性）で、次が Software Factory の導入、その次が Revenue と Strategic のロードマップです。一時停止中の施策に関するリクエストは、その施策が再開するまで優先順位付けの対象外です。

## Issue ボード

インフラストラクチャプロダクトマネージャーのタスクは[Infra PM Issue ボード](https://gitlab.com/groups/gitlab-com/gl-infra/-/boards/1880375?label_name[]=infrapm)で追跡されます。
