---
title: "Sidekiq - バックグラウンド処理"
upstream_path: /handbook/engineering/architecture/abstractions/candidate/sidekiq/
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:58:19+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T12:02:53-08:00"
---

## ステータス

**Candidate** - 承認に向けて検討中

## オーナー

Sandeep Gonugunta

## 説明

Sidekiq は、ジョブストレージとキューイングに Redis を使用する Ruby アプリケーション向けのバックグラウンドジョブ処理フレームワークです。

## なぜこれが主要抽象化であるべきか

Sidekiq は、以下の理由から、GitLab の Rails モノリスの標準的なバックグラウンド処理システムとして検討されています:

1. **スケールでの実績**: GitLab.com 全体で数百万件のジョブを正常に処理した実績
2. **Ruby ネイティブ**: GitLab の Rails アプリケーションとシームレスに統合
3. **Self-Managed 互換**: すべての GitLab デプロイ環境で確実に動作

## ユースケース

GitLab の Rails モノリス内のバックグラウンド処理には Sidekiq を使用します。すべての新機能はモジュール型サービスとして構築するため、モノリスで行うのは、バグ修正、既存機能の改善、信頼性やスケーラビリティの向上、コストの最適化、モダナイゼーション、お客様にとって不可欠な作業に限ります。その範囲内で、次の用途に Sidekiq を使用します。

- 標準的なバックグラウンドジョブ処理
- 非同期タスクの実行
- スケジュールジョブと cron 風タスク
- self-managed インスタンス（SMF/SMA）で動作する必要があるモノリス内の既存機能
- バックグラウンド処理を必要とするモノリス内の GitLab のコア機能

## 使用してはいけないケース

以下については代替手段を検討してください:

- **新機能**は Rails モノリスの外にモジュール型サービスとして構築します。[新規機能向け](#for-new-features)を参照してください。
- **非常に高スループットなシナリオ**: 極端なスループット要件には NATS（候補主要抽象化）を使用
- **リアルタイムイベントストリーミング**: 1ms 未満のレイテンシ要件には NATS の方が適している場合があります

## 統合ガイダンス

### 新規機能向け {#for-new-features}

新機能はモジュール型サービスとして構築するため、Rails モノリス内で動作する Sidekiq を最初から選ぶことは避けてください。まず、その処理を自分のサービスの API で実行できるかを確認します。

- **サービスの API で実行できる処理**は、その API を呼び出す [AutoFlow](/handbook/engineering/architecture/design-documents/autoflow/) ワークフローとして記述します。これにより、手順、再試行、待機をサービスの外のワークフローで管理できます。AutoFlow をお客様に公開した後は、お客様自身がワークフローをコピーして変更できます。
- **API で提供していない処理**については、データベースの行の削除など、API が公開していないものを操作する必要がある場合に限り、ジョブをサービス内に置きます。再起動時に失われてもよいジョブはメモリ上で実行し、失ってはいけないジョブはサービス自身のデータベースを使うジョブキューライブラリで実行します。
- **イベントまたはスケジュールを起点とする処理**でも、スケジューリングには同じ判断基準を適用します。ワークフローの起動には Trigger を使います。サービス内に置くジョブは、そのサービスからスケジュールします。
- **他のサービスが必要とするイベント**は、[Eventing](/handbook/engineering/architecture/design-documents/gitlab_events_platform/) を通じて発行します。

AutoFlow、Trigger、Eventing は GitLab プラットフォームの基本構成要素です。いずれも Sidekiq より新しく、段階的に提供されています。依存先にする前に次のことを確認してください。

1. **デプロイ先での利用可否を確認する**。開発する機能がサポートするすべての環境（GitLab.com、Dedicated、セルフマネージド）でその構成要素を利用できるか確認してください。必要な環境でまだ利用できない場合は、設計を確定する前に担当チームに相談してください。
2. **早めに担当チームに相談する**。その構成要素を使って開発を始める前に、用途に適しているかを担当チームに確認できます。

### モノリス内の作業向け

Rails モノリスで、バグ修正、既存機能の改善、信頼性やスケーラビリティの向上、コストの最適化、モダナイゼーション、お客様にとって不可欠な作業のためにバックグラウンド処理を実装する場合は、次のようにしてください。

1. **デフォルトは Sidekiq**: 特殊な性能要件がない限り、Sidekiq を使用してください
2. **まず計測**: NATS が必要だと考えるなら、まず性能データを収集してください
3. **Self-Managed を考慮**: self-managed 顧客向けに動作する必要がある機能の場合は、Sidekiq を使用してください
4. **パターンに従う**: GitLab コードベース内で確立された Sidekiq のパターンと worker 規約を使用してください

## 関連する主要抽象化

- [**NATS**](nats/) - 非常に高スループットなシナリオの代替手段
- **Redis** - Sidekiq に必須の依存
- **PostgreSQL** - 永続データストレージとして Sidekiq と併用されることが多い

## サポートとリソース

- GitLab の [Sidekiq 開発ドキュメント](https://docs.gitlab.com/development/sidekiq/)
- Sidekiq の[開発時の設定](https://docs.gitlab.com/development/sidekiq/worker_attributes/) と [オペレータ設定](https://docs.gitlab.com/administration/sidekiq/)
- 社内の[監視ダッシュボード](https://dashboards.gitlab.net/dashboards/f/sidekiq/sidekiq-service) と [runbook](https://gitlab.com/gitlab-com/runbooks/-/tree/master/docs/sidekiq)
- Infrastructure チームのオフィスアワーと Slack チャンネル
