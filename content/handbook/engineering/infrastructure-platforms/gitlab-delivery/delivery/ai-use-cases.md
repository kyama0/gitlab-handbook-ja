---
title: リリース・デプロイの LLM/AI ユースケース
summary: This page outlines how the Release and Deploy team adopts agents in its daily work, in line with the expectation that from FY28 engineers use agents to write, test and improve code and delegate complete, longer-running tasks to them. It tracks the status of each use case and how we measure its impact.
upstream_path: "/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/ai-use-cases/"
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:44:53+00:00"
translator: claude
stale: false
lastmod: "2026-12-03T19:17:15Z"
---

## エージェントの導入計画

エンジニアはエージェントを使ってコードを作成、テスト、改善し、時間のかかるタスクを丸ごと任せます。以下のユースケースには、それぞれ **利用中**、**試験運用中**、**計画中** のいずれかのステータスを示しています。

### 1. Release Manager のハンドオーバー支援

**ステータス:** 計画中

Release Manager は複雑な日々のハンドオーバーを行う必要があります。Incident.io はインシデント Issue に集約される優れたサマリーを提供します。Duo Agent を使って、本番 Issue キューのうち `~incident` ラベルが付いた Issue を確認し、Release Manager の引き継ぎで要約すべき事項や関連情報を含むインシデントを探すことが考えられます。各地域のハンドオフ（APAC → EMEA、EMEA → AMER、AMER → APAC）ごとに Issue にサマリーコメントを追加することができます。

### 2. デプロイブロッカーなど週次リリースメトリクスの要約と読み上げ支援

**ステータス:** 計画中

Delivery の週次ミーティングでは、先週の状況について[メトリクス](/handbook/engineering/deployments-and-releases/#weekly-delivery-metrics-review)の読み上げを行っています。そのステップの一つは、[デプロイブロッカー](https://gitlab.com/groups/gitlab-com/gl-infra/-/epics/1496)の分類・説明・トレンド分析です。この作業は現在、手動で行われています。要約作業は、指定したリリースタスク Issue（[例](https://gitlab.com/gitlab-org/release/tasks/-/issues/21317)）のサマリーを依頼することで実施できるかもしれません。

### 3. デプロイメントマネージャー業務を効率化するための chatops の将来的な拡張

**ステータス:** 計画中

私たちはデプロイメントマネージャーのような役割を担う chatops の拡張を検討しています。新しい chatops コマンドを追加する必要があります（[1](https://gitlab.com/gitlab-org/release/tasks/-/merge_requests/133#note_2746357795)、[2](https://gitlab.com/gitlab-org/release/tasks/-/merge_requests/133#note_2747860135)）。その開発には Duo Agent を活用することを試みるべきです。

### 4. バックポート作業の自動化

**ステータス:** 計画中

[メンテナンスポリシーのソフトローンチ](https://gitlab.com/gitlab-com/gl-infra/delivery/-/issues/21474)の拡張に伴い、開発チームがサポートされているバージョンへのバックポートをより容易に行えるようにする方法を引き続き検討しています。その作業の一部は、開発中の現在のバージョンのバグ修正後に安定ブランチへの MR を作成することです。これらのバックポート MR はエージェントが作成し、エンジニアが指示を出して結果を検証します。バックポート MR には引き続き[安定ブランチ](/handbook/engineering/releases/stable_branches/)のレビュー要件が適用されます。セキュリティ修正のバックポートは常に高リスクです。

### 5. リリースドキュメントの検索支援

**ステータス:** 利用中

Release&Deploy チームは、コード変更がさまざまな種類のリリースにどのように反映されるかについて、知識共有とエンジニアのガイドのために https://gitlab.com/gitlab-org/release/docs に広範なドキュメントを持っています。GitLab Duo Agentic Chat を使用することで、質問と回答のやり取りを減らし、ステークホルダーと Release&Deploy チームメンバーの両方の時間を節約できます。

## 効果の測定

これらのユースケースでエージェントの利用状況と AI の費用を追跡し、変動があれば調査します。利用量の制限よりも可視化を重視し、エージェントによって時間を節約できる作業と、そうでない作業を把握することを目指します。[Delivery チームのメトリクスページ](/handbook/engineering/infrastructure-platforms/gitlab-delivery/delivery/metrics/)にある指標と併せて、エージェントの利用状況と AI の費用を、採用された変更 1 件あたりのコストと照らし合わせて確認します。
