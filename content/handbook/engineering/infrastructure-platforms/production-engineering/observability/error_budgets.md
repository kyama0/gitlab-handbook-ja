---
title: "エラーバジェット"
upstream_path: "/handbook/engineering/infrastructure-platforms/production-engineering/observability/error_budgets/"
upstream_sha: 2acb6a36f5913874b3efaee9e3cfab167323ea96
translated_at: "2026-12-05T09:36:40+00:00"
translator: claude
stale: false
lastmod: "2026-12-04T12:53:36-08:00"
---

私たちは [エンジニアリングハンドブック](/handbook/engineering/error-budgets/) に記載されているエラーバジェットプロセスを維持しています。

Issue は `Category::Error Budgets` ラベルを付けて [Observability グループトラッカー](https://gitlab.com/gitlab-com/gl-infra/observability/team/-/issues) で管理されています。

エラーバジェットの生成に使用するメトリクスを維持し、レポートが期限通りに公開されるよう確認します。レポートは [エラーバジェットレポート Issue トラッカー](https://gitlab.com/gitlab-org/error-budget-reports/-/issue) の Issue として公開されます。これらは同じ [プロジェクト](https://gitlab.com/gitlab-org/error-budget-reports) のコードによって自動的に生成されますが、送付前に手動の編集が必要です。

機能開発チームは、自分たちがリリースするサービスとその信頼性に責任を持ちます。機能カテゴリがエラーバジェットを使い切った場合は、[エラーバジェットに関する合意事項](/handbook/engineering/error-budgets/#contract)に従い、消費量が再びバジェット内に収まるまで、担当チームは機能開発を停止します。

私たちは、各チームが SLO を設定し、改善できるよう支援します。各チームに、担当する機能カテゴリが GitLab.com でどのように動作しているかを示すデータを提供することで、その信頼性、可用性、パフォーマンスを効率よく改善する方法を判断できるようにします。
