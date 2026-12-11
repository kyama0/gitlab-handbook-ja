---
title: 関連エンジニアリングワークフロー
description: "GitLab では、日常的に使用するいくつかのエンジニアリングプロセスがあります。"
upstream_path: /handbook/engineering/workflow/related-workflows/
upstream_sha: ef8400a0dd2a35aa03ea2ae2a6834b289a9a5a3f
translated_at: "2026-12-12T07:53:35+09:00"
translator: claude
stale: false
lastmod: "2026-12-11T09:41:50-06:00"
---

GitLab では、日常的に使用するいくつかのエンジニアリングプロセスがあります。

以下の図は、これらのプロセスがどのように相互作用するかを示しています。各プロセスへのリンクは画像の下にあります。

<img src="/images/engineering/workflow/related-workflows/engineering-processes.png" alt="エンジニアリングプロセスの関係を示す図。GitLab.com の運用で発生する SLO 違反アラートやインシデントが、エラーバジェット、機能変更の凍結、インシデントレビュー、InfraDev による是正措置につながります。これらは、キャパシティプランニング、本番環境への移行準備のレビュー、ワーキンググループ、迅速な対応とともに、部門横断で優先順位を決める際の判断材料になります。その結果がデプロイプロセス、本番環境の変更凍結、Self-Managed 版のリリースにつながります。">

機能開発チームは、自分たちが構築するサービスについて、最初のコミットから本番運用まで、オンコールを含めて責任を持ちます。私たちは、サービスがエラーバジェットを使い切ったら、信頼性が回復するまでそのサービスの機能開発を停止する運用への移行を進めています。

## リンク

1. [フィーチャーチェンジロック（FCL）](/handbook/engineering/#feature-change-locks)
1. [プロダクションチェンジロック（PCL）](/handbook/engineering/infrastructure-platforms/change-management/#production-change-lock-pcl)
1. [エラーバジェット](/handbook/engineering/error-budgets/)
1. [キャパシティプランニング](/handbook/engineering/infrastructure-platforms/capacity-planning/)
1. [戦略的優先度コード](/handbook/engineering/workflow/strategic-priority-codes/)
1. [ワーキンググループ](/handbook/company/working-groups/)
1. [InfraDev](/handbook/engineering/workflow/#infradev)
1. [クロスファンクショナル優先順位付け](/handbook/product/product-processes/#prioritization)
1. [インシデントレビュー](/handbook/engineering/infrastructure-platforms/incident-review/)
1. [プロダクション準備レビュー](/handbook/engineering/infrastructure-platforms/production/readiness.md)
1. [デプロイメントプロセス](/handbook/engineering/releases/#gitlabcom-deployments)
1. GitLab.com 運用プロセス
