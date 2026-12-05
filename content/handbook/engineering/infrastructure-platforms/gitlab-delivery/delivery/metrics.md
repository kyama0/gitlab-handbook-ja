---
title: "Delivery チームメトリクス"
description: "Delivery チームは GitLab Engineering が GitLab.com と Self-Managed のお客様に対して、安全でスケーラブルかつ効率的な方法で機能を届けられるよう支援します。"
upstream_path: "/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/metrics/"
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:44:53+00:00"
translator: claude
stale: false
lastmod: "2026-12-03T20:38:15Z"
---

## メトリクス

このページの MTTP、デプロイ SLO、Release Manager の作業負荷の指標は、GitLab.com のモノリスの自動デプロイプロセスを測定するものです。モジュール化されたサービスの指標については、[モジュール化されたサービスと R&D の指標](#modular-services-and-rd-measures)を参照してください。

[Delivery チーム](../_index.md)はアプリケーションの変更を本番環境にどれだけ早くデプロイできるかを測る指標として、本番環境への反映にかかる平均時間（MTTP）を使っています。

- [パフォーマンス指標](/handbook/engineering/infrastructure/performance-indicators/#mean-time-to-production-mttp)
- **目標: 12 時間**

{{< tableau height="900px" toolbar="hidden" src="https://10az.online.tableau.com/t/gitlab/views/InfrastructureKPIs/MeanTimetoProductionKPI" >}}
{{< /tableau >}}

MTTP は gitlab-org/gitlab プロジェクトのマスターブランチに変更をマージしてから、その変更を GitLab.com にデプロイするまでの経過時間（時間単位）を測定します。

## MTTP の内訳

MTTP は以下で構成されます：

- インクルージョンまでの時間: マージリクエストがマージされ、オートデプロイブランチに含まれるのを待っている状態。
- パッケージングまでの時間: デプロイするパッケージがビルドされている状態。
- ステージングまでの時間: パッケージがステージングにデプロイされてテストされるまでにかかる時間。
- カナリアまでの時間: パッケージがカナリアにデプロイされてテストされるまでにかかる時間。
- 本番環境までの時間: パッケージが本番環境にデプロイされるまでにかかる時間。

MTTP のサブコンポーネントを測定するために、以下のメトリクスが使用されます：

- [デプロイ SLO](#deployment-slo)

これらにより、MTTP をさらに削減するために速度と安全性のどちらに注力すべきかを判断できます。

### デプロイ SLO {#deployment-slo}

- **目標: 8 時間**
- [ダッシュボード](https://dashboards.gitlab.net/d/delivery-deployment_slo/delivery-deployment-slo?orgId=1&refresh=5m)

デプロイ SLO は、デプロイパイプラインが目標時間内に完了する割合を追跡することで、デプロイの頻度と所要時間を測定します。デプロイ所要時間は、ステージングカナリア（`gstg-cny`）での開始から本番環境（`gprd`）でのデプロイ完了までの経過時間として測定されます。[リリースページ](/handbook/engineering/releases/)では、各環境と[デプロイプロセス](/handbook/engineering/releases/monthly-releases/#monthly-release-overview)の全体像を説明しています。

![デプロイ SLO apdex](https://gitlab.com/api/v4/projects/430285/jobs/artifacts/master/raw/deployment-slo-apdex.png?job=refresh-delivery-slo-apdex-graph)

次のステップ: [デプロイ SLO メトリクスをリリースプロセスの一部として組み込む](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/533)

### Release Manager 作業負荷メトリクス

[Release Manager 作業負荷の指標（社内向け）](https://docs.google.com/spreadsheets/d/1xENgrQwAQkA3ImtxsnqgQYEGxxevbUeNhXLFRUUKayk/edit#gid=1820673269)は、リリース管理タスクに必要な時間を追跡します。

各プロセスは主要な部分に分解され、最も多くの労力が費やされている箇所を特定するのに役立ちます。全体的な時間が追跡され、平均により時間の経過とともに変化を観察できます。

測定対象と測定方法の詳細については、[リリースドキュメント](https://gitlab.com/gitlab-org/release/docs/-/blob/master/metrics/release_manager_workload.md)をご覧ください。

## モジュール化されたサービスと R&D の指標 {#modular-services-and-rd-measures}

新機能は原則としてモジュール化されたサービスとして開発します。各チームは、自動ロールバック、段階的なロールアウト、フィーチャーフラグを使い、自分たちのサービスを独立して 1 日に何度もデプロイします。この実態を反映するため、MTTP とデプロイ SLO に加え、以下の指標を導入しています。

- **モジュール化されたサービスごとのデプロイ頻度**: 各サービスを本番環境にデプロイする頻度です。
- **リードタイムとサイクルタイム**: 変更が本番環境で稼働するまでの時間を、それぞれ最初のコミットとマージを起点に測ります。
- **変更の失敗率と自動ロールバック率**: デプロイのうち、インシデントを引き起こしたもの、または自動的にロールバックされたものの割合です。
- **採用された変更 1 件あたりのコスト**: 本番環境に届いた変更ごとに、人の工数、AI とインフラの費用、遅延によるコストを測ります。指標を公開したら、ここにリンクを追加します。

私たちはこれらの指標を、チームの処理能力とデリバリーの健全性を示すものとして公開します。個人のノルマには使いません。
